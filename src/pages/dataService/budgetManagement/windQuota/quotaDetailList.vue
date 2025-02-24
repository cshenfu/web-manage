<template>
    <div class="pric-list">
      <div class="user-tabs">
          <div class="add-btn" @click="goPath"><iconpark-icon name="xinzeng" size="12" class="add-icon"></iconpark-icon>导入数据</div>
      </div>
      <tree-list :dataSource="dataSource" ref="treeListRef" @getChooseSelectKey="getChooseSelectKey"></tree-list>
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
        <check-base-info v-if="isShowDetail"></check-base-info>
      </div>
      <!-- 导入数据 -->
      <import-file-modal :componentType ="'detailList'"  v-model:importFileFlg="importFileFlg" v-if="importFileFlg" @updateList="handleSearch"></import-file-modal>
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
  const treeListRef =ref(null)  
  const loading =ref(false)
  const tableData = ref([{id:1}])
  const budgetSearchRef= ref(null)
  const page = ref({
      pageNo: 1,
      pageSize: 10,
      total: 0,
  });
  const getChooseSelectKey =(val)=> {
    console.log('获取选中的值',val);
    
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
      let { node, companyName, projectName,itemType,projectCode,isShowDel } = { ...val };
      // getProjectList({
      //     itemType,
      //     node,
      //     companyName,
      //     projectName,
      //     projectCode,
      //     isShowDel: isShowDel?isShowDel:0,
      //     pageNo: page.value.pageNo,
      //     pageSize: page.value.pageSize,
      //     projectStatus: props.activeKey,
      // }).then((res) => {
      //     if (res.code == 200) {
      //         page.value.total = res.data.total ? res.data.total : 0;
      //         tableData.value = res.data.list || [];
      //     }
      // });
  };
//   展示文件
const isShowDetail = ref(false)
    //查看详情
    const check = (id)=> {
        isShowDetail.value = true;
    }   
  const importFileFlg = ref(false)
  const goPath = () => {
      importFileFlg.value = true;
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