<template>
  <div class="photovoltaic-equipment">
    <div class="user-tabs">
        <div class="add-btn" @click="goPath"><iconpark-icon name="xinzeng" size="12" class="add-icon"></iconpark-icon>导入数据</div>
    </div>
    <photovoltaic-list-search-bar @handleSearch="handleSearch" ref="photovoltaicSearchRef"></photovoltaic-list-search-bar>
    <table-list id="photovoltaicListTable" class="user-table" :loading="loading" :tableData="dataList"
        :tableColumn="PHOTOVOLTAIC_TABLE_LIST_CLOUMN" :page="page"  @changePage="changePage">
        <template #structuralDiagramComponents="{record}" >
            <a-image
                 v-if="record.sCompeleteUrl"
                :width="50"
                :height="50"
                :src="record.sCompeleteUrl"
            />
            <span v-else> --</span>
        </template>
        <template #componentCharacteristicCurveDiagram="{record}">
            <a-image
                 v-if="record.cCompeleteUrl"
                :width="50"
                :height="50"
                :src="record.cCompeleteUrl"
            />
            <span v-else> --</span>
        </template>
        <template #operation="{record}">
            <div class="operation-btn">
                <span class="operation-btn-item" @click.stop="getRowData(record)">查看详情</span>
                <span class="operation-btn-item" @click.stop="deleteFile(record)">删除</span>
                <span class="operation-btn-item" @click.stop="uploadImg(record)">上传图片</span>
            </div>
        </template>
    </table-list>
    <!-- 导入数据 -->
    <import-file-modal v-model:importFileFlg="importFileFlg" v-if="importFileFlg" @updateList="handleSearch"></import-file-modal>
    <tips-modal
        :width="'490px'"
        title="删除提示"
        :tipType="'danger'"
        class="tip-content-modal"
        :okText="'确定删除'"
        :openTipsModal.sync="openTipsClimateModal"
        @handleChangeFileModal="handleChangeClose"
    >
        <template #contentBody>
            <span class="modalTip">确定删除该数据么？</span>
        </template>
    </tips-modal>
    <upload-photovoltaic-img v-if="upLoadImgFlg" v-model:upLoadImgFlg="upLoadImgFlg" :chooseDataId="chooseDataId" @updateList="handleSearch"></upload-photovoltaic-img>
  </div>
</template>

<script setup>
import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import PhotovoltaicListSearchBar from './components/PhotovoltaicListSearchBar.vue';
import TableList from '@/components/tableList/TableList.vue';
import {PHOTOVOLTAIC_TABLE_LIST_CLOUMN} from './photovoltaicEquipment';
import ImportFileModal from './components/ImportFileModal.vue';
import TipsModal from '@/components/tipsDialog/TipsModal.vue';
import UploadPhotovoltaicImg from './components/UploadPhotovoltaicImg.vue';
import {getPvComponentList,deletePvComponent} from '@/api/modules/commonDataManage'
import { message, Upload } from 'ant-design-vue';
import {getTempDownloadUrl} from '@/api/modules/public';
import {obsClientInfo} from '@/assets/js/static.js';
import dayjs from 'dayjs';
const router = useRouter();
const route = useRoute();

const importFileFlg = ref(false);
const upLoadImgFlg = ref(false)
const tipTitle =ref('')
const photovoltaicSearchRef = ref(null)
const chooseDataId  = ref(0)
const dataList = ref([]);
const loading = ref(false);
const page = ref({
    pageNo: 1,
    pageSize: 10,
    total: 0,
});
// 表格
const getRowData = (row) => {
    router.push({
        path: '/photovoltaic/detail',
        query: {
            id: row.id,
        },
    });
    console.log('点击行', row);
};
// 搜索
const handleSearch= (e) => {
    let val = e?e:photovoltaicSearchRef.value.searchKey;
    page.value.pageNo = 1;
    getTableData(val)
}
// 获取页面分页
const changePage = (val) => {
    page.value.pageNo = val.page;
    page.value.pageSize = val.pageSize;
    getTableData(photovoltaicSearchRef.value.searchKey);
};
const getTableData = async(val)=> {
    let data = {
        ...val,
        pageNo: page.value.pageNo,
        pageSize: page.value.pageSize,
    }
    try {
        let res = await getPvComponentList(data)
        if(res.code ==200 && res.data.list?.length ) {
            dataList.value = res.data?.list.map((item,index)=> {
                let cCompeleteUrl,sCompeleteUrl
                cCompeleteUrl = item.componentCharacteristicCurveDiagram?`https://${obsClientInfo.bucketname}.${obsClientInfo.endPointShort}${item.componentCharacteristicCurveDiagram}` :''
                sCompeleteUrl = item.structuralDiagramComponents?`https://${obsClientInfo.bucketname}.${obsClientInfo.endPointShort}${item.structuralDiagramComponents}` :''
               return {
                    ...item,
                    'createTime':item.createTime?dayjs(item.createTime).format('YYYY-MM-DD HH:mm:ss') : '--',
                    'updateTime':item.updateTime?dayjs(item.updateTime).format('YYYY-MM-DD HH:mm:ss') : '--',
                    'cCompeleteUrl': cCompeleteUrl,
                    'sCompeleteUrl': sCompeleteUrl,
               }
            })
            console.log(' dataList.value ', dataList.value );
            
            page.value.total = res.data?.total;
        }else {
            dataList.value = []
            page.value.total = 0
        }
        loading.value = false
        
    } catch (error) {
        console.log('cuowu',error);
        
    }
}
const chooseSelectData = ref(null);
const openTipsClimateModal = ref(false);
// 删除数据
const deleteFile = (val) => {
    chooseSelectData.value = val
    openTipsClimateModal.value = !openTipsClimateModal.value;
    tipTitle.value = '删除提示';
};
// 关闭删除弹窗
const handleChangeClose = async(val) => {
    if (val) {
        console.log('删除');
        try {
            let res = await deletePvComponent(chooseSelectData.value.id)
            if(res.code ==200 && res.data ){
                message.success('删除成功！')
                page.value.pageNo = 1;
                getTableData(photovoltaicSearchRef.value.searchKey);
                openTipsClimateModal.value = !openTipsClimateModal.value;
            }
        } catch (error) {
            console.log('错误',error);
            
        }
        
    } else {
        openTipsClimateModal.value = !openTipsClimateModal.value;
    }
};

// 上传图片
const uploadImg = (val) => {
  console.log('上传图片', val);
  chooseDataId.value = val.id
  upLoadImgFlg.value = true
}
const goPath = () => {
    importFileFlg.value = true;
}
onBeforeMount(() => {
})
onMounted(() => {
})

</script>
<style scoped lang='scss'>
.photovoltaic-equipment{
  background-color: #fff;
    padding: 16px 24px  16px 24px;
    position: relative;
    min-height: calc(100vh - 120px);
    .user-tabs {
        margin-bottom: 12px
    }
}
</style>
