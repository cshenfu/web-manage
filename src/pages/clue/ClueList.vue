<template>
  <div class="clue-list">
    <div class="add-btn" @click="goPath"><iconpark-icon name="xinzeng" size="12" class="add-icon"></iconpark-icon> 新增线索</div>
    <clue-list-search-bar ref="clueListRef" @handleSearch="handleSearch" @resetSearch="resetSearch" ></clue-list-search-bar>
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
        <template #operation="{record}">
            <div class="operation-btn">
                <span class="operation-btn-item" @click.stop="editFile(record)">编辑</span>
                <span class="operation-btn-item" @click.stop="followClue(record)">跟进</span>
                <span class="operation-btn-item" @click.stop="followClueDetail(record)">跟进详情</span>
            </div>
        </template>
    </table-list>
    <!-- 跟进 -->
    <follow-status-modal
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
import { CLUE_TABLE_LIST_CLOUMN} from './clue'
import{getPotentialList,saveCustomerFollow} from "../../api/modules/clue"
import FollowStatusModal from './components/FollowStatusModal.vue'
import FollowDetailModal from './components/FollowDetailModal.vue';
import { message  } from 'ant-design-vue';
import dayjs from 'dayjs';

const router = useRouter()
const chooseFile = ref({})
const dataList = ref([])
const page= ref({
    pageNo: 1,
    pageSize: 10,
    total: 0
})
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
        console.log(page,'请求是数据',val);
        let data = {
            ...val,
            pageNo: page.value.pageNo,
            pageSize: page.value.pageSize,
        }
        console.log('aaaaa',data);
        let res = await getPotentialList(data)
        if(res.code == 200) {
            dataList.value = res.data?.list.map((item,index)=> {
               return {
                    ...item,
                    'createTime':dayjs(item.createTime).format('YYYY-MM-DD HH:mm:ss'),
               }
            })
            page.value.total = res.data?.total;
            // console.log('获取数据',res.data);
        }else {
            dataList.value = []
            page.value.total = 0

        }
        loading.value = false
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
    console.log('获取弹窗的',val);
    if(!val){
        showFollowModal.value = !showFollowModal.value;
    }else{
        handleFollowSubmit(val)
    }
    console.log('获取弹窗的',val.formState);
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
    console.log('我就是你看看', params);
    try {
        let res = await saveCustomerFollow(params)
        console.log('线索列表',res);
        if(res.code == 200) {
            showFollowModal.value = !showFollowModal.value;
            message.success('跟进线索成功')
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
// 根据传入的key与数据源，筛选出对应的数据
const filterData = (key, data) => {
    let result  = data.filter(item => item.value == key)
    return  result.length > 0 ?result[0].label : '--'
}
onBeforeMount(() => {
    sessionStorage.setItem('obsPath', 'clue/follow');
})
onMounted(() => {
    getTableData(clueListRef.value.searchKey)
})

const goPath = () => {
  router.push({path: '/clue/add'})
}
</script>
<style scoped lang='scss'>
@import './clue.scss';
.clue-list {
    min-height: calc(100vh - 106px);
    background-color: #fff;
    padding: 16px 24px ;
    position: relative;
    .down-file {
        cursor: pointer;
        color: #1890ff;
    }

}
</style>