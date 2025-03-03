<template>
    <div class="pric-list">
      <div class="user-tabs">
          <div class="add-btn" @click="goPath"><iconpark-icon name="xinzeng" size="12" class="add-icon"></iconpark-icon>导入数据</div>
      </div>
      <tree-list :dataSource="dataSource" ref="treeListRef" @getChooseSelectKey="getChooseSelectKey" :customFieldNames="fieldNames"></tree-list>
      <div class="right-content">
        <budget-list-search-bar             
          ref="budgetSearchRef"
          @handleSearch="handleSearch"
          @resetSearch="resetSearch">
        </budget-list-search-bar>
        <table-list
          class="user-table"
          :loading="loading"
          :tableData="tableData"
          :tableColumn="QUOTA_DETAIL_CLOUMN"
          :page="page"
          @changePage="changePage"
        >
        <template #operation="{ record }">
            <div class="operation-btn">
                <span class="operation-btn-item" @click.stop="check(record)">查看</span>
            </div>
        </template>
        </table-list>
        <check-base-info 
        :initialTab ="chooseData.showListTab?'list':'basic'"
        :tableData= "basicPriceData" 
        @tab-change="handleDetailTabChange" 
        :showListTab="chooseData.showListTab" 
        :quotaData="chooseData" 
        v-if="isShowDetail" 
        :descriptionItems="PRICE_BASE_INFO"></check-base-info>
      </div>
      <!-- 导入数据 -->
      <import-file-modal :componentType ="'detailList'"   :problemList="problemList" v-model:importFileFlg="importFileFlg" v-if="importFileFlg" @updateFiles="updateFiles"></import-file-modal>
    </div>
  </template>
  
  <script setup>
  import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed, nextTick } from 'vue';
  import { useRoute, useRouter } from 'vue-router';
  import TreeList from '../components/TreeList.vue';
  import TableList from '@/components/tableList/TableList.vue';
  import {QUOTA_DETAIL_CLOUMN} from '../budget';
  import BudgetListSearchBar from '../components/BudgetListSearchBar.vue';
  import ImportFileModal from '../components/ImportFileModal.vue';
  import CheckBaseInfo from '../components/CheckBaseInfo.vue';
  import {getQuotaCategoryTree,getQuotaList,getQuotaDetail,getQuotaPriceByCode,importQuota} from '@/api/modules/soureceData/budgetManagement'
  
  const  fieldNames = {
    children: 'children',
    title: 'categoryName',
    key: 'id'
  }
  const dataSource = ref([
  {
        title: '人工单价',
        key: '2',
        level: 0,
        children: []
      },
      {
        title: '陆上风电场工程',
        key: '1',
        level: 0,
        children: [
          {
            title: '施工辅助工程',
            key: '1-1',
            level: 1,
            children: [
              {
                title: '设备及安装工程',
                key: '1-1-1',
                level: 2,
                children: [
                  {
                    title: '发电场设备及安装工程',
                    key: '1-1-1-1',
                    level: 3,
                    children: [
                      {
                        title: '表1 风电机组安装',
                        key: '1-1-1-1-1',
                        level: 4,
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ])
  //   展示文件
  const isShowDetail = ref(false)
  const treeListRef =ref(null)  
  const loading =ref(false)
  const tableData = ref([])
  const budgetSearchRef= ref(null)
  const chooseData = ref({})  // 选中的数据
  const basicPriceData = ref([]) //订单信息数据
  const page = ref({
      pageNo: 1,
      pageSize: 10,
      total: 0,
  });
  const getChooseSelectKey =(val)=> {
    console.log('获取选中的值',val);
    isShowDetail.value = false
    
  }
  // 获取左侧树的数据
  const getTreeData = async() => {
    try {
      let quotaCatalogId = route.query.id
      const res = await getQuotaCategoryTree(quotaCatalogId)
      if(res.code == 200 && res.data?.length > 0){
        dataSource.value = res.data
      }else {
        dataSource.value =[]
      }
    } catch (error) {
      console.log('获取左侧树报错了',error);
      
    }
  }
  const handleSearch = (val) => {
      page.value.pageNo = 1;
      getTableData(val);
  };
  // 重置
  const resetSearch = (val) => {
      handleSearch(val);
  };
  // 获取页面分页
  const changePage = (val) => {
      page.value.pageNo = val.page;
      page.value.pageSize = val.pageSize;
      getTableData(budgetSearchRef.value.searchKey);
  };
  // 获取表格数据
  const getTableData = (val) => {
    loading.value = true;
    let {pageNo,pageSize} = {...page.value}
    getQuotaList({
      quotaCode:val.code,
      quotaName:val.name,
      pageNo,
      pageSize
    }).then((res) => {
        if (res.code == 200) {
            page.value.total = res.data.total ? res.data.total : 0;
            tableData.value = res.data.list || [];
        }else{
          page.value.total =  0;
          tableData.value = [];
        }
    }).finally(() => {
      loading.value = false;
    })
  };

    //查看详情
  const check = (row)=> {
    chooseData.value.parentData= row
    let flag = chooseData.value.parentData.showListTab? 'lsit' :'basic'
    handleDetailTabChange(flag)
  }
  // 清单、基本信息tab切换
const handleDetailTabChange= async(val) =>{
  let quotaCatalogId = route.query.id;
  let unitPriceCode = chooseData.value.parentData.unitPriceCode;
  if(val =='list') {
    await getBasicUnitQuotaDetailData(quotaCatalogId,unitPriceCode)
  }else {
    await getBasicQuotafoByCodeData(quotaCatalogId,unitPriceCode)
  }
  
}
// 获取基本信息
const getBasicUnitQuotaDetailData = async(quotaCatalogId,unitPriceCode) => {
  try {

    let res = await getQuotaDetail(quotaCatalogId,unitPriceCode)
    if(res.code == 200 && res.data){
      chooseData.value.detail = {...res.data};
    }else {
    }
  } catch (error) {
    
  }
}
// 获取清单信息
const getBasicQuotafoByCodeData = async(quotaCatalogId,unitPriceCode) => {
  try {

    let res = await getQuotaPriceByCode(quotaCatalogId,unitPriceCode)
      if(res.code == 200 && res.data){
        basicPriceData.value = res.data
      }else {
        basicPriceData.value = []
      }
    } catch (error) {
      
    }
}
  const importFileFlg = ref(false)
  const goPath = () => {
      importFileFlg.value = true;
  }
  // 上传文件报错
const problemList =ref([])
// 上传文件
const updateFiles = async(val) => {
  let data = val
  try {
    data.append('quotaCatalogId', route.query.id);
    let res = await importQuota(data)
    if(res.code ==200){
        const failureNames = Object.keys(res.data.failureNames)
        let flag = failureNames.length === 0 && res.data.failureNames.constructor === Object;
        if (flag) {
            getTreeData()
            tableData.value = [];
            problemList.value = [];
            message.success('操作成功！');
            importFileFlg.value = false;
        } else {
            problemList.value = res.data.failureNames
            console.log('提交失败', problemList.value);
        }
    }
  } catch (error) {
    
  }
}
  onBeforeMount(() => {
  })
  onMounted(() => {
  })
  </script>
  <style scoped lang='scss'>
  .pric-list{
    width: 100%;
    display: flex;
    position: relative;
    .right-content {
      height: 100%;
      background-color: #fff;
      flex: 1;
      padding: 20px;
      overflow-x: hidden;
    }
  }
  </style>