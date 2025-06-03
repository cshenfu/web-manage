<template>
    <div class="user-list">
        <project-list-search-bar
            :componentType="'wind'"
            ref="projectListRef"
            @handleSearch="handleSearch"
            @resetSearch="resetSearch"
        />
        <table-list
            class="user-table"
            :loading="loading"
            :tableData="tableData"
            :tableColumn="PROJECT_TABLE_LIST_CLOUMN"
            :page="page"
            @changePage="changePage"
        >
            <template #projectCode="{ record }">
                <a-popover overlay-class-name="name-popover-self">
                    <template #content>
                        {{ record.id }}
                    </template>
                    <div class="ellipsis-text-name">{{ record.projectCode }}</div>
                </a-popover>
            </template>
            <template #provinceName="{ record }">
                <span v-if="record.provinceName">{{ record.provinceName }}</span>
                <span v-if="record.cityName">{{ '/' + record.cityName }}</span>
                <span v-if="record.districtName">{{ '/' + record.districtName }}</span>
            </template>
            <template #projectStatus="{ record }">
                <div v-if="record.projectStatus == 7" class="status-content">
                    <div class="status-tag pending-icon">完成待审核</div>
                </div>
                <div class="status-tag finish-icon" v-if="record.projectStatus == 5">异常暂停</div>
                <div class="status-tag stop-icon" v-if="record.projectStatus == 6">已终止</div>
                <div class="status-tag bind-icon" v-if="record.projectStatus == 3">排队中</div>
                <div class="status-tag bind-icon" v-if="record.projectStatus == 2">初始化</div>
                <div class="status-tag bind-icon" v-if="record.projectStatus == 8">文件待解析</div>
                <div class="status-tag" v-if="record.projectStatus == 1">草稿</div>
                <div
                    class="status-tag has-bind-icon"
                    @click.stop="showProjectProcess(record)"
                    v-if="record.projectStatus == 4"
                    >计算中</div
                >
                <div v-if="record.projectStatus == 9" class="status-content">
                    <div class="status-tag pending-icon">计算完成</div>
                </div>
            </template>
            <template #projectNode="{ record }">
                <div>{{ record.projectNode }}</div>
                <span v-if="!record.projectNode">--</span>
            </template>
            <template #totalProjectCapacity="{ record }">
                <div
                    >{{ record.totalProjectCapacity ? record.totalProjectCapacity : '--' }} /
                    {{ record.currentProjectCapacity ? record.currentProjectCapacity : '--' }}</div
                >
            </template>
            <template #reason="{ record }">
                <a-popover overlay-class-name="name-popover-self">
                    <template #content>
                        {{ record.reason }}
                    </template>
                    <div class="ellipsis-text-name">{{ record.reason }}</div>
                </a-popover>
            </template>
            <template #isDel="{ record }">
                <a-popover overlay-class-name="name-popover-self">
                    <template #content>
                        {{ record.deleteReason }}
                    </template>
                    <div class="ellipsis-text-name">{{ record.isDel == 1 ? '已删除' : '--' }}</div>
                </a-popover>
            </template>
            <template #createTime="{ record }">
                <div
                    >{{
                        record.createTime
                            ? dayjs(record.createTime).format('YYYY-MM-DD HH:mm:ss')
                            : '--'
                    }}
                </div>
            </template>
            <template #finishTime="{ record }">
                <div
                    >{{
                        record.finishTime
                            ? dayjs(record.finishTime).format('YYYY-MM-DD HH:mm:ss')
                            : '--'
                    }}
                </div>
            </template>
            <template #operation="{ record }">
                <div class="operation-btn">
                    <template
                        v-if="
                            record.projectStatus == 3 ||
                            record.projectStatus == 4 ||
                            record.projectStatus == 5
                        "
                    >
                        <span class="operation-btn-item" @click.stop="terminate(record)"
                            >终止计算</span
                        >
                        <span class="operation-btn-item" @click.stop="getRowData(record)"
                            >查看详情</span
                        >
                    </template>
                    <template v-if="record.projectStatus == 6">
                        <span class="operation-btn-item" @click.stop="getRowData(record)"
                            >查看详情</span
                        >
                        <span class="operation-btn-item" @click.stop="del(record)">项目删除</span>
                    </template>
                    <template v-if="record.projectStatus == 7 || record.projectStatus == 9">
                        <template v-if="record.itemType !== 2">
                            <span class="operation-btn-item" @click.stop="getRowData(record)"
                                >查看详情</span
                            >
                        </template>
                        <span class="operation-btn-item" @click.stop="previewDataBtn(record)"
                            >数据预览</span
                        >

                        <span class="operation-btn-item" @click.stop="del(record)">项目删除</span>
                    </template>
                </div>
            </template>
        </table-list>
        <tips-modal
            :width="'490px'"
            class="tip-content-modal"
            :okText="okText"
            :openTipsModal.sync="openTipsProjectModal"
            @handleChangeFileModal="handleChangeSortModal"
        >
            <template #customTitle>{{ tipTitle }}</template>
            <template #contentBody>
                <a-form
                    :colon="false"
                    class="sort-form"
                    ref="changeSortFormRef"
                    :model="currentSelectData"
                    :labelCol="labelCol"
                    labelAlign="left"
                >
                    <a-form-item label="所选项目" name="name">
                        <div class="name-detail manage-detail">
                            <p>{{ currentSelectData.projectName }}</p>
                            <p>{{ currentSelectData.companyName }}</p>
                        </div>
                    </a-form-item>
                    <template v-if="tipModalType == 'sortChange'">
                        <a-form-item label="当前队列" name="operationType">
                            <div class="operation-type">
                                <p>第{{ currentSelectData.queueIndex }}位</p>
                            </div>
                        </a-form-item>
                        <a-form-item
                            label="调整位数"
                            name="sort"
                            :rules="[{ required: true, message: '请输入调整到第几位，如：' }]"
                        >
                            <a-input
                                style="width: 358px"
                                v-model:value="currentSelectData.sort"
                                placeholder="请输入调整到第几位，如：1"
                            />
                        </a-form-item>
                    </template>
                    <template v-if="showContent">
                        <div class="tuning-tip">
                            <iconpark-icon name="jinggao" size="18" class="success"></iconpark-icon>
                            <span class="tuning-tip-title">{{
                                `确定${tipModalContent}该项目计算么？`
                            }}</span>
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
                            v-model:value="currentSelectData.reason"
                            placeholder="请输入原因"
                        />
                    </a-form-item>
                </a-form>
            </template>
        </tips-modal>
    </div>
</template>

<script setup>
    import {
        ref,
        reactive,
        toRefs,
        onBeforeMount,
        onMounted,
        watch,
        computed,
        onActivated,
    } from 'vue';
    import ProjectListSearchBar from './ProjectListSearchBar.vue';
    import TableList from '@/components/tableList/TableList.vue';
    import TipsModal from '@/components/tipsDialog/TipsModal.vue';
    import { PROJECT_TABLE_LIST_CLOUMN } from '../projectList.js';
    import { message, Result, Upload } from 'ant-design-vue';
    import { useRouter } from 'vue-router';
    import dayjs from 'dayjs';
    import {
        getProjectList,
        stopProject,
        deleteProject,
    } from '@/api/modules/projectManage';
    import { FILE_MAP_TYPE } from '../projectList.js';
    const props = defineProps({
        activeKey: {
            type: Number,
            default: 1,
        },
    });
    const loading = ref(false);
    const router = useRouter();
    const projectListRef = ref();
    const page = ref({
        pageNo: 1,
        pageSize: 10,
        total: 0,
    });
    let tableData = ref([]);
    // 搜索
    const handleSearch = (val) => {
        page.value.pageNo = 1;
        getTableData(val);
    };
    // 重置
    const resetSearch = (val) => {
        handleSearch(val);
    };
    // 获取表格数据
    const getTableData = (val) => {
        let { node, companyName, projectName, itemType, projectCode, isShowDel } = { ...val };
        getProjectList({
            itemType,
            node,
            companyName,
            projectName,
            projectCode,
            isShowDel: isShowDel ? isShowDel : 0,
            pageNo: page.value.pageNo,
            pageSize: page.value.pageSize,
            projectStatus: props.activeKey,
        }).then((res) => {
            if (res.code == 200) {
                page.value.total = res.data.total ? res.data.total : 0;
                tableData.value = res.data.list || [];
            }
        });
    };
    watch(
        () => props.activeKey,
        (val, oldVal) => {
            console.log('哈哈哈哈', props.activeKey);

            page.value.pageNo = 1;
            getTableData(projectListRef.value.searchKey);
        },
        {},
    );
    // 表格
    const getRowData = (row) => {
        sessionStorage.setItem('currentProject', JSON.stringify(row));
        let path ='/tt/windUntils/detail';
        router.push({
            path: path,
            query: {
                id: row.id,
            },
        });
    };
    // 获取页面分页
    const changePage = (val) => {
        page.value.pageNo = val.page;
        page.value.pageSize = val.pageSize;
        getTableData(projectListRef.value.searchKey);
    };
    const showContent = computed(() => {
        return (
            tipModalType.value == 'terminate' ||
            tipModalType.value == 'del'
        );
    });
    const openTipsProjectModal = ref(false);
    const okText = ref('确定调整');
    const tipModalContent = ref('');
    const tipTitle = ref('');
    const changeSortFormRef = ref(null);
    const labelCol = {
        style: {
            width: '70px',
            marginRight: '6px',
        },
    };
    const tipModalType = ref('');
    const currentSelectData = ref(null);
    // 终止计算
    const terminate = (val) => {
        currentSelectData.value = { ...val };
        currentSelectData.value.reason = '';
        tipModalType.value = 'terminate';
        tipModalContent.value = '终止';
        tipTitle.value = '终止计算';
        okText.value = '确定终止';
        openTipsProjectModal.value = !openTipsProjectModal.value;
    };
    
    // 获取调整队列
    const handleChangeSortModal = (val) => {
        if (val) {
            changeSortFormRef.value
                .validateFields()
                .then(() => {
                    switch (tipModalType.value) {
                        case 'terminate':
                            submitTerminate();
                            break;
                        case 'del':
                            submitDelProject();
                            break;
                    }
                    changeSortFormRef.value.resetFields();
                    openTipsProjectModal.value = !openTipsProjectModal.value;
                })
                .catch((error) => {
                    console.log('错误', error);
                });
        } else {
            openTipsProjectModal.value = !openTipsProjectModal.value;
            changeSortFormRef.value.resetFields();
        }
    };

    // 提交终止计算
    const submitTerminate = () => {
        stopProject({
            projectId: currentSelectData.value.id,
            reason: currentSelectData.value.reason,
        }).then((res) => {
            if (res.code == 200) {
                getTableData(projectListRef.value.searchKey);
            }
        });
    };
    // 提交删除项目
    const submitDelProject = () => {
        let data = {
            projectId: currentSelectData.value.id,
            reason: currentSelectData.value.reason,
        };
        deleteProject(data).then((res) => {
            if (res.code == 200) {
                message.success('删除成功');
                getTableData(projectListRef.value.searchKey);
            }
        });
    };
    // 显示项目计算进度
    const showProjectProcess = (record) => {
        router.push({
            path: '/projectContro/progress',
        });
    };
    // 预览数据
    const previewDataBtn = (record) => {
        // Todo需要更改
        sessionStorage.setItem('projectName', record.projectName);
        sessionStorage.setItem('projectID', record.id);
        sessionStorage.setItem('currentProjectCapacity', record.currentProjectCapacity);
        router.push({
            path: '/projectContro/tdMapResult',
            id: record.id,
        });
    };
    // 删除项目
    const del = (val) => {
        currentSelectData.value = { ...val };
        currentSelectData.value.reason = '';
        tipModalType.value = 'del';
        tipModalContent.value = '删除';
        tipTitle.value = '删除提示';
        okText.value = '确定删除';
        openTipsProjectModal.value = !openTipsProjectModal.value;
    };

    onBeforeMount(() => {});
    onMounted(() => {
        // getTableData(projectListRef.value.searchKey);
    });
    onActivated(() => {
        getTableData(projectListRef.value.searchKey);
    });
</script>
<style scoped lang="scss">
    .user-list {
        // padding: 0px 0px 48px 0 !important;
        .status-tag {
            // min-width: 52px;
            padding: 0 8px;
            height: 22px;
            background: #f1f1f1;
            color: #7c8294;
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
            cursor: pointer;
        }

        .tuning-tip {
            display: flex;
            height: 42px;
            align-items: center;
            padding: 8px 0 5px 0;
            background: #fef1df;
            border-radius: 4px;
            margin-bottom: 20px;
            .success {
                color: #fe830f;
                margin: 0 9px 0 12px;
            }
            .tuning-tip-title {
                font-size: 14px;
                color: #21263f;
                line-height: 18px;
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
            padding: 5px 0;
            font-size: 12px;
            line-height: 12px;
            p {
                color: #363b4d;
                &:last-child {
                    color: #7c8294;
                    margin-top: 12px;
                }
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
    .flex-ul {
        display: flex;
        padding-left: 10px;
        border: 1px solid #ddd;
        li {
            flex: 1;
            &:nth-child(1) {
                flex: none;
                padding-top: 10px;
                width: 180px;
                border-right: 1px solid #ddd;
            }
            &:last-child {
                border: none;
            }
        }
    }
    .loading-spin {
        width: 100%;
        height: 100%;
        position: absolute;
        top: 0;
        left: 0;
        background-color: rgba(0, 0, 0, 0.25);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10;
    }
    .flex-ul-title {
        background-color: #f2f7f7;
        font-weight: bold;
    }
    .flex-ul-content {
        overflow: auto;
        max-height: calc(100vh - 300px);
        overflow: auto;
        .flex-ul {
            display: flex;
            padding-left: 10px;
            border: 1px solid #ddd;
            border-top: none;
            li {
                border-right: 1px solid #ddd;

                flex: 1;
                &:nth-child(1) {
                    flex: none;
                    padding-top: 10px;
                    width: 180px;
                }
                &:last-child {
                    border: none;
                }
            }
        }
    }

    .flex-ul-li {
        display: flex;
        align-items: stretch;
        p {
            flex: 1;
            border-bottom: 1px solid #ddd;
            padding: 10px 10px;
            &:nth-child(1) {
                border-right: 1px solid #ddd;
            }
            &:last-child {
                flex: none;
                width: 100px;
            }
            &.flex-link,
            span {
                color: #036b64;
                cursor: pointer;

                .repalce-btn {
                    margin-left: 10px;
                }
            }
        }
        &:last-child {
            p {
                border-bottom: none;
            }
        }
    }
</style>
