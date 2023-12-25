<template>
    <div class="wind-tower-list">
        <wind-tower-list-search-bar ref="windTowerListRef" @handleSearch="handleSearch" @resetSearch="resetSearch"
            @getModeType="getModeType" />
        <table-list class="user-table" :loading="loading" :tableData="data" :tableColumn="WIND_TOWER_TABLE_LIST_CLOUMN"
            :page="page" @getRowData="getRowData" @changePage="changePage">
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
                    <div :key="activeKey" class="status-tag pending-icon" v-if="record.value5 == 1">已核对</div>
                    <div :key="activeKey" class="status-tag finish-icon" v-if="record.value5 == 2">解析失败</div>
                    <div :key="activeKey" class="status-tag bind-icon" v-if="record.value5 == 4">系统解析</div>
                </template>
                <template v-if="activeKey == 2">
                    <div :key="activeKey" class="status-tag pending-icon" v-if="record.value5 == 1">已开放</div>
                    <div :key="activeKey" class="status-tag finish-icon" v-if="record.value5 == 2">已禁用</div>
                </template>
            </template>
            <template #value6="record">
                <span v-if="record.value6">{{ record.value6 }}</span>
                <span v-else> -</span>
            </template>
            <template #value7="record">
                <span v-if="record.value7">{{ record.value7 }}</span>
                <span v-else> -</span>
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
            <template #value14="record">
                <iconpark-icon :name="record.value14 == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #value15="record">
                <iconpark-icon :name="record.value15 == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #value16="record">
                <iconpark-icon :name="record.value16 == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #value17="record">
                <iconpark-icon :name="record.value17 == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #operation="record">
                <div class="operation-btn-column">
                    <template v-if="activeKey == 1">
                        <div class="cloumn-btn">
                            <span class="operation-btn-item" @click.stop="editFile(record)">核对</span>
                            <span class="operation-btn-item" @click.stop="getCommon(record)">转换公共</span>
                        </div>
                        <div class="cloumn-btn">
                            <span class="operation-btn-item" @click.stop="deleteFile(record)">删除</span>
                            <span class="operation-btn-item" @click.stop="recalculate(record, 'user')">重新计算</span>
                        </div>
                    </template>
                    <template v-if="activeKey == 2">
                        <div class="cloumn-btn">
                            <span class="operation-btn-item" @click.stop="editFile(record)">编辑</span>
                            <span class="operation-btn-item" @click.stop="recalculate(record, 'public')">重新计算</span>
                        </div>
                        <div class="cloumn-btn">
                            <span class="operation-btn-item" @click.stop="deleteFile(record)">删除</span>
                            <span class="operation-btn-item" v-if="record.value5 == 1"
                                @click.stop="disableFile(record)">禁用</span>
                            <span class="operation-btn-item" v-if="record.value5 == 2"
                                @click.stop="openFile(record)">置为开放</span>
                        </div>
                    </template>
                </div>
            </template>
        </table-list>
        <!-- 删除 -->
        <tips-modal :width="'490px'" title="删除提示" :tipType="'danger'" class="tip-content-modal" :okText="'确定删除'"
            :openTipsModal.sync="openTipsPowerModal" @handleChangeFileModal="handleChangeClose">
            <template #contentBody>
                <span class="modalTip">确定删除该数据么？</span>
            </template>
        </tips-modal>
        <!-- 禁用、开放、转换公共 -->
        <tips-modal :width="'490px'" :tipType="tipModalType == 'common' ? 'success' : 'danger'" class="tip-content-modal"
            :okText="tipModalType == 'open' ? '确定开放' : tipModalType == 'common' ? '确定' : '确定禁用'"
            :openTipsModal.sync="openTipsOpenModal" @handleChangeFileModal="handleChangeOpenModal">
            <template #customTitle>{{ tipTitle }}</template>
            <template #contentBody>
                <div class="tuning-tip">
                    <iconpark-icon name="jinggao" size="18" class="success"></iconpark-icon>
                    <span class="tuning-tip-title">{{ contentTip }}</span>
                </div>
                <a-form :colon="false" class="sort-form" ref="openFormRef" :model="openFormData" :labelCol="labelCol"
                    labelAlign="left">
                    <a-form-item v-if="tipModalType !== 'common'" label="原因" name="reason"
                        :rules="[{ required: true, message: '请输入原因' }]">
                        <a-textarea style="width: 358px" :auto-size="{ minRows: 2, maxRows: 5 }"
                            v-model:value="openFormData.reason" placeholder="请输入原因" />
                    </a-form-item>
                    <template v-if="tipModalType == 'common'">
                        <a-form-item label="当前塔号:">
                            {{ openFormData.currentTowerNo }}
                        </a-form-item>
                        <a-form-item label="塔号" name="towerNo" :rules="[{ required: true, message: '请输入更高为公共的测风塔号' }]">
                            <a-input style="width: 358px" v-model:value="openFormData.towerNo"
                                placeholder="请输入更高为公共的测风塔号" />
                        </a-form-item>
                    </template>
                </a-form>
                <span class="memo-tip">说明：原数据不会做变更调整</span>
            </template>
        </tips-modal>
        <!-- 核对数据 -->
        <tips-modal :width="'490px'" :tipType="'success'" class="tip-content-modal" :okText="'确定'"
            :openTipsModal.sync="checkTipsOpenModal" @handleChangeFileModal="handleChangeCheckModal">
            <template #customTitle>{{ tipTitle }}</template>
            <template #contentBody>
                <a-form :colon="false" class="sort-form" ref="checkFormRef" :rules="rules" :model="checkFormData"
                    :labelCol="checkLabelCol" labelAlign="left">
                    <a-form-item label="测风塔编号" name="towerNum">
                        <a-input style="width: 358px" disabled v-model:value="checkFormData.towerNum"
                            placeholder="请输入测风塔编号" />
                    </a-form-item>
                    <a-form-item label="测风塔号" name="towerNo">
                        <a-input style="width: 358px" v-model:value="checkFormData.towerNo" placeholder="请输入测风塔编号" />
                    </a-form-item>
                    <a-row>
                        <a-col :span="15">
                            <a-form-item label="经纬度" name="latitude">
                                <a-input-number style="width: 165px;margin-right: 14px;" max="135.05" min="73.33"
                                    :controls="false" v-model:value="checkFormData.latitude" placeholder="请输入经度" />
                            </a-form-item></a-col>
                        <a-col :span="9">
                            <a-form-item label="" name="longitude">
                                <a-input-number style="width: 176px" max="53.33" min="3.51" :controls="false"
                                    v-model:value="checkFormData.longitude" placeholder="请输入纬度" />
                            </a-form-item></a-col>
                    </a-row>
                    <a-form-item label="海拔" name="altitude">
                        <a-input-number style="width: 358px" :controls="false" v-model:value="checkFormData.altitude"
                            placeholder="请输入海拔" addon-after="m" />
                    </a-form-item>
                    <a-form-item label="原始文件" name="originalFile">
                        <Upload :defaultFiles="checkFormData.originalFile" :fileTypes="'txt'" :fileSize="500" :maxCount="1"
                            fileTypeMessage="请选择正确的文件类型" fileSizeMessage="请选择大小限制的"
                            @upFileList="(val) => getUploadFile(val, 'originalFile')">
                            <template #tip>
                                <div class="tip">目前支持 txt格式，<br />
                                    最多上传一个文件，单文件最大100M。</div>
                            </template>
                        </Upload>
                    </a-form-item>
                    <a-form-item label="插补后文件" name="interpolatedFile">
                        <Upload :defaultFiles="checkFormData.interpolatedFile" :fileTypes="'txt'" :fileSize="500"
                            :maxCount="1" fileTypeMessage="请选择正确的文件类型" fileSizeMessage="请选择大小限制的"
                            @upFileList="(val) => getUploadFile(val, 'interpolatedFile')">
                            <template #tip>
                                <div class="tip">目前支持 txt格式，<br />
                                    最多上传一个文件，单文件最大100M。</div>
                            </template>
                        </Upload>
                    </a-form-item>
                </a-form>
            </template>
        </tips-modal>
        <!-- 重新计算 -->
        <tips-modal :width="'490px'" :tipType="'success'" class="tip-content-modal" :okText="'确定'"
            :openTipsModal.sync="recalculateTipsOpenModal" @handleChangeFileModal="handleChangeRecalculateModal">
            <template #customTitle>{{ tipTitle }}</template>
            <template #contentBody>
                <a-form :colon="false" class="sort-form" ref="recalculateFormRef" :rules="rules"
                    :model="recalculateFormData" :labelCol="checkLabelCol" labelAlign="left">
                    <a-form-item label="关联项目" name="project">
                        <a-select style="width: 358px" class="select-address" v-model:value="recalculateFormData.project"
                            placeholder="请选择关联项目">
                            <a-select-option :value="0">全部状态</a-select-option>
                            <a-select-option :value="1">已配置</a-select-option>
                            <a-select-option :value="2">未配置</a-select-option>
                        </a-select>
                    </a-form-item>
                    <a-form-item name="windTowerData">
                        <template #label>
                            <span class="special-label">关联测风塔<br />数据</span>
                        </template>
                        <a-select v-model:value="recalculateFormData.windTowerData" mode="multiple" label-in-value
                            placeholder="选择关联测风塔数据" style="width: 358px" :filter-option="false"
                            :not-found-content="state.fetching ? undefined : null" :options="state.data"
                            @search="fetchUser">
                            <template v-if="state.fetching" #notFoundContent>
                                <a-spin size="small" />
                            </template>
                        </a-select>
                    </a-form-item>
                    <a-form-item name="mesoscaleData">
                        <template #label>
                            <span class="special-label">关联中尺度<br />数据</span>
                        </template>
                        <a-input style="width: 358px" v-model:value="recalculateFormData.mesoscaleData"
                            placeholder="请输入关联中尺度数据" />
                    </a-form-item>
                </a-form>
            </template>
        </tips-modal>
        <!-- 新增数据 -->
        <add-wind-towe-data v-model:openModal="openAddModal" @uploadList="getTableData"></add-wind-towe-data>

        <!-- <a-row>
            <a-col :span="8">
                <div class="line-chart">
                    <p class="line-chart-img"></p>
                </div>
            </a-col>
            <a-col :span="8">
                <div class="line-chart"></div>
            </a-col>
            <a-col :span="8">
                <div class="line-chart"></div>
            </a-col>
        </a-row> -->
    </div>
</template>

<script setup>
import { debounce } from 'lodash-es';
import { ref, reactive, watch, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import WindTowerListSearchBar from './WindTowerListSearchBar.vue';
import TableList from '../../../../components/tableList/TableList.vue';
import { WIND_TOWER_TABLE_LIST_CLOUMN } from '../windTower';
import TipsModal from '../../../../components/tipsDialog/TipsModal.vue';
import Upload from '../../../../components/upload/Upload.vue';
import AddWindToweData from './AddWindToweData.vue';
const props = defineProps({
    activeKey: {
        type: Number,
        default: 1,
    },
});
// 新增数据
const openAddModal = ref(false);
const addData = () => {
    openAddModal.value = true;
}
const router = useRouter();

const windTowerListRef = ref(null);
const modeType = ref('a');
const loading = ref(false);

const data = [
    {
        value1: 'FDL0767899',
        value2: '贵州省/毕节市/织金县',
        value3: ['FD00767899'],
        value4: '#0047',
        value5: 1,
        value6: '109.7241,38.3506',
        value7: '1000',
        value8: '2022-01-09～2023-10-11',
        value9: '7/90m',
        value10: '7265210',
        value11: '2',
        value12: '1',
        value13: '1',
        value14: '2',
        value15: '1',
        value16: '1',
        value17: '1',
        value18: '2',
        value19: '2023-11-18 09:00',
    },
    {
        value1: 'FDL0767899',
        value2: '贵州省/毕节市/织金县',
        value3: ['FD00767899'],
        value4: '#0047',
        value5: '2',
        value6: '109.7241,38.3506',
        value7: '1000',
        value8: '2022-01-09～2023-10-11',
        value9: '7/90m',
        value10: '7265210',
        value11: '1',
        value12: '1',
        value13: '1',
        value14: '2',
        value15: '2',
        value16: '2',
        value17: '2',
        value18: '2',
        value19: '2023-11-18 09:00',
    },
    {
        value1: 'FDL0767899',
        value2: '贵州省/毕节市/织金县',
        value3: ['FD00767899'],
        value4: '#0047',
        value5: 2,
        value6: '109.7241,38.3506',
        value7: '1000',
        value8: '2022-01-09～2023-10-11',
        value9: '7/90m',
        value10: '7265210',
        value11: '1',
        value12: '1',
        value13: '1',
        value14: '2',
        value15: '1',
        value16: '1',
        value17: '1',
        value18: '2',
        value19: '2023-11-18 09:00',
    },
];
const page = ref({
    current: 1,
    size: 10,
    totalNum: 10000,
});
watch(
    () => props.activeKey,
    (val, oldVal) => {
        if (val) {
            getTableData(windTowerListRef.value.searchKey);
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
    getTableData(windTowerListRef.value.searchKey);
};
// 公共还是用户
const getModeType = (val) => {
    modeType.value = val;
    console.log('获取模式类型', val);
};
// 核对、编辑
const editFile = (val) => {
    tipTitle.value = '核对数据';
    checkTipsOpenModal.value = true;
};
const checkTipsOpenModal = ref(false);
const checkFormRef = ref(null);
const checkFormData = ref({
    towerNum: '1111',
    towerNo: '',
    latitude: '',
    longitude: '',
    altitude: '',
    originalFile: [],
    interpolatedFile: []
});
const checkLabelCol = {
    style: {
        width: '90px',
        marginRight: '6px',
    },
};
const rules = {
    towerNum: [{ required: true, message: '请输入测风塔编号', trigger: 'blur' }],
    towerNo: [{ required: true, message: '请输入测风塔号', trigger: 'blur' }],
    latitude: [{ required: true, message: '请输入经度', trigger: 'blur' }],
    longitude: [{ required: true, message: '请输入纬度', trigger: 'blur' }],
    altitude: [{ required: true, message: '请输入海拔', trigger: 'blur' }],
    originalFile: [{ required: true, message: '请上传原始文件', trigger: 'blur' }],
    interpolatedFile: [{ required: false, message: '请上传插补后文件', trigger: 'blur' }],
    project: [{ required: true, message: '请选择关联项目', trigger: 'blur' }],
    windTowerData: [{ required: true, message: '请输入关联测风塔数据', trigger: 'blur' }],
    mesoscaleData: [{ required: true, message: '请输入关联中尺度数据', trigger: 'blur' }],
};
// 获取原始文件
const getUploadFile = (val, type) => {
    console.log(type, 'val', val);
    type === 'originalFile' ? checkFormData.value.originalFile = val
        : checkFormData.value.interpolatedFile = val;
    checkFormRef.value.validateFields([type])
}
// 校验数据的格式
const handleChangeCheckModal = (val) => {
    if (val) {
        checkFormRef.value
            .validateFields()
            .then(() => {
                submitCheckFile();
            })
            .catch((error) => {
                console.log('错误', error);
            });
    } else {
        checkFormRef.value.resetFields();
        checkTipsOpenModal.value = !checkTipsOpenModal.value;
    }
    console.log('核对、编辑', val);
};
const submitCheckFile = (type) => {
    console.log('提交', type);
    checkTipsOpenModal.value = !checkTipsOpenModal.value;
};
// 转化公共
const getCommon = (val) => {
    tipModalType.value = 'common';
    tipTitle.value = '转化公共';
    contentTip.value = '确定将该测风塔数据复制一份到公共数据中么';
    openTipsOpenModal.value = !openTipsOpenModal.value;
    console.log('转化公共', val);
};

// 重新计算
const recalculate = (val, type) => {
    tipTitle.value = '重新计算';
    recalculateTipsOpenModal.value = !recalculateTipsOpenModal.value;
    console.log(type, '重新计算', val);
};
const recalculateTipsOpenModal = ref(false);
const recalculateFormRef = ref(null);
const recalculateFormData = ref({
    project:null,
    windTowerData: [],
    mesoscaleData: ''
})
// 下拉框实时搜索
const state = reactive({
    data: [],
    value: [],
    fetching: false,
});
let lastFetchId = 0;
watch(() => recalculateFormData.value, () => {
    state.data = [];
    state.fetching = false;
});
const fetchUser = debounce(value => {
    console.log('fetching user', value);
    lastFetchId += 1;
    const fetchId = lastFetchId;
    state.data = [];
    state.fetching = true;
    fetch('https://randomuser.me/api/?results=5')
        .then(response => response.json())
        .then(body => {
            if (fetchId !== lastFetchId) {
                // for fetch callback order
                return;
            }
            const data = body.results.map(user => ({
                label: `${user.name.first} ${user.name.last}`,
                value: user.login.username,
            }));
            state.data = data;
            state.fetching = false;
        });
}, 300);
const handleChangeRecalculateModal = (val) => {
    if (val) {
        recalculateFormRef.value
            .validateFields()
            .then(() => {
                submitRecalculateFile();
            })
            .catch((error) => {
                console.log('错误', error);
            });
    } else {
        recalculateFormRef.value.resetFields();
        recalculateTipsOpenModal.value = false;
    }
    console.log('核对、编辑', val);
}
const submitRecalculateFile = () => {
    console.log('提交', recalculateFormData.value);
    recalculateTipsOpenModal.value = !recalculateTipsOpenModal.value;
}
// 删除
const openTipsPowerModal = ref(false);
const tipTitle = ref('');
const deleteFile = (val) => {
    console.log('删除', val);
    openTipsPowerModal.value = !openTipsPowerModal.value;
    tipTitle.value = '删除提示';
};
// 关闭弹窗
const handleChangeClose = (val) => {
    confirmDelete();
    openTipsPowerModal.value = !openTipsPowerModal.value;
};
// 确认删除
const confirmDelete = () => {
    console.log('确认删除');
};
// 开放、禁用
const tipModalType = ref('');
const contentTip = ref('');
const openTipsOpenModal = ref(false);
const openFormRef = ref(null);
const openFormData = ref({
    currentTowerNo: '0047#',
    towerNo: '',
    reason: '',
});
const labelCol = {
    style: {
        width: '70px',
        marginRight: '6px',
    },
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
    if (val) {
        openFormRef.value
            .validateFields()
            .then(() => {
                submitOpenFile(tipModalType.value);
                console.log('检验成功', openFormData.value);
            })
            .catch((error) => {
                console.log('错误', error);
            });
    } else {
        openFormRef.value.resetFields();
        openTipsOpenModal.value = !openTipsOpenModal.value;
    }
};
// 提交状态修改
const submitOpenFile = (type) => {
    openTipsOpenModal.value = !openTipsOpenModal.value;
    console.log('submitOpenFile', type);
};
defineExpose({
    addData
})
</script>
<style scoped lang="scss">
@import '@/assets/css/tabs.scss';
.line-chart{
    width: 100%;
    border: 1px solid red;
    height: 360px;
    position: relative;
    .line-chart-img {
        width: 156px;
        height: 32px;
        background: #F2F7F7;
        border-radius: 10% 10% 50% 50%;
        position: absolute;
        left: 50%;
        top:10px
    }
}

.tip {
    font-size: 12px;
    font-family: PingFangSC, PingFang SC;
    color: #7C8294;
    line-height: 20px;
}

.special-label {
    font-size: 14px;
    line-height: 16px;
    color: #5C6170;
}

.wind-tower-list {
    :deep(.ant-form-item .ant-form-item-label >label) {
        color: #5C6170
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
        margin: 0 9px 0 12px;
    }

    .tuning-tip-title {
        font-size: 14px;
        color: #21263F;
        line-height: 22px;
    }

    .memo-tip {
        font-size: 12px;
        font-family: PingFangSC, PingFang SC;
        font-weight: 400;
        color: #7C8294;
        line-height: 12px;
    }
}
</style>
