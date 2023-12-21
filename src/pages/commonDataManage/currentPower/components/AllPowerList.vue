<template>
    <div class="user-list">
        <current-power-list-search-bar
            ref="powerListRef"
            @handleSearch="handleSearch"
            @resetSearch="resetSearch"
            @getModeType="getModeType"
        />
        <table-list
            class="user-table"
            :loading="loading"
            :tableData="data"
            :tableColumn="POWER_TABLE_LIST_CLOUMN"
            :page="page"
            @getRowData="getRowData"
            @changePage="changePage"
        >
            <template #value3="record">
                <div class="associated-num has-bind-clor">
                    <span v-if="record.value3.length <= 1">{{ record.value3[0] }}</span>
                    <template v-if="record.value3.length > 1">
                        <a-popover title="">
                            <template #content>
                                <p v-for="(item, index) in record.value3" :key="index">{{
                                    item
                                }}</p>
                            </template>
                            <span>{{ record.value3[0] }}...共{{ record.value3.length }}个</span>
                        </a-popover>
                    </template>
                </div>
            </template>
            <template #value5="record">
                <template v-if="activeKey == 1">
                    <div :key="activeKey" class="status-tag pending-icon" v-if="record.value5 == 1"
                        >已完成</div
                    >
                    <div :key="activeKey" class="status-tag finish-icon" v-if="record.value5 == 2"
                        >解析失败</div
                    >
                    <div :key="activeKey" class="status-tag bind-icon" v-if="record.value5 == 4"
                        >系统解析</div
                    >
                </template>
                <template v-if="activeKey == 2">
                    <div :key="activeKey" class="status-tag pending-icon" v-if="record.value5 == 1"
                        >已开放</div
                    >
                    <div :key="activeKey" class="status-tag finish-icon" v-if="record.value5 == 2"
                        >已禁用</div
                    >
                </template>
            </template>
            <template #value6="record">
                <iconpark-icon :name="record.value6 == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #value7="record">
                <iconpark-icon :name="record.value7 == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #value8="record">
                <iconpark-icon :name="record.value8 == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #value9="record">
                <iconpark-icon :name="record.value9 == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #value10="record">
                <iconpark-icon :name="record.value10 == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #value11="record">
                <iconpark-icon :name="record.value11 == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #value12="record">
                <iconpark-icon :name="record.value12 == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #value13="record">
                <iconpark-icon :name="record.value13 == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #operation="record">
                <div class="operation-btn">
                    <template v-if="activeKey == 1">
                        <span class="operation-btn-item" @click.stop="editFile(record)">{{
                            record.value5 == 1 ? '核对' : '编辑'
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
            :tipType="'danger'"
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
    import { ref, reactive, toRefs, onBeforeMount, onMounted, watch, computed } from 'vue';
    import CurrentPowerListSearchBar from './CurrentPowerListSearchBar.vue';
    import TableList from '../../../../components/tableList/TableList.vue';
    import TipsModal from '../../../../components/tipsDialog/TipsModal.vue';

    import { POWER_TABLE_LIST_CLOUMN } from '../currentPower.js';
    import { message } from 'ant-design-vue';
    import { useRouter } from 'vue-router';
    const props = defineProps({
        activeKey: {
            type: Number,
            default: 1,
        },
    });

    const loading = ref(false);
    const router = useRouter();
    const modeType = ref('a');
    const powerListRef = ref();
    const data = [
        {
            value1: 'FDL0767899',
            value2: '毕节市织金县风电场工程',
            value3: ['FD00767899'],
            value4: '1',
            value5: '1',
            value6: '1',
            value7: '2',
            value8: '1',
            value9: '1',
            value10: '1',
            value11: '2',
            value12: '1',
            value13: '2023-11-18 09:00',
        },
        {
            status: 1,
            value1: 'FDL0767899',
            value2: '毕节市织金县风电场工程',
            value3: ['FD00767899', 'FD00767899'],
            value4: '2',
            value5: '2',
            value6: '1',
            value7: '2',
            value8: '1',
            value9: '1',
            value10: '1',
            value11: '2',
            value12: '1',
            value13: '2023-11-18 09:00',
        },
        {
            value1: 'FDL0767899',
            value2: '毕节市织金县风电场工程',
            value3: ['FD00767899', 'FD00767899'],
            value4: '3',
            value5: '3',
            value6: '1',
            value7: '2',
            value8: '1',
            value9: '1',
            value10: '1',
            value11: '2',
            value12: '1',
            value13: '2023-11-18 09:00',
        },
        {
            value1: 'FDL0767899',
            value2: '毕节市织金县风电场工程',
            value3: ['FD00767899', 'FD00767899'],
            value4: '4',
            value5: '4',
            value6: '1',
            value7: '2',
            value8: '1',
            value9: '1',
            value10: '1',
            value11: '2',
            value12: '1',
            value13: '2023-11-18 09:00',
        },
        {
            value1: 'FDL0767899',
            value2: '毕节市织金县风电场工程',
            value3: ['FD00767899', 'FD00767899'],
            value4: '5',
            value5: '5',
            value6: '1',
            value7: '2',
            value8: '1',
            value9: '1',
            value10: '1',
            value11: '2',
            value12: '1',
            value13: '2023-11-18 09:00',
        },
    ];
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
        current: 1,
        size: 10,
        totalNum: 10000,
    });
    watch(
        () => props.activeKey,
        (val, oldVal) => {
            if (val) {
                getTableData(powerListRef.value.searchKey);
            }
        },
    );
    // 搜索
    const handleSearch = (val) => {
        console.log('搜索', val, page.value);
        getTableData(val);
    };
    // 重置
    const resetSearch = (val) => {
        page.value.current = 1;
        page.value.size = 10;
        handleSearch(val);
    };
    // 获取表格数据
    const getTableData = (val) => {
        console.log('请求是数据', val);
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
        page.value.current = val.page;
        page.value.size = val.pageSize;
        getTableData(powerListRef.value.searchKey);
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
        tipTitle.value = '删除提示';
    };
    // 禁用
    const disableFile = (val) => {
        contentTip.value = '确定将该数据置为禁用状态么？';
        openTipsOpenModal.value = !openTipsOpenModal.value;
        tipModalType.value = 'disable';
        tipTitle.value = '禁用提示';
        console.log('禁用', val);
    };
    // 置为开放
    const openFile = (val) => {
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
        openTipsOpenModal.value = !openTipsOpenModal.value;
        console.log('submitOpenFile', type);
    };
    //
    // 关闭弹窗
    const handleChangeClose = (val) => {
        confirmDelete();
        openTipsPowerModal.value = !openTipsPowerModal.value;
    };
    // 确认删除
    const confirmDelete = () => {
        console.log('确认删除');
    };
    const getModeType = (val) => {
        modeType.value = val;
        console.log('获取模式类型', val);
    };
    onBeforeMount(() => {
        //console.log('2.组件挂载页面之前执行----onBeforeMount')
    });
    onMounted(() => {
        //console.log('3.-组件挂载到页面之后执行-------onMounted')
    });
</script>
<style scoped lang="scss">
    .user-list {
        padding: 16px 24px 52px 0;
        .status-tag {
            min-width: 52px;
            padding: 0 8px;
            height: 22px;
            background: #fef1df;
            border-radius: 2px;
            text-align: center;
            line-height: 22px;
            font-size: 12px;
        }
        .pending-icon {
            background: #e8f7e3;
            color: #50b72a;
        }
        .long-time {
            font-size: 12px;
            line-height: 12px;
            color: #7c8294;
            margin-top: 5px;
        }
        .finish-icon {
            background: #fee9e9;
            color: #ff3e3e;
        }
        .stop-icon {
            background: #eeeff2;
            color: #7c8294;
        }
        .bind-icon {
            background: #fef1df;
            color: #ff8411;
        }
        .has-bind-icon {
            background: #dfecff;
            color: #4b74fe;
        }
        .associated-num {
            cursor: pointer;
        }
        .has-bind-clor {
            color: #036b64;
        }
        .operation-type {
            font-size: 12px;
            color: #363b4d;
            line-height: 12px;
        }
        .manage-detail {
            border: none;
        }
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
