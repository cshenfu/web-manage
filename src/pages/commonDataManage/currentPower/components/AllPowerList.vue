<template>
    <div class="user-list">
        <table-list
             id="currentPowerTable"
            class="user-table"
            :loading="loading"
            :tableData="dataList"
            :tableColumn="clomun"
            :page="page"
            @getRowData="getRowData"
            @changePage="changePage"
        >
        <template #areaData="{record}">
            <span>{{ record.provinceName }}/{{ record.cityName}}/{{record.districtName  }}</span>
        </template>
            <template #projectCodes="{record}">
                <div class="associated-num has-bind-clor">
                    <span v-if="record.projectCodes && record.projectCodes.length <= 1">{{ record.projectCodes[0] }}</span>
                    <template v-if="record.projectCodes && record.projectCodes.length > 1">
                        <a-popover title="">
                            <template #content>
                                <p v-for="(item, index) in record.projectCodes" :key="index">{{
                                    item
                                }}</p>
                            </template>
                            <span>{{ record.projectCodes[0] }}...共{{ record.projectCodes.length }}个</span>
                        </a-popover>
                    </template>
                </div>
            </template>
            <template #statusName="{record}">
                <div class="status-tag" :class="record.statusClassName">{{record.statusName,record }}</div>
            </template>
            <template #isLocations="record">
                <iconpark-icon :name="record.isLocations == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #isCurrentPowerGrid	="record">
                <iconpark-icon :name="record.isCurrentPowerGrid	 == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #isCurrentPowerSupply="record">
                <iconpark-icon :name="record.isCurrentPowerSupply == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #isElectricityConsumptionDevLevel	="record">
                <iconpark-icon :name="record.isElectricityConsumptionDevLevel	 == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #isPowerGridSurroundRela="record">
                <iconpark-icon :name="record.isPowerGridSurroundRela == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #isV500PowerGridProblem="record">
                <iconpark-icon :name="record.isV500PowerGridProblem == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #filePath="record">
                <iconpark-icon :name="record.filePath == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #value13="record">
                <iconpark-icon :name="record.value13 == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #operation="record">
                <div class="operation-btn">
                    <template v-if="activeKey == 1">
                        <span class="operation-btn-item" @click.stop="editFile(record)">{{
                            record.status == 1 ? '核对' : '编辑'
                        }}</span>
                        <span class="operation-btn-item" @click.stop="deleteFile(record)"
                            >删除</span
                        >
                    </template>
                    <template v-if="activeKey == 2">
                        <span class="operation-btn-item" @click.stop="editFile(record)">编辑</span>
                        <span class="operation-btn-item" @click.stop="deleteFile(record)"
                            >删除</span
                        >
                        <span class="operation-btn-item" @click.stop="disableFile(record)"
                            >禁用</span
                        >
                        <span class="operation-btn-item" @click.stop="openFile(record)"
                            >置为开放</span
                        >
                    </template>
                </div>
            </template>
        </table-list>
        <!-- 删除 -->
        <tips-modal
            :width="'490px'"
            title="删除提示"
            :tipType="'danger'"
            class="tip-content-modal"
            :okText="'确定删除'"
            :openTipsModal.sync="openTipsPowerModal"
            @handleChangeFileModal="handleChangeClose"
        >
            <template #contentBody>
                <span class="modalTip">确定删除该数据么？</span>
            </template>
        </tips-modal>
        <!-- 开放、禁用 -->
        <tips-modal 
            :width="'490px'"
            :tipType= "'danger'"
            class="tip-content-modal" 
            :okText="tipModalType=='open'?'确定开放':'确定禁用'"  
            :openTipsModal.sync="openTipsOpenModal" 
            @handleChangeFileModal="handleChangeOpenModal" 
        >
        <template #customTitle>{{ tipTitle }}</template>
        <template #contentBody>
            <div class="tuning-tip">
                <iconpark-icon name="jinggao" size="18" class="success"></iconpark-icon>
                <span class="tuning-tip-title">{{ contentTip }}</span>
            </div>
            <a-form
                :colon="false"
                class="sort-form"
                ref="openFormRef"
                :model="openFormData"
                :labelCol="labelCol"
                labelAlign="left"
            >
                <a-form-item
                    label="原因"
                    name="reason"
                    :rules="[{ required: true, message: '请输入原因' }]"
                    >
                        <a-textarea
                            style="width: 358px"
                            :auto-size="{ minRows: 2, maxRows: 5 }"
                            v-model:value="openFormData.reason"
                            placeholder="请输入原因"
                        />
                </a-form-item>
            </a-form>
        </template>
        </tips-modal>
    </div>
</template>

<script setup>
    import { ref, reactive, toRefs, onUnmounted, onMounted, watch, onDeactivated,onActivated } from 'vue';
    import TableList from '@/components/tableList/TableList.vue';
    import TipsModal from '@/components/tipsDialog/TipsModal.vue';
    import mitt from '@/utils/eventBus';
    import { POWER_TABLE_LIST_CLOUMN,USER_STATUS, PUBLIC_STATUS } from '../currentPower.js';
    import { message } from 'ant-design-vue';
    import { useRouter } from 'vue-router';
    import _ from 'lodash';
    import { cityClomun } from '../../commonData';
    import {getGridList,disableGrid} from '@/api/modules/commonDataManage.js'
    const props = defineProps({
        activeKey: {
            type: Number,
            default: 1,
        },
    });
    const searchKey = ref({
    })
    const loading = ref(false);
    const router = useRouter();
    const clomun = ref(_.cloneDeep(POWER_TABLE_LIST_CLOUMN));
    const dataList =ref([
        {
            status: 1,
            id:1
        },
        {
            status: 2,
            id:2
        },
        {
            status: 3,
            id:3
        },
        {
            status: 4,
            id:4
        }
    ])
    // 处理标签key对应关系
    const handleStatus = (val) => {
        let dataArr = props.activeKey == 1 ? USER_STATUS : PUBLIC_STATUS;
        let obj = {
            class:'',
            label:''
        }
        dataArr.filter((item) => {
            if (item.value == val) {
                obj.class = item.className;
                obj.label = item.label;
            }
        });
        return obj;
    };
    // 开放、禁用
    const tipModalType =ref('') 
    const contentTip = ref('')
    const openTipsOpenModal = ref(false)
    const openFormRef = ref(null)
    const openFormData = ref({
        reason:''
    })
    const labelCol = {
        style: {
            width: '70px',
            marginRight: '6px',
        },
    };
    const page = ref({
        pageNo: 1,
        pageSize: 10,
        total: 0,
    });
    watch(
        () => props.activeKey,
        (val, oldVal) => {
            if (val) {
                handleSearch(searchKey.value);
            }
        },
    );
    // 搜索
    const handleSearch = (val) => {
        console.log('搜索', val, page.value);
        page.value.pageNo = 1;
        getTableData(val);
    };
    // 重置
    const resetSearch = (val) => {
        page.value.pageNo = 1;
        page.value.pageSize = 10;
        handleSearch(val);
    };
    // 获取表格数据
    const getTableData = (val) => {
        try {
            let data = {
                page: page.value.pageNo,
                pageSize: page.value.pageSize,
                ...val,
            };
            getGridList(data).then((res) => {
                console.log('res', res);
                dataList.value = res.data.map((item) => {
                    let statusObj = handleStatus(item.status);
                    return {
                        ...item,
                        'statusName': statusObj.label,
                        'statusClassName': statusObj.class,
                    };
                });
                page.value.total = res.total;
            });
        }catch(err) {
            console.log('err',err);
        }
        console.log('dataList',dataList.value);
        
    };
    // 表格
    const getRowData = (row) => {
        router.push({
            path: '/currentPower/detail',
            query: {
                id: row.value1,
            },
        });
        console.log('点击行', row);
    };
    // 获取页面分页
    const changePage = (val) => {
        page.value.pageNo = val.page;
        page.value.pageSize = val.pageSize;
        getTableData(searchKey.value);
    };
    const openTipsPowerModal = ref(false);
    const tipTitle = ref('');
    // 核对、编辑
    const editFile = (val) => {
        router.push({
            path: '/currentPower/add',
            query: {
                id: val.value1,
            },
        });
    };
    // 删除
    const deleteFile = (val) => {
        console.log('删除', val);
        openTipsPowerModal.value = !openTipsPowerModal.value;
    };
    const chooseFileDetail = ref({});
    // 禁用
    const disableFile = (val) => {
        chooseFileDetail.value = val;
        contentTip.value = '确定将该数据置为禁用状态么？';
        openTipsOpenModal.value = !openTipsOpenModal.value;
        tipModalType.value = 'disable';
        tipTitle.value = '禁用提示';
        console.log('禁用', val);
    };
    // 置为开放
    const openFile = (val) => {
        chooseFileDetail.value = val;
        contentTip.value = '确定将该数据置为开放状态么？';
        openTipsOpenModal.value = !openTipsOpenModal.value;
        tipModalType.value = 'open';
        tipTitle.value = '开放提示';
        console.log('置为开放', val);
    };
    // 关闭
    const handleChangeOpenModal = (val) => {
        if(val) {
            openFormRef.value.validateFields().then(()=> {
                submitOpenFile(tipModalType.value)
                console.log('检验成功',openFormRef.value);
            }).catch((error)=> {
                console.log('错误',error);
            })
        }else {
            openFormRef.value.resetFields()
            openTipsOpenModal.value = !openTipsOpenModal.value;
        }
        // submitOpenFile(tipModalType.value);
        console.log('handleChangeOpenModal', val);
    }
    // 提交状态修改
    const submitOpenFile = (type) => {
        let data = {
            id: chooseFileDetail.value.id,
        }
        switch (type) {
            case 'open':
                data.isDisable = false;
                data.reason = openFormData.value.reason;
                break;
            case 'disable':
                data.isDisable = true;
                data.reason = openFormData.value.reason;
                break;
            case 'delete':
                data.isDelete = true;
                break;    
        }
        try {
            let res = disableGrid(data)
            console.log('res',res);
            
        }catch(err) {
            console.log('err',err);
        }
        type == 'delete'? openTipsPowerModal.value = !openTipsPowerModal.value : openTipsOpenModal.value = !openTipsOpenModal.value;
        console.log('submitOpenFile', type);
    };
    // 关闭弹窗
    const handleChangeClose = (val) => {
        if(val) {
            submitOpenFile('delete');
        }else {
            openTipsPowerModal.value = !openTipsPowerModal.value
        } 
    };

    // 初始化兄弟组件通讯
    const initMitt =()=> {
        mitt.on('handleSearch',(val)=>{
            searchKey.value = val
            handleSearch(val);
        });
        mitt.on('resetSearch', (val) => {
            searchKey.value = val
            resetSearch(val);
        });
        mitt.on('getAreaInfo', (val) => {
            if (val == 1) {
                clomun.value = [...POWER_TABLE_LIST_CLOUMN];
            } else {
                clomun.value.splice(2, 1, cityClomun);
            }
        });
    }
    const deletMitt =()=> {
        mitt.off('handleSearch');
        mitt.off('resetSearch');
        mitt.off('getAreaInfo');
    }
    onMounted(() => {
        initMitt()
        console.log('onMounted');
    });
    onActivated(()=>{
        initMitt()
        console.log('actived');
    })
    onDeactivated(()=> {
        deletMitt()
        console.log('onDeactivated');
        
    })
    onUnmounted(() => {
        deletMitt()
        console.log('onUnmounted');
    });
</script>
<style scoped lang="scss">
@import '@/assets/css/tabs.scss';
    .user-list {
        padding: 0 0px 52px 0;
    }
    .tuning-tip {
        display: flex;      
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
            line-height: 22px;
        }
    }
</style>
