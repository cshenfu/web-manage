<template>
    <div class="user-list">

        <table-list
            class="user-table"
            :loading="loading"
            :tableData="data"
            :tableColumn="clomun"
            :page="page"
            @getRowData="getRowData"
            @changePage="changePage"
        >
            <template #value4="record">
                <div v-if="record.value4 == 1" class="status-content">
                    <div class="status-tag pending-icon">正常</div>
                </div>
                <div class="status-tag finish-icon" v-if="record.value4 == 2">已冻结</div>
                <div class="status-tag stop-icon" v-if="record.value4 == 3">已停用</div>
            </template>
            <template #value5="record">
                <div class="status-tag bind-icon" v-if="record.value4 == 1">待绑定</div>
                <div class="status-tag has-bind-icon" v-if="record.value4 == 2">已绑定</div>
            </template>
            <template #value6="record">
                <div>{{ record.value6 }}</div>
                <span v-if="!record.value6">--</span>
            </template>
            <template #value7="record">
                <div>{{ record.value7 }}</div>
                <span v-if="!record.value7">--</span>
            </template>
            <template #value8="record">
                <div>{{ record.value8 }}</div>
                <span v-if="!record.value8">--</span>
            </template>
            <template #value9="record">
                <div @click.stop="goToHistory(record)" class="history-num">
                    {{ record.value9 }}
                    <iconpark-icon
                        name="chakan"
                        size="12"
                        v-if="record.value9 > 0"
                        class="num-icon"
                    ></iconpark-icon>
                </div>
            </template>
            <template #operation="record">
                <div class="operation-btn">
                    <span class="operation-btn-item" @click.stop="editFile(record)"> 编辑 </span>
                    <span class="operation-btn-item" @click.stop="deleteFile(record)"> 删除 </span>
                </div>
            </template>
        </table-list>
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
    </div>
</template>

<script setup>
    import { ref, reactive, onBeforeMount, onMounted, watch, computed, onUnmounted, onActivated,onDeactivated } from 'vue';
    import TableList from '../../../../components/tableList/TableList.vue';
    import TipsModal from '../../../../components/tipsDialog/TipsModal.vue';
    import { THUNDER_TABLE_LIST_CLOUMN, CING_TABLE_LIST_CLOUMN,
    ACID_RAIN_TABLE_LIST_CLOUMN,TEMPERATURE_RAIN_TABLE_LIST_CLOUMN } from './allList';
    import { message } from 'ant-design-vue';
    import { useRouter } from 'vue-router';
    import mitt from '@/utils/eventBus';
    import _ from 'lodash';
    import { cityClomun } from '../../commonData';
    const props = defineProps({
        activeKey: {
            type: Number,
            default: 1,
        },
    });
    const TABLE_COLUMNS = {
        1: THUNDER_TABLE_LIST_CLOUMN,
        2: CING_TABLE_LIST_CLOUMN,
        3: ACID_RAIN_TABLE_LIST_CLOUMN,
        4: TEMPERATURE_RAIN_TABLE_LIST_CLOUMN,
    };
    const router = useRouter();
    const userListRef = ref();
    const areaType= ref('1')
    const data = [
        {
            value1: 'FDL0767899',
            value2: '毕节市织金县风电场工程',
            value3: '贵州省/毕节市/织金县',
            value4: '1',
            value5: '1',
            value6: '10,000 万元',
            value7: '20%',
            value8: '10%',
            value9: 3,
            value10: '2023-11-18 09:00',
            value11: '2023-11-18 09:00',
        },
        {
            status: 1,
            value1: 'FDL0767899',
            value2: '毕节市织金县风电场工程',
            value3: '贵州省/毕节市/织金县',
            value4: '2',
            value5: '2',
            value6: '10,000 万元',
            value7: '20%',
            value8: '10%',
            value9: 0,
            value10: '2023-11-18 09:00',
            value11: '2023-11-18 09:00',
        },
        {
            value1: 'FDL0767899',
            value2: '毕节市织金县风电场工程',
            value3: '贵州省/毕节市/织金县',
            value4: '3',
            value5: '1',
            value6: '10,000 万元',
            value7: '20%',
            value8: '10%',
            value9: 0,
            value10: '2023-11-18 09:00',
            value11: '2023-11-18 09:00',
        },
    ];
    const clomun = ref([]);
    const searchKey = ref({})
    const page = ref({
        current: 1,
        size: 10,
        totalNum: 10,
    });
    watch(
        () => props.activeKey,
        (val, oldVal) => {

            initColumn(val)
            if (val) {
                getTableData(searchKey.value);
            }
        },
    );
    // 根据activeKey获取改变column值
    const initColumn = (val) => {
        clomun.value = _.cloneDeep(TABLE_COLUMNS[val]);    
    }
    const loading = ref(false);
    // 按钮操作
    const currentClickData = ref({});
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
        console.log('点击行', row);
        router.push({
            path: '/climate/detail',
            query: { 
                id: row.id,
                type: props.activeKey,
                areaType: areaType.value
            }
        })
    };
    // 获取页面分页
    const changePage = (val) => {
        page.value.current = val.page;
        page.value.size = val.pageSize;
        getTableData(userListRef.value.searchKey);
    };
    // 编辑文件
    const editFile = (file) => {
        console.log('编辑', file);
        router.push({
            path: '/climate/edit',
            query: {
                type: props.activeKey,
                id: file.id,

            },
        });
    };
    // 删除文件
    const openTipsClimateModal = ref(false);
    const tipTitle = ref('');
    const deleteFile = (val) => {
        console.log('删除', val);
        openTipsClimateModal.value = !openTipsClimateModal.value;
        tipTitle.value = '删除提示';
    };
    // 关闭弹窗
    const handleChangeClose = (val) => {
        if (val) {
            confirmDelete();
        } else {
            openTipsClimateModal.value = !openTipsClimateModal.value;
        }
    };
    // 确认删除
    const confirmDelete = () => {
        console.log('确认删除');
        openTipsClimateModal.value = !openTipsClimateModal.value;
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
        mitt.on('updateListData', (val) => {
            console.log('获取弹窗更新', val);
            getTableData(searchKey.value);
        });
        mitt.on('getAreaInfo', (val) => {
            areaType.value = val;
            if (val == 1) {
                clomun.value = [...TABLE_COLUMNS[props.activeKey]];
            } else {
                clomun.value.splice(2, 1, cityClomun);
            }
        });
    }
    const deletMitt =()=> {
        mitt.off('handleSearch');
        mitt.off('resetSearch');
        mitt.off('updateListData');
        mitt.off('getAreaInfo');
    }
    onBeforeMount(() => {
        initColumn(props.activeKey)
        //console.log('2.组件挂载页面之前执行----onBeforeMount')
    });
    onMounted(() => {
        initMitt()
    });
    onActivated(()=>{
        initColumn(props.activeKey)
        initMitt()
    })
    onDeactivated(()=> {
        deletMitt()
    })
    onUnmounted(() => {
        deletMitt()
    });
</script>
<style scoped lang="scss">
    @import '../../../../assets/css/fixedGroup.scss';

    .user-list {
        .status-tag {
            width: 52px;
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

        .tuning-tip {
            display: flex;
            align-items: flex-start;
            // width: 442px;
            // height: 42px;
            padding: 8px 0 5px 0;
            background: #fef1df;
            border-radius: 4px;
            padding-right: 26px;

            .success {
                color: #fe830f;
                margin: 0 9px 0 12px;
            }

            .tuning-tip-title {
                font-size: 14px;
                color: #21263f;
                line-height: 20px;
            }
        }

        .history-num {
            display: flex;
            align-items: center;
            cursor: pointer;
            color: #036b64;

            .num-icon {
                margin-left: 5px;
            }
        }

        .name-detail {
            width: 358px;
            background: #ffffff;
            border-radius: 4px;
            padding: 5px 12px;
            border: 1px solid #d2d5e1;

            p {
                font-size: 12px;
                color: #363b4d;
                line-height: 20px;
            }
        }

        .name-tip {
            font-size: 12px;
            color: #7c8294;
            line-height: 12px;
            margin-top: 8px;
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

    .handle-group-button {
        margin: 18px 0 8px 0;
        text-align: right;

        button {
            &:first-child {
                margin-right: 16px;
            }
        }
    }
</style>
