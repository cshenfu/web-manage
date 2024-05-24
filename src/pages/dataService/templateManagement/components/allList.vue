<template>
    <div class="user-list">
        <!-- <div class="fixed-group">
            <a-button type="primary">
                <iconpark-icon name="xinzeng"></iconpark-icon>
                新增模板
            </a-button>
        </div> -->
        <searchBar
            ref="userListRef"
            @handleSearch="handleSearch"
            @resetSearch="resetSearch"
        ></searchBar>
        <table-list
            class="user-table"
            :loading="loading"
            :tableData="data"
            :tableColumn="USER_TABLE_LIST_CLOUMN"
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
                    ></iconpark-icon
                ></div>
            </template>
            <template #operation="{record, index}">
                <div class="operation-btn">
                    <a-popover
                        placement="bottomLeft"
                        v-model:visible="record.visibleCopy"
                        title="复制到"
                        trigger="click"
                    >
                        <template #content>
                            <a-select style="width: 188px">
                                <a-select-option value="jack">草稿</a-select-option>
                                <a-select-option value="lucy">Lucy</a-select-option>
                                <a-select-option value="disabled" disabled
                                    >Disabled</a-select-option
                                >
                                <a-select-option value="Yiminghe">yiminghe</a-select-option>
                            </a-select>
                            <p class="handle-group-button">
                                <a-button @click.stop="record.visibleCopy = false"
                                    >取消</a-button
                                >
                                <a-button type="primary" @click.stop="onHandleChangeCopy(index)">确定</a-button>
                            </p>
                        </template>
                        <span
                            class="operation-btn-item"
                            @click.stop="record.visibleCopy = !record.visibleCopy"
                            >复制</span
                        >
                    </a-popover>
                    <!-- <a-popover
                        placement="bottomLeft"
                        v-model:visible="record.visible"
                        title="保存到"
                        trigger="click"
                    >
                        <template #content>
                            <a-select style="width: 188px">
                                <a-select-option value="jack">草稿</a-select-option>
                                <a-select-option value="lucy">Lucy</a-select-option>
                                <a-select-option value="disabled" disabled
                                    >Disabled</a-select-option
                                >
                                <a-select-option value="Yiminghe">yiminghe</a-select-option>
                            </a-select>
                            <p class="handle-group-button">
                                <a-button>取消</a-button>
                                <a-button type="primary">确定</a-button>
                            </p>
                        </template>
                        <span class="operation-btn-item" @click.stop="editFile(record)">保存</span>
                    </a-popover> -->
                    <span
                        class="operation-btn-item"
                        @click.stop="handleRecord(1, record)"
                        v-if="props.activeKey == 4"
                    >
                        上架
                    </span>
                    <span
                        class="operation-btn-item"
                        @click.stop="handleRecord(2, record)"
                        v-if="props.activeKey == 5"
                    >
                        下架
                    </span>
                    <span
                        class="operation-btn-item"
                        @click.stop="setPackage(record)"
                        v-if="props.activeKey !== 4 && props.activeKey !== 5"
                    >
                        编辑
                    </span>
                    <span
                        class="operation-btn-item"
                        @click.stop="templateInfo(record)"
                        v-if="props.activeKey == 2 || props.activeKey == 3"
                    >
                        模板信息
                    </span>
                    <span
                        class="operation-btn-item"
                        @click.stop="handleRecord(3, record)"
                        v-if="props.activeKey !== 5"
                    >
                        删除
                    </span>
                    <span
                        class="operation-btn-item"
                        @click.stop="handleRecord(4, record)"
                        v-if="props.activeKey == 3"
                    >
                        发布
                    </span>
                </div>
            </template>
        </table-list>
        <!-- 模板信息弹窗 -->
        <tips-modal
            :width="'490px'"
            :tipType="'success'"
            class="tip-content-modal"
            :okText="'保存'"
            :openTipsModal.sync="openTipsTemplateInfoModal"
            @handleChangeFileModal="handleTemplateInfoModal"
        >
            <template #customTitle>模板信息管理</template>
            <template #contentBody>
                <a-form
                    :colon="false"
                    class="sort-form"
                    ref="changeTemplateFormRef"
                    :model="templateFormData"
                    :labelCol="labelCol"
                    labelAlign="right"
                >
                    <a-form-item
                        label="适用项目"
                        name="name"
                        :rules="[{ required: true, message: '请选择模板所适用的项目' }]"
                    >
                        <a-input v-model:value="templateFormData.name" :disabled="true"></a-input>
                    </a-form-item>
                    <a-form-item
                        label="模板所属"
                        name="value1"
                        :rules="[{ required: true, message: '请选择模板所适用的项目' }]"
                    >
                        <a-input v-model:value="templateFormData.value1" :disabled="true"></a-input>
                    </a-form-item>
                    <a-form-item
                        label="模板名称"
                        name="value2"
                        :rules="[{ required: true, message: '请选择模板所适用的项目' }]"
                    >
                        <a-input
                            :maxlength="100"
                            placeholder="请输入，最多100个字"
                            v-model:value="templateFormData.value2"
                        ></a-input>
                    </a-form-item>
                    <!-- <a-form-item
                        label="模板分类"
                        name="value3"
                        :rules="[{ required: true, message: '请选择模板分类' }]"
                    >
                        <a-select placeholder="请选择" ref="select" v-model:value="templateFormData.value3">
                            <a-select-option value="jack">Jack</a-select-option>
                        </a-select>
                    </a-form-item> -->
                    <a-form-item
                        label="模板版本"
                        name="value4"
                        :rules="[{ required: true, message: '请输入模板版本' }]"
                    >
                        <a-input
                            :maxlength="20"
                            placeholder="请输入，最多20个字"
                            v-model:value="templateFormData.value4"
                        ></a-input>
                    </a-form-item>
                    <a-form-item
                        label="模板说明"
                        name="value5"
                        :rules="[{ required: false, message: '请输入模板版本' }]"
                    >
                        <a-textarea
                            :maxlength="100"
                            :auto-size="{ minRows: 4, maxRows: 5 }"
                            v-model:value="templateFormData.value5"
                            placeholder="请输入模板描述，最多100个字"
                        />
                    </a-form-item>
                </a-form>
            </template>
        </tips-modal>
        <!-- 模板上架下架删除信息弹窗 -->
        <tips-modal
            :width="'490px'"
            :tipType="tipHandleState"
            class="tip-content-modal"
            :openTipsModal.sync="openTipsHandleModal"
            @handleChangeFileModal="handleModal"
        >
            <template #customTitle>{{ tipHandleTitle }}</template>
            <template #contentBody>
                {{ tipHandleContent }}
            </template>
        </tips-modal>
    </div>
</template>

<script setup>
    import { ref, reactive, onBeforeMount, onMounted, watch, computed } from 'vue';
    import searchBar from './searchBar.vue';
    import TableList from '../../../../components/tableList/TableList.vue';
    import { USER_TABLE_LIST_CLOUMN } from './allList';
    import TipsModal from '../../../../components/tipsDialog/TipsModal.vue';
    import { message } from 'ant-design-vue';
    import { useRouter } from 'vue-router';
    const props = defineProps({
        activeKey: {
            type: Number,
            default: 1,
        },
    });
    const router = useRouter();
    const userListRef = ref();
    const data = ref([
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
            visibleCopy: false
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
            visibleCopy: false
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
            visibleCopy: false
        },
    ]);
    const page = ref({
        current: 1,
        size: 10,
        totalNum: 10000,
    });
    watch(
        () => props.activeKey,
        (val, oldVal) => {
            if (val) {
                getTableData(userListRef.value.searchKey);
            }
        },
    );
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
    };
    // 获取页面分页
    const changePage = (val) => {
        page.value.current = val.page;
        page.value.size = val.pageSize;
        getTableData(userListRef.value.searchKey);
    };
    // 单条数据操作
    const openTipsHandleModal = ref(false);
    const tipHandleTitle = ref('');
    const tipHandleContent = ref('');
    const tipHandleState = ref('warning');
    const handleRecord = (type, record) => {
        openTipsHandleModal.value = true;
        tipHandleTitle.value = '提示信息';
        switch (type) {
            case 1:
                // 上架
                tipHandleState.value = 'success';
                tipHandleContent.value = '是否要上架该模板？';
                break;
            case 2:
                // 下架
                tipHandleState.value = 'drange';
                tipHandleContent.value = '是否要下架该模板？';
                break;
            case 3:
                // 删除
                tipHandleState.value = 'danger';
                tipHandleContent.value = '是否要删除该模板？';
                break;
            case 4:
                // 发布
                tipHandleState.value = 'success';
                tipHandleContent.value = '是否要发布该模板？';
                break;
            default:
                break;
        }
    };
    const handleModal = (value) => {
        if (value) {
            // 相关操作
        } else {
            openTipsHandleModal.value = false;
        }
    };

    // 弹窗模板信息变量
    const changeTemplateFormRef = ref(null);
    const openTipsTemplateInfoModal = ref(false);
    const templateFormData = ref({});
    const templateInfo = () => {
        openTipsTemplateInfoModal.value = true;
    };
    const handleTemplateInfoModal = (value) => {
        if (value) {
            changeTemplateFormRef.value.validateFields().then(() => {
                openTipsTemplateInfoModal.value = false;
            });
        } else {
            changeTemplateFormRef.value.resetFields();
            openTipsTemplateInfoModal.value = false;
        }
    };

    // 编辑文件
    const editFile = (file) => {
        openManageSetModal.value = !openManageSetModal.value;
        console.log('编辑', file);
    };
    // 服务设置
    const setPackage = (file) => {
        console.log('服务设置', file);
    };
    const labelCol = {
        style: {
            // width: '70px',
            marginRight: '6px',
        },
    };
    // 弹窗复制操作
    const onHandleChangeCopy = (index) => {
        data.value[index].visibleCopy = false
    }

    onBeforeMount(() => {
        //console.log('2.组件挂载页面之前执行----onBeforeMount')
    });
    onMounted(() => {
        //console.log('3.-组件挂载到页面之后执行-------onMounted')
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
