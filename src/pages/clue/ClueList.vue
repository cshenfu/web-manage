<template>
  <div class="clue-list">
    <div class="add-btn" @click="goPath"><iconpark-icon name="xinzeng" size="12" class="add-icon"></iconpark-icon> 新增线索</div>
    <div class="user-tabs">
            <ul class="user-tabs-ul">
                <li class="user-tabs-li" :key="item.value" v-for="item, in infoStatusData" @click="chooseTabs(item.value)" :class="infoStatus==item.value?'active':''">{{ item.label }}{{ `(${item.num?item.num:0})` }}</li>
            </ul>
    </div>
    <clue-list-search-bar  class="clue-search" ref="clueListRef" @handleSearch="handleSearch" @resetSearch="resetSearch" ></clue-list-search-bar>
        <table-list
            class="user-table"
            :loading="loading"
            :tableData="dataList" 
            :tableColumn="CLUE_TABLE_LIST_CLOUMN"
            :page="page"
            @changePage="changePage"
        >
            <template #infoStatusDesc="{record}">
                <div class="status-tag" :class="record.infoStatus ==1?'wait-icon':record.infoStatus ==2?'finish-icon':'invalid-icon'" >{{ record.infoStatusDesc }}</div>
            </template>
            <template #customerNameAndphoneNum="{record}">
            {{ record.customerName}}/{{ record.phoneNum }}
            </template>
            <template #companyName="{record}">
                <a-popover overlay-class-name="name-popover-self">
                    <template #content>
                        {{ record.companyName }}
                    </template>
                    <div class="ellipsis-text-name">{{ record.companyName }}</div>
                </a-popover>
            </template>
            <template #companyProfile="{record}">
                <a-popover overlay-class-name="name-popover-self">
                    <template #content>
                        {{ record.companyProfile }}
                    </template>
                    <div class="ellipsis-text-name">{{ record.companyProfile }}</div>
                </a-popover>
            </template>
            
            <template #businessLicensePath="{record}">
                <template v-if="record.businessLicensePath">
                    <template v-if="isImgOrPdf(record.businessLicensePath) ==1">
                        <a-image
                        :width="50"
                        :height="50"
                        :src="record.businessLicensePath"
                    />
                    </template>
                    <template v-else>
                        <div class="down-file" @click="downPdf(record)">下载查看</div>
                    </template>
                </template>
            </template>
            <template #operation="{record}">
                <div class="operation-btn">
                    <span class="operation-btn-item" @click.stop="editFile(record)">编辑</span>
                    <span class="operation-btn-item" @click.stop="followClueDetail(record)">跟进详情</span>
                    <span class="operation-btn-item" @click.stop="followClue(record)">跟进</span>
                    <span class="operation-btn-item" @click.stop="createUserAccount(record)">创建账号</span>
                </div>
            </template>
        </table-list>
    <!-- 跟进 -->
    <follow-status-modal
        v-if="showFollowModal"
        :tipType="'success'"
        :openTipsModal="showFollowModal"
        :tipTitle="'线索跟进'"
        :okText="'确认'"
        :contentTitle="''"
        :baseData="chooseFile"
        @getModalData="getModalData">
    ></follow-status-modal>
    <!-- 跟进详情 -->
    <follow-detail-modal
        v-if="showFollowDetailModal"
        v-model:openTipsModal="showFollowDetailModal"
        :baseData="chooseFile"
        :tipTitle="'跟进详情'"
    ></follow-detail-modal>
  </div>
</template>

<script setup>
import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import TableList from '@/components/tableList/TableList.vue';
import ClueListSearchBar from './components/ClueListSearchBar.vue';
import { CLUE_TABLE_LIST_CLOUMN,INFO_STATUS} from './clue'
import{getPotentialList,saveCustomerFollow,getPotentialStatistics} from "../../api/modules/clue"
import FollowStatusModal from './components/FollowStatusModal.vue'
import FollowDetailModal from './components/FollowDetailModal.vue';
import { message  } from 'ant-design-vue';
import dayjs from 'dayjs';
import { useOssUpload } from '@/components/ossClient/index.js';
const useOss = useOssUpload()

const infoStatus = ref(1)
const router = useRouter()
const chooseFile = ref({})
const dataList = ref([])
const page= ref({
    pageNo: 1,
    pageSize: 10,
    total: 0
})
const allDataNumber = ref({})
const infoStatusData =ref([...INFO_STATUS])
const loading = ref(false)
const clueListRef = ref(null);
// 搜索
const handleSearch = (val) => {
    page.value.pageNo = 1;
    getTableData(val)
}
// 重置
const resetSearch = (val) => {
    page.value.pageSize = 10;
    handleSearch(val);
}
// 获取页面分页
const changePage =(val)=>{
    page.value.pageNo = val.page;
    page.value.pageSize = val.pageSize;
    getTableData(clueListRef.value.searchKey)
}
const getTableData = async(val) => {
    let data = {
        ...val,
        pageNo: page.value.pageNo,
        pageSize: page.value.pageSize,
        infoStatus: infoStatus.value,
        beginTime: val.dateTime ? val.dateTime[0] : '',
        endTime: val.dateTime ? val.dateTime[1] : '',
    }
    const oldDomains = [
        'https://whln-prod-public.obs.cn-north-4.myhuaweicloud.com',
        'https://whln-prod-public.oss-cn-beijing.aliyuncs.com',
        'https://whln-public.obs.cn-north-4.myhuaweicloud.com',
        'https://whln.obs.cn-north-4.myhuaweicloud.com:443'
    ];
    const newDomain = 'https://whln-prod-public.oss-cn-beijing.aliyuncs.com';
    delete data.dateTime;
    let res = await getPotentialList(data);
    if (res.code == 200) {
        const formatData = JSON.parse(JSON.stringify(res.data?.list || []));
        for (let index = 0; index < formatData.length; index++) {
            const item = formatData[index];
            let imgResult = item.businessLicensePath;
            // 如果存在且不是以http开头，则通过OSS获取URL
            if (imgResult && imgResult.indexOf('http') == -1) {
                const decodedPath = safeDecodeURIComponent(imgResult);
                const cleanPath = decodedPath.split('?')[0];
                imgResult = await useOss.getFileUrl(cleanPath);
            }
            // 防御：确保 imgResult 是有效的字符串，再进行域名替换
            if (imgResult && typeof imgResult === 'string') {
                oldDomains.forEach(oldDomain => {
                    if (imgResult.startsWith(oldDomain)) {
                        imgResult = imgResult.replace(oldDomain, newDomain);
                    }
                });
            }
            // 即使 imgResult 为 null/undefined，也赋值（保留原值或null）
            item.businessLicensePath = imgResult;
            item.createTime = dayjs(item.createTime).format('YYYY-MM-DD HH:mm:ss');
        }
        dataList.value = JSON.parse(JSON.stringify(formatData));
        page.value.total = res.data?.total || 0;
    } else {
        dataList.value = [];
        page.value.total = 0;
    }
    loading.value = false;
}

const chooseTabs = (index)=>{
    infoStatus.value = index;
    page.value.pageNo = 1;
    getTableData(clueListRef.value.searchKey)
}
const editFile = (val)=> {
    router.push({
        path: `/clue/add`,
        query: {
            id: val.id
        }
    })
}
// 跟进
const showFollowModal = ref(false)
const followClue = (val)=> {
    chooseFile.value = val
    showFollowModal.value = true
}
// 获取弹窗的内容
const getModalData = (val)=> {
    if(!val){
        showFollowModal.value = !showFollowModal.value;
    }else{
        handleFollowSubmit(val)
    }
}
// 提交线索跟进
const handleFollowSubmit = async(val) => {
    const fellowName = sessionStorage.getItem('username');
    const fellowId = sessionStorage.getItem('userId');
    let {fellowStatus,remark} = val.formState
    let params = {
        fellowId,
        fellowName,
        fellowStatus,
        potentialId:chooseFile.value.id,
        remark,
        filePath:val.formState.annex.length> 0?val.formState.annex[0]['filePath']:'',
    }
    try {
        let res = await saveCustomerFollow(params)
        if(res.code == 200) {
            showFollowModal.value = !showFollowModal.value;
            message.success('跟进线索成功')
            getNumber()
            getTableData(clueListRef.value.searchKey)
        }

    }catch(error) {
        console.log('error',error);
        
    };
}
// 跟进详情
const showFollowDetailModal = ref(false)
const followClueDetail = (val)=>{
    chooseFile.value = val
    showFollowDetailModal.value = !showFollowDetailModal.value;
}
// 判断地址是否是图片还是pdf
const isImgOrPdf = (url) => {
    console.log(url);
    let result = 1 // 1.图片 2.pdf 3.未知类型
    const filename = url.split('/').pop();  
    const extension = filename.split('.').pop().toLowerCase(); 
    const imageExtensions = ['jpg', 'jpeg', 'png',];  
    if (imageExtensions.includes(extension)) {  
        result = 1;
    } else if (extension === 'pdf') {  
        result = 2 
    } else {  
        result = 3;
    }  
    return result;
}
const downPdf = (val) => {
    window.open(val.businessLicensePath)
}
// 
const getNumber = async()=> {
    try {
        let res = await getPotentialStatistics()
        if(res.code == 200 &&res.data) {
            allDataNumber.value = res
            let key = Object.keys(res.data)
            infoStatusData.value.forEach((item,index)=>{
                key.forEach((k,i)=>{
                    if(Number(k) == item.value){
                        item.num = res.data[k]
                    }
                })
            })
        }
    } catch (error) {
        
    }
}
onBeforeMount(async() => {
    await getNumber()
    sessionStorage.setItem('obsPath', 'clue/follow/');
})
onMounted(() => {
    getTableData(clueListRef.value.searchKey)
})

const goPath = () => {
  router.push({path: '/clue/add'})
}
const createUserAccount = (val) => {
    router.push({
        path: '/user/add',
        query: {
            clueId: val.id,
        }
    })
}
</script>
<style scoped lang='scss'>
@import './clue.scss';
@import '@/assets/css/tabs.scss';
.clue-list {
    min-height: calc(100vh - 106px);
    background-color: #fff;
    padding: 24px ;
    position: relative;
    .down-file {
        cursor: pointer;
        color: #1890ff;
    }

}
</style>