<template>
    <div class="user-list">
        <current-power-list-search-bar  ref="projectListRef" @handleSearch="handleSearch" @resetSearch="resetSearch" @getModeType="getModeType" />
        <table-list
            class="user-table"
            :loading="loading"
            :tableData="data" 
            :tableColumn="POWER_TABLE_LIST_CLOUMN"
            :page="page"
            @getRowData="getRowData"
            @changePage="changePage"
        >
            <template #value5="record">
                <div v-if="record.value5 ==1" class="status-content">
                    <div class="status-tag pending-icon">已完成</div>
                </div>
                <div class="status-tag finish-icon" v-if="record.value5 ==2">解析失败</div>
                <div class="status-tag bind-icon" v-if="record.value5 ==4">系统解析</div>
            </template>
            <template #value6="record">
                <iconpark-icon :name="record.value6==1?'you':'wu'"></iconpark-icon>
            </template>
            <template #value7="record">
                <iconpark-icon :name="record.value7==1?'you':'wu'"></iconpark-icon>
            </template>
            <template #value8="record">
                <iconpark-icon :name="record.value8==1?'you':'wu'"></iconpark-icon>
            </template>
            <template #value9="record">
                <iconpark-icon :name="record.value9==1?'you':'wu'"></iconpark-icon>
            </template>
            <template #value10="record">
                <iconpark-icon :name="record.value10==1?'you':'wu'"></iconpark-icon>
            </template>
            <template #value11="record">
                <iconpark-icon :name="record.value11==1?'you':'wu'"></iconpark-icon>
            </template>
            <template #value12="record">
                <iconpark-icon :name="record.value12==1?'you':'wu'"></iconpark-icon>
            </template>
            <template #value13="record">
                <iconpark-icon :name="record.value13==1?'you':'wu'"></iconpark-icon>
            </template>
            <template #operation="record">
                <div class="operation-btn">
                    <span class="operation-btn-item" @click.stop="editFile(record)">{{record.value5 == 1?'核对':"编辑"}}</span>
                    <span class="operation-btn-item" @click.stop="deleteFile(record)">删除</span>
                </div>
            </template>
        </table-list>
        <!-- 调整队列 -->
        <tips-modal 
            :width="'490px'"
            :tipType= "'danger'"
            class="tip-content-modal" 
            :okText="'确定删除'"  
            :openTipsModal.sync="openTipsPowerModal" 
            @handleChangeFileModal="handleChangeClose" 
        >
        <template #customTitle>{{ tipTitle }}</template>
        <template #contentBody>
            <span class="modalTip">确定删除该数据么？</span>
        </template>
        </tips-modal>
       
    </div>
  </template>
  
  <script setup>
  import { ref, reactive, toRefs, onBeforeMount, onMounted, watch, computed } from 'vue';
  import CurrentPowerListSearchBar from './CurrentPowerListSearchBar.vue';
  import TableList from '../../../../components/tableList/TableList.vue';
  import TipsModal from '../../../../components/tipsDialog/TipsModal.vue';

  import {POWER_TABLE_LIST_CLOUMN} from '../currentPower.js'
  import { message  } from 'ant-design-vue';
  import {useRouter} from "vue-router";
  const props = defineProps({
    activeKey: {
        type: Number,
        default: 1
    }
  })

    const loading = ref(false)
    const router = useRouter();
    const modeType = ref('a')
    const projectListRef = ref()
    const data = [
        {
            value1:"FDL0767899",
            value2:"毕节市织金县风电场工程",
            value3:"贵州省/毕节市/织金县",
            value4:"1",
            value5:"1",
            value6:"1",
            value7:"2",
            value8:"1",
            value9:'1',
            value10:"1",
            value11:"2",
            value12:"1",
            value13:"2023-11-18 09:00",
        },
        {
            status:1,
            value1:"FDL0767899",
            value2:"毕节市织金县风电场工程",
            value3:"贵州省/毕节市/织金县",
            value4:"2",
            value5:"2",
            value6:"1",
            value7:"2",
            value8:"1",
            value9:'1',
            value10:"1",
            value11:"2",
            value12:"1",
            value13:"2023-11-18 09:00",
        },
        {
            value1:"FDL0767899",
            value2:"毕节市织金县风电场工程",
            value3:"贵州省/毕节市/织金县",
            value4:"3",
            value5:"3",
            value6:"1",
            value7:"2",
            value8:"1",
            value9:'1',
            value10:"1",
            value11:"2",
            value12:"1",
            value13:"2023-11-18 09:00",
        },
        {
            value1:"FDL0767899",
            value2:"毕节市织金县风电场工程",
            value3:"贵州省/毕节市/织金县",
            value4:"4",
            value5:"4",
            value6:"1",
            value7:"2",
            value8:"1",
            value9:'1',
            value10:"1",
            value11:"2",
            value12:"1",
            value13:"2023-11-18 09:00",
        },
        {
            value1:"FDL0767899",
            value2:"毕节市织金县风电场工程",
            value3:"贵州省/毕节市/织金县",
            value4:"5",
            value5:"5",
            value6:"1",
            value7:"2",
            value8:"1",
            value9:'1',
            value10:"1",
            value11:"2",
            value12:"1",
            value13:"2023-11-18 09:00",
        },
    ];
    const page= ref({
        current: 1,
        size: 10,
        totalNum: 10000
    })
    watch(()=>props.activeKey,(val,oldVal)=> {
        if(val){
            getTableData(projectListRef.value.searchKey)
        }
    })
    // 搜索
    const handleSearch = (val) => {
        console.log('搜索',val,page.value);
        getTableData(val)
    }
    // 重置
    const resetSearch = (val) => {
        page.value.current = 1;
        page.value.size = 10;
        handleSearch(val);
    }
    // 获取表格数据
    const getTableData = (val) => {
        console.log('请求是数据',val);
    }
     // 表格
     const getRowData = (row) =>{
        router.push({
            path: '/projectContro/detail',
            query: {
                id: row.value1, 
            }
        })
        console.log('点击行',row);
    }
    // 获取页面分页
    const changePage =(val)=>{
        page.value.current = val.page;
        page.value.size = val.pageSize;
        getTableData(userListRef.value.searchKey)
    }
    const openTipsPowerModal = ref(false)
    const tipTitle = ref("")
    // 核对、编辑
    const editFile = (val) => {
        router.push({
            path: '/projectContro/detail',
            query: {
                id: val.value1
            }
        })
    }
    // 删除
    const deleteFile = (val) => {
        console.log('删除',val);
        openTipsPowerModal.value = !openTipsPowerModal.value;
        tipTitle.value = '删除提示';
    }
    //
    // 关闭弹窗
    const handleChangeClose = (val)=> {
        confirmDelete();
        openTipsPowerModal.value = !openTipsPowerModal.value;
    }
    // 确认删除
    const confirmDelete = () => {
        console.log('确认删除');
    }
    const getModeType = (val) => {
        modeType.value = val;
        console.log('获取模式类型',val);
    }
    onBeforeMount(() => {
        //console.log('2.组件挂载页面之前执行----onBeforeMount')
    });
    onMounted(() => {
        //console.log('3.-组件挂载到页面之后执行-------onMounted')
    });
  </script>
  <style scoped lang='scss'>
  .user-list {
    padding:16px 24px 52px 0;
    .status-tag {
        min-width: 52px;
        padding:0  8px;
        height: 22px;
        background: #FEF1DF;
        border-radius: 2px;
        text-align: center;
        line-height: 22px;
        font-size: 12px;
    }
    .pending-icon {
        background: #E8F7E3;
        color: #50B72A;
    }
    .long-time {
        font-size: 12px;
        line-height: 12px;
        color: #7C8294;
        margin-top: 5px;
    }
    .finish-icon {
        background: #FEE9E9;
        color: #FF3E3E;
    }
    .stop-icon{
        background: #EEEFF2;
        color:#7C8294; ;
    }
    .bind-icon{
        background: #FEF1DF;
        color: #FF8411;
    }
    .has-bind-icon {
        background: #DFECFF;
        color: #4B74FE;
    }

    .tuning-tip {
        display: flex;
        height: 42px;
        align-items: center;
        padding: 8px 0 5px 0;
        background: #FEF1DF;
        border-radius: 4px;
        margin-bottom: 20px;
        .success {
            color: #FE830F;
            margin:0 9px 0 12px;
        }
        .tuning-tip-title {
            font-size: 14px;
            color: #21263F;
            line-height: 18px;
        }
    }
    .history-num {
        display: flex;
        align-items: center;
        cursor: pointer;
        color: #036B64;
        .num-icon {
            margin-left: 5px;
        }
    }
    .name-detail {
        width: 358px;
        background: #FFFFFF;
        border-radius: 4px;
        padding: 5px 0;
        font-size: 12px;
        line-height: 12px;
        p{
            color: #363B4D;
            &:last-child {
                color: #7C8294;
                margin-top: 12px;
            }
        }
    }
    .name-tip {
        font-size: 12px;
        color: #7C8294;
        line-height: 12px;
        margin-top: 8px;
    }
    .has-bind-clor {
        color: #036B64;
    }
    .operation-type {
        font-size: 12px;
        color: #363B4D;
        line-height: 12px;
    }
    .manage-detail {
       border: none;
    }
  }
  </style>
  