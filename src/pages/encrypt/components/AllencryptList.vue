<template>
    <div class="allencrypt-list-component">
        <SearchBar @handleSearch="handleSearch">
            <a-input style="width: 220px" placeholder="设备编码" v-model="searchInfo.deviceCode">
                <template #suffix>
                    <iconpark-icon name="sousuo" size="12"></iconpark-icon>
                </template>
            </a-input>
        </SearchBar>
        <TableList
            @changePage="tableLogChangePage"
            class="table-common table-account"
            :page="tablePageEncrypt"
            :tableData="tableDataEncrypt"
            :tableColumn="tableColumnEncrypt"
        >
            <template #state="record">
                <span>{{ record['state'] == 1 ? '已绑定' : '未绑定' }}</span>
            </template>
            <template #value2="{ record }">
                <a-popover overlay-class-name="name-popover-self">
                    <template #content>
                        {{ record.value2 }}
                    </template>
                    <div class="ellipsis-text-name">{{ record.value2 }}</div>
            </a-popover>
            </template>
            <template #operation="record">
                <span class="handle-span" @click="del(record)">删除</span>
                <span class="handle-span"  @click="handleState(0, record)">置为停用</span>
                <span class="handle-span" @click="handleState(1, record)">启用</span>
            </template>
        </TableList>
        <!-- 置为停用、启用 -->
        <tips-modal
            :tipType="stateValue ? 'success' : 'danger'"
            class="tip-content-modal"
            :okText="stateValue ? '确定启用' : '确定停用'"
            :openTipsModal.sync="openModal"
            @handleChangeFileModal="handleModal"
            :width="'490px'"
        >
            <template #customTitle>{{ tipTitle }}</template>
            <template #contentBody>
                <p class="modal-desc">
                    <iconpark-icon :size="18" name="jinggao"></iconpark-icon>
                    <span>{{ tipContent }}</span>
                </p>
                <a-form
                    :colon="false"
                    class="manage-form"
                    ref="stateFormRef"
                    :model="formState"
                    labelAlign="left"
                >
                    <a-form-item
                        label="原因"
                        name="reason"
                        :rules="[{ required: true, message: '请输入原因', trigger: 'blur' }]"
                    >
                        <a-textarea
                            :auto-size="{ minRows: 2, maxRows: 5 }"
                            v-model:value="formState.reason"
                            placeholder="请输入原因"
                        />
                    </a-form-item>
                </a-form>
            </template>
        </tips-modal>
        <!-- 删除提示弹窗 -->
        <tips-modal
            :width="'490px'"
            :tipType="'danger'"
            :title="'删除设备'"
            class="tip-content-modal"
            :openTipsModal.sync="openTipsHandleModal"
            @handleChangeFileModal="tipsHandleModal"
        >
            <!-- <template #customTitle>{{ '操作提示' }}</template> -->
            <template #contentBody>
              <p style="padding: 12px 0 0 30px;"> {{ '确定删除该设备？' }}</p> 
            </template>
        </tips-modal>
    </div>
</template>
<script setup>
    import { reactive, ref, watch, onMounted } from 'vue';
    import TableList from '../../../components/tableList/TableList.vue';
    import SearchBar from '../../../components/searchBar/SearchBar.vue';
    import TipsModal from '../../../components/tipsDialog/TipsModal.vue';
    import Upload from '../../../components/upload/Upload.vue';
    import { ENCRYPY_TABLE_LIST_CLOUMN } from './AllencryptList';
    const fileTypes = ref('JPG、PNG、PDF、doc、docx')
    const props = defineProps({
        activeKey: {
            type: Number,
            default: 1
        }
    })
    watch(() =>props.activeKey, () => {
        console.log(props.activeKey);
    }, {
        deep: true,
        immediate: true
    })
    // 搜索常量
    let searchInfo = reactive({});
    // 搜索事件
    const handleSearch = () => {
        console.log(searchInfo);
    };
    // 重置事件
    const resetSearch = () => {
        searchInfo = {};
    };
    // 表格变量
    // 表格表头
    const tableColumnEncrypt = ENCRYPY_TABLE_LIST_CLOUMN;
    // 表格数据
    const tableDataEncrypt = reactive([
        {
            code: 'DG2949503',
            codeNumber: '349238845993',
            account: 'MC294993',
            state: 1,
            lastTime: '2023-09-09 19:00:00',
            createTime: '2023-09-09 19:00:00',
        },
        {
            code: 'DG2949503',
            codeNumber: '349238845993',
            account: 'MC294993',
            state: 2,
            lastTime: '2023-09-09 19:00:00',
            createTime: '2023-09-09 19:00:00',
        },
    ]);
    // 表格页码常量
    const tablePageEncrypt = reactive({
        current: 1,
        size: 10,
        totalNum: 100,
    });
    // 切换页码事件
    const tableLogChangePage = (page) => {
        console.log(page);
    };
    // 停用、启用弹窗常量
    const formState = reactive({});
    const stateValue = ref(0);
    const openModal = ref(false);
    const tipTitle = ref('');
    const tipContent = ref('');
    const stateFormRef = ref(null);
    const handleState = (type) => {
        stateValue.value = type;
        openModal.value = true;
        tipTitle.value = type ? '启用提示' : '停用提示';
        tipContent.value = type ? '确定启用该客户的账号么？' : '确定停用该设备么？'
    };
    const handleModal = (value) => {
        if (value) {
            stateFormRef.value.validate().then(() => {
                openModal.value = false;
            });
        } else {
            stateFormRef.value.resetFields();
            openModal.value = false;
        }
    }
    // 删除弹窗
    const openTipsHandleModal = ref(false)
    const del = (row) => {
        console.log('删除', row);
        openTipsHandleModal.value = true;
    }
    const tipsHandleModal = (value) => {
        if (value) {
            openTipsHandleModal.value = false;
        } else {
            openTipsHandleModal.value = false;
        }
    }
</script>
<style scoped lang="scss">
    $primary-color: #036b64;
    .allencrypt-list-component {
        :deep(.ant-table-wrapper .ant-table:not(.ant-table-bordered) .ant-table-tbody > tr > td) {
            font-size: 12px;
        }
        .handle-span {
            cursor: pointer;
            color: $primary-color;
            margin-right: 8px;
        }
        .modal-desc{
            background: #FEF1DF;
            display: flex;
            align-items: flex-start;
            color: #21263F;
            padding: 8px 12px;
            margin-bottom: 20px;
            iconpark-icon{
                margin: 2px 6px 0 0;
                color: #fe830f;
            }
        }
        .tip{
            font-size: 12px;
            color: #7C8294;
        }
    }
</style>
