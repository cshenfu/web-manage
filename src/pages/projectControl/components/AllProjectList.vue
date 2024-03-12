<template>
    <div class="user-list">
        <project-list-search-bar  ref="projectListRef" @handleSearch="handleSearch" @resetSearch="resetSearch" />
        <table-list
            class="user-table"
            :loading="loading"
            :tableData="data" 
            :tableColumn="PROJECT_TABLE_LIST_CLOUMN"
            :page="page"
            @getRowData="getRowData"
            @changePage="changePage"
        >
    
            <template #value5="{record}">
                <div v-if="record.value5 == 1" class="status-content">
                    <div class="status-tag pending-icon">计算完成</div>
                </div>
                <div class="status-tag finish-icon" v-if="record.value5 == 2">异常暂停</div>
                <div class="status-tag stop-icon" v-if="record.value5 == 3">已终止</div>
                <div class="status-tag bind-icon" v-if="record.value5 == 4">排队中</div>
                <div class="status-tag has-bind-icon" @click.stop="showProjectProcess(record)" v-if="record.value5 == 5">计算中</div>
            </template>
            <template #value6="{record}">
                <div >{{ record.value6 }}</div>
                <span v-if="!record.value6">--</span>
            </template>
            <template #value7="{record}">
                <div >{{ record.value7 }}</div>
                <span v-if="!record.value7">--</span>
            </template>
            <template #value8="{record}">
                <div >{{ record.value8 }}</div>
            </template>
            <template #value9="{record}">
                <div @click.stop="goToHistory(record)"  class="history-num"> {{ record.value9 }} <iconpark-icon name="chakan" size="12" v-if="record.value9 > 0" class="num-icon"></iconpark-icon></div>
            </template>
            <template #operation="{record}">
                <div class="operation-btn">
                    <template v-if="record.value5 == 1">
                        <span class="operation-btn-item" @click.stop="download(record)">word下载</span>
                        <span class="operation-btn-item" @click.stop="download(record)">PDF下载</span>
                    </template>
                    <span v-if="(record.value5 == 2)||(record.value5 == 3)" class="operation-btn-item" @click.stop="restart(record)">重启计算</span>
                    <template v-if="record.value5 == 4">
                        <span class="operation-btn-item" @click.stop="changeSort(record)">调整队列</span>
                        <span class="operation-btn-item" @click.stop="reCalculate(record)">重新计算</span>
                    </template>
                    <span v-if="(record.value5 == 2) || (record.value5 ==3) || (record.value5 ==5)" class="operation-btn-item" @click.stop="terminate(record)">终止计算</span>
                </div>
            </template>
        </table-list>
        <!-- 调整队列 -->
        <tips-modal 
            :width="'490px'"
            :tipType= "tipModalType=='sortChange'?'success':'danger'"
            class="tip-content-modal" 
            :okText="tipModalType=='sortChange'?'确定调整':'确定终止'"  
            :openTipsModal.sync="openTipsProjectModal" 
            @handleChangeFileModal="handleChangeSortModal" 
        >
        <template #customTitle>{{ tipTitle }}</template>
        <template #contentBody>
            <a-form
                :colon="false"
                class="sort-form"
                ref="changeSortFormRef"
                :model="changeSortFormData"
                :labelCol="labelCol"
                labelAlign="left"
            >
                <a-form-item
                    label="所选项目"
                    name="name"
                    >
                    <div class="name-detail manage-detail">
                        <p>{{ changeSortFormData.name }}</p>
                        <p>{{ changeSortFormData.company }}</p>
                    </div>
                </a-form-item>
                <template v-if="tipModalType =='sortChange'">
                    <a-form-item
                        label="当前队列"
                        name="operationType"
                        >
                        <div class="operation-type">
                            <p>第{{ changeSortFormData.currentSort}}位</p>
                        </div>
                    </a-form-item>
                    <a-form-item
                        label="调整位数"
                        name="sort"
                        :rules="[{ required: true, message: '请输入调整到第几位，如：' }]"
                        >
                            <a-input
                                style="width: 358px"
                                v-model:value="changeSortFormData.sort"
                                placeholder="请输入调整到第几位，如：1"
                            />
                    </a-form-item>
                </template>
                <template v-if="tipModalType =='terminate'">
                    <div class="tuning-tip">
                        <iconpark-icon name="jinggao" size="18" class="success"></iconpark-icon>
                        <span class="tuning-tip-title">确定终止该项目计算么？</span>
                    </div>
                </template>
                <a-form-item
                    label="原因"
                    name="reason"
                    :rules="[{ required: true, message: '请输入原因' }]"
                    >
                        <a-textarea
                            style="width: 358px"
                            :auto-size="{ minRows: 2, maxRows: 5 }"
                            v-model:value="changeSortFormData.reason"
                            placeholder="请输入原因"
                        />
                </a-form-item>
            </a-form>
        </template>
        </tips-modal>
       
    </div>
  </template>
  
  <script setup>
  import { ref, reactive, toRefs, onBeforeMount, onMounted, watch, computed } from 'vue';
  import ProjectListSearchBar from './ProjectListSearchBar.vue';
  import TableList from '../../../components/tableList/TableList.vue';
  import TipsModal from '../../../components/tipsDialog/TipsModal.vue';

  import {PROJECT_TABLE_LIST_CLOUMN} from '../projectList.js'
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
    const projectListRef = ref()
    const data = [
        {
            value1:"FDL0767899",
            value2:"毕节市织金县风电场工程",
            value3:"贵州省/毕节市/织金县",
            value4:"1",
            value5:"1",
            value6:"10,000 万元",
            value7:"20%",
            value8:"10%",
            value9:3,
            value10:"2023-11-18 09:00",
            value11:"2023-11-18 09:00",
        },
        {
            status:1,
            value1:"FDL0767899",
            value2:"毕节市织金县风电场工程",
            value3:"贵州省/毕节市/织金县",
            value4:"2",
            value5:"2",
            value6:"10,000 万元",
            value7:"20%",
            value8:"10%",
            value9:0,
            value10:"2023-11-18 09:00",
            value11:"2023-11-18 09:00",
        },
        {
            value1:"FDL0767899",
            value2:"毕节市织金县风电场工程",
            value3:"贵州省/毕节市/织金县",
            value4:"3",
            value5:"3",
            value6:"10,000 万元",
            value7:"20%",
            value8:"10%",
            value9:0,
            value10:"2023-11-18 09:00",
            value11:"2023-11-18 09:00",
        },
        {
            value1:"FDL0767899",
            value2:"毕节市织金县风电场工程",
            value3:"贵州省/毕节市/织金县",
            value4:"4",
            value5:"4",
            value6:"10,000 万元",
            value7:"20%",
            value8:"10%",
            value9:3,
            value10:"2023-11-18 09:00",
            value11:"2023-11-18 09:00",
        },
        {
            value1:"FDL0767899",
            value2:"毕节市织金县风电场工程",
            value3:"贵州省/毕节市/织金县",
            value4:"5",
            value5:"5",
            value6:"10,000 万元",
            value7:"20%",
            value8:"10%",
            value9:3,
            value10:"2023-11-18 09:00",
            value11:"2023-11-18 09:00",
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
    // 按钮操作
    const currentClickData = ref({});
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
        getTableData(projectListRef.value.searchKey)
    }
    const openTipsProjectModal = ref(false)
    const changeSortFormRef = ref(null)
    const tipTitle = ref("")
    const labelCol = {
        style: {
            width: '70px',
            marginRight: '6px',
        },
    };
    const tipModalType = ref("")
    const changeSortFormData = ref({
        name: "毕节市织金县风电场工程",
        company: "中国大唐集团有限公司",
        currentSort: "1",
        sort:'',
        reason:'',
    })
    // 调整队列
    const changeSort = (val) => {
        tipModalType.value ='sortChange'
        tipTitle.value = "调整队列";
        openTipsProjectModal.value = !openTipsProjectModal.value
        console.log('调整队列',val);
    }
    // 重启计算
    const restart = (val) => {
        console.log('重启计算',val);
    }
    // 终止计算
    const terminate = (val) => {
        tipModalType.value ='terminate'
        tipTitle.value = "终止计算";
        openTipsProjectModal.value = !openTipsProjectModal.value
        console.log('终止计算',val);
    }
    // 重新计算
    const reCalculate = (val) => {
        console.log('重新计算',val);
    }
    // word下载
    const download = (val) => {
        console.log('word下载',val);
    }
    // 提交调整队列
    const submitSortChange = () => {
        changeSortFormRef.value.resetFields()
        openTipsProjectModal.value = !openTipsProjectModal.value;
        console.log('提交调整队列');
        
    }
    // 提交终止计算
    const submitTerminate = () => {
        changeSortFormRef.value.resetFields()
        openTipsProjectModal.value = !openTipsProjectModal.value;
        console.log('提交终止计算');
    }
    // 获取调整队列
    const handleChangeSortModal = (val)=> {
        if(val) {
            changeSortFormRef.value.validateFields().then(()=> {
                console.log('检验成功',changeSortFormData.value);
                tipModalType.value === 'sortChange'? submitSortChange(): submitTerminate()
            }).catch((error)=> {
                console.log('错误',error);
            })
        }else{
            openTipsProjectModal.value = !openTipsProjectModal.value;
            changeSortFormRef.value.resetFields()
        }
    }
    // 显示项目计算进度
    const showProjectProcess = (record) => {
        console.log(record);
        router.push({
            path: '/projectContro/progress'
        })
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
    padding:16px 0px 52px 0;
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
        cursor: pointer;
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
  