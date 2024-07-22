<template>
    <div class="allencrypt-list-component">
        <SearchBar @handleSearch="handleSearch" @resetSearch="resetSearch">
            <a-input style="width: 220px" placeholder="设备编码" v-model:value="searchInfo.deviceCode">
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
            <template #type="{record}">
                <template v-if="record['status'] == 2">
                    <a-tag color="red">已停用</a-tag> 
                </template>
                <template v-else>
                    <template v-if="record['type'] == 1 || record['type'] == 2">
                        <a-tag color="blue">已绑定</a-tag> 
                    </template>
                    <template v-if="record['type'] == 0">
                        <a-tag color="green">未绑定</a-tag>
                    </template>
                </template>
            </template>
            <template #createTime="{record}">
                {{ dayjs(record.createTime).format('YYYY-MM-DD HH:mm:ss') }}
            </template>
            <template #lastLoginTime="{record}">
                <template v-if="record.lastLoginTime == null">--</template>
                <template v-else>
                    {{ dayjs(record.lastLoginTime).format('YYYY-MM-DD HH:mm:ss') }}
                </template>
            </template>
            <template #operation="{record}">
                <span class="handle-span" @click="del(record)"  v-if="record['status'] == 0 || record['status'] == 2">删除</span>
                <span class="handle-span" @click="handleState(1, record)" v-if="record['status'] == 0 || record['status'] == 2">启用</span>
                <span class="handle-span"  @click="handleState(0, record)" v-else>置为停用</span>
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
    import {getDeviceList,updateDeviceStatus,delBindDevice} from '@/api/modules/user';
    import dayjs from 'dayjs';
    import {delWriteKeyValue} from '../deviceAuthentication';
import { message } from 'ant-design-vue';
    const fileTypes = ref('JPG、PNG、PDF、doc、docx')
    const props = defineProps({
        activeKey: {
            type: Number,
            default: 1
        }
    })
    const selectCurrentData = ref(null);
    // 搜索常量
    const searchInfo = ref({
        deviceCode: ''
    });
    
    
    // 表格变量
    // 表格表头
    const tableColumnEncrypt = ENCRYPY_TABLE_LIST_CLOUMN;
    // 表格数据
    const tableDataEncrypt = ref([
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
    const tablePageEncrypt = ref({
        current: 1,
        size: 10,
        total: 100,
    });
    
    const currentSelectData = ref(null);
    // 停用、启用弹窗常量
    const formState = reactive({});
    const stateValue = ref(0);
    const openModal = ref(false);
    const tipTitle = ref('');
    const tipContent = ref('');
    const stateFormRef = ref(null);
    const handleState = (type, record) => {
        console.log(record);
        selectCurrentData.value = record;
        stateValue.value = type;
        openModal.value = true;
        tipTitle.value = type ? '启用提示' : '停用提示';
        tipContent.value = type ? '确定启用该客户的账号么？' : '确定停用该设备么？'
    };
    const handleModal = (value) => {
        if (value) {
            stateFormRef.value.validate().then(() => {
                updateDeviceStatusEvent();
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
        currentSelectData.value = row;
        openTipsHandleModal.value = true;
    }
    // 删除确认操作逻辑
    const tipsHandleModal = (value) => {
        const {keyId, pubKey, companyId, reason, status, type, ukeyId} = currentSelectData.value;
        if (value) {
            openTipsHandleModal.value = false;
            delWriteKeyValue({
                Key: 'onlyId'
            }).then(req => {
                if (req.status == 200 && req.data.code == 0) {
                    delBindDevice({
                        keyId
                    }).then(res => {
                        console.log(res);
                        if (res.code == 200) {
                            message.success('操作成功！');
                            getDeviceListData();
                        }
                    })
                } else {
                    message.error('删除失败，请检查加密狗运行环境是否安装，或稍后再试！');
                }
            })
            
        } else {
            openTipsHandleModal.value = false;
        }
    }
    // 获取设备列表数据
    const getDeviceListData = () => {
        const params = {
            pageNo: tablePageEncrypt.value.current,
            pageSize: tablePageEncrypt.value.size,
            keyCode: searchInfo.value.deviceCode || searchInfo.value.deviceCode == 0 ? searchInfo.value.deviceCode : ''
        }
        if (props.activeKey == 2) {
            // 未绑定
            params.types = "[0]";
        } else if (props.activeKey == 3) {
            // 已绑定
            params.types = "[1, 2]";
        } else if (props.activeKey == 4) {
            // 已停用
            params.status = 2;
        }
        getDeviceList(params).then(res => {
            console.log(res);
            if (res.code == 200) {
                tablePageEncrypt.value.total = res.data.total;
                tableDataEncrypt.value = res.data.list || [];
            }
        })
    }
    // 搜索事件
    const handleSearch = () => {
        console.log(searchInfo.value);
        tablePageEncrypt.value.current = 1;
        getDeviceListData();
    };
    // 切换页码事件
    const tableLogChangePage = (page) => {
        console.log(page);
        tablePageEncrypt.value.current = page.page;
        tablePageEncrypt.value.size = page.pageSize;
        getDeviceListData();
    };
    // 重置事件
    const resetSearch = () => {
        searchInfo.value.deviceCode = '';
        tablePageEncrypt.value.current = 1;
        getDeviceListData();
    };
    // 更新绑定设备状态
    const updateDeviceStatusEvent = () => {
        console.log(selectCurrentData.value);
        updateDeviceStatus({
            reason: formState.reason,
            status: stateValue.value == 1 ? 1 : 2,
            keyId: selectCurrentData.value.keyId,
            ukeyId: selectCurrentData.value.ukeyId,
        }).then(res => {
            console.log(res);
            if (res.code == 200) {
                stateFormRef.value.resetFields();
                openModal.value = false;
                getDeviceListData();
            }
        })
    }
    watch(() =>props.activeKey, () => {
        console.log(props.activeKey);
        // 切换状态请求加密设备列表数据
        getDeviceListData();
    }, {
        deep: true,
        immediate: true
    })
    defineExpose({
        getDeviceListData
    })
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
