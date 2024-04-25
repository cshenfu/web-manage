<template>
    <div class="geology-list">
        <table-list
            class="geology-table"
            :loading="loading"
            :tableData="dataSource"
            :tableColumn="thArr"
            :page="page"
            @getRowData="getRowData"
            @changePage="changePage"
        >
            <template #provinceName="{ record }">
                {{ record.provinceName }}
                <span v-if="record.cityName">/ {{ record.cityName }}</span>
                <span v-if="record.districtName"> / {{ record.districtName }}</span>
            </template>

            <template #progressNumber="{ record }">
                <div style="cursor: pointer;color: #036B64;font-weight: bold;" @click.stop="correlationProgress(record)">
                    <p> FD738393943 </p>
                    <span> ...共几个 </span>
                    {{ record.progressNumber }}
                </div>
            </template>
            <template #status="{ record }">
                <template v-if="props.activeKey == 2">
                    <a-tag v-if="record.status == 3" color="error">解析错误</a-tag>
                    <a-tag v-if="record.status == 2" color="success">已核对</a-tag>
                    <a-tag v-if="record.status == 1" color="default">系统解析</a-tag>
                </template>
                <template v-else>
                    <a-tag v-if="record.isDisable" color="error">已禁用</a-tag>
                    <a-tag v-else color="success">已开放</a-tag>
                </template>
            </template>
            <template #isHaveLocationFile="{ record }">
                <iconpark-icon
                    :name="Boolean(record.isHaveLocationFile) ? 'you' : 'wu'"
                ></iconpark-icon>
            </template>
            <template #isHaveTopographicFile="{ record }">
                <iconpark-icon
                    :name="Boolean(record.isHaveTopographicFile) ? 'you' : 'wu'"
                ></iconpark-icon>
            </template>
            <template #isHaveRoughnessFile="{ record }">
                <iconpark-icon
                    :name="Boolean(record.isHaveRoughnessFile) ? 'you' : 'wu'"
                ></iconpark-icon>
            </template>
            <template #isHaveGeologyRockSoils="{ record }">
                <iconpark-icon
                    :name="Boolean(record.isHaveGeologyRockSoils) ? 'you' : 'wu'"
                ></iconpark-icon>
            </template>
            <template #isHaveRegionalGeologyConditionEvaluation="{ record }">
                <iconpark-icon
                    :name="Boolean(record.isHaveRegionalGeologyConditionEvaluation) ? 'you' : 'wu'"
                ></iconpark-icon>
            </template>
            <template #isHaveRegionalGeologyInfo="{ record }">
                <iconpark-icon
                    :name="Boolean(record.isHaveRegionalGeologyInfo) ? 'you' : 'wu'"
                ></iconpark-icon>
            </template>
            <template #isHaveSeismicInfo="{ record }">
                <iconpark-icon
                    :name="Boolean(record.isHaveSeismicInfo) ? 'you' : 'wu'"
                ></iconpark-icon>
            </template>
            <template #isHaveRegionalHydrologyInfo="{ record }">
                <iconpark-icon
                    :name="Boolean(record.isHaveRegionalHydrologyInfo) ? 'you' : 'wu'"
                ></iconpark-icon>
            </template>
            <template #isHaveConclusionEvaluation="{ record }">
                <iconpark-icon
                    :name="Boolean(record.isHaveConclusionEvaluation) ? 'you' : 'wu'"
                ></iconpark-icon>
            </template>
            <template #isHaveExplorationFile="{ record }">
                <iconpark-icon
                    :name="Boolean(record.isHaveExplorationFile) ? 'you' : 'wu'"
                ></iconpark-icon>
            </template>
            <template #updateTime="{ record }">
                {{ dayjs(record.updateTime).format('YYYY-MM-DD HH:mm:ss') }}
            </template>
            <template #operation="{ record }">
                <div class="operation-btn">
                    <span class="operation-btn-item" @click.stop="edit(record)">{{
                        record.status == 1 ? '核对' : props.activeKey == 1 ? '编辑' : ''
                    }}</span>
                    <span
                        class="operation-btn-item"
                        v-if="props.activeKey == 1"
                        :class="record.isDisable ? '' : 'operation-btn-item-error'"
                        @click.stop="updateStatus(record, false, record.isDisable ? 0 : 1)"
                    >
                        {{ record.isDisable ? '置为开放' : '禁用' }}
                    </span>
                    <span class="operation-btn-item" @click.stop="updateStatus(record, true)"
                        >删除</span
                    >
                    <span class="operation-btn-item" @click.stop="fileManage(1, record)"
                        >地形图管理</span
                    >
                    <span class="operation-btn-item" @click.stop="fileManage(2, record)"
                        >粗糙度管理</span
                    >
                </div>
            </template>
        </table-list>
        <!-- 地形图、粗糙度管理 -->
        <tips-modal
            :width="'490px'"
            :tipType="'success'"
            class="tip-content-modal"
            :okText="'保存'"
            :openTipsModal.sync="openTipsGeologyModal"
            @handleChangeFileModal="handleChangeSortModal"
        >
            <template #customTitle>{{ tipTitle }}</template>
            <template #contentBody>
                <p>目前支持 tif、shp 格式，最多上传1个文件，文件最大500M</p>
                <a-upload
                    name="file"
                    :maxCount="1"
                    :showUploadList="false"
                    v-model:file-list="fileList"
                    :customRequest="customRequest"
                    :before-upload="beforeUpload"
                    @change="handleChange"
                    list-type="picture-card"
                    :accept="'.tif,.shp'"
                >
                    <div>
                        <iconpark-icon :size="30" name="shangchuanshuju"></iconpark-icon>
                        <div style="margin-top: 8px">上传数据</div>
                    </div>
                </a-upload>
                <ul v-if="fileList.length">
                    <li v-for="(file, fileIndex) in fileList" :key="fileIndex" class="file-list">
                        <iconpark-icon name="qitawenjian"></iconpark-icon>
                        <span>{{ file['name'] || file['fileName'] }}</span>
                        <iconpark-icon
                            @click="delFile(fileIndex)"
                            class="file-del-icon"
                            name="shanchu"
                        ></iconpark-icon>
                    </li>
                    <a-progress
                        v-if="processSelf !== 100"
                        :stroke-color="{
                            '0%': '#108ee9',
                            '100%': '#87d068',
                        }"
                        status="active"
                        :percent="formatProcess(processSelf)"
                    />
                </ul>
            </template>
        </tips-modal>
        <tips-modal
            :width="'490px'"
            class="tip-content-modal"
            :okText="'确定'"
            :openTipsModal.sync="openTipsUpdateStatus"
            @handleChangeFileModal="handleChangeDelete"
        >
            <template #customTitle>
                <div class="openTitle">
                    <iconpark-icon name="jinggao" size="18" class="success"></iconpark-icon>
                    提示
                </div>
            </template>
            <template #contentBody>
                <div class="openTitle">
                    {{ openTipsTitle }}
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
    import { ref, reactive, toRefs, onMounted, watch, defineExpose } from 'vue';
    import TableList from '../../../components/tableList/TableList.vue';
    import TipsModal from '../../../components/tipsDialog/TipsModal.vue';
    import { GEOLOGY_TABLE_LIST_CLOUMN } from './components/tableList.js';
    import { message, Upload } from 'ant-design-vue';
    import { useRouter } from 'vue-router';
    import { useObsUpload } from '../../../components/obsClient/obsUpload';
    import {
        submitFileGeology,
        getGeologyDetail,
        deleteGeology,
        updateGeologyStatus,
    } from '@/api/modules/geology.js';
    import dayjs from 'dayjs';
    const thArr = ref(GEOLOGY_TABLE_LIST_CLOUMN);
    const props = defineProps({
        activeKey: {
            type: Number,
            default: 1,
        },
        dataSource: {
            type: Array,
            default: () => {
                return [];
            },
        },
        totalNum: {
            type: Number,
            default: 0,
        },
    });
    const openFormRef = ref(null);
    const openFormData = ref({
        reason: '',
    });
    const emits = defineEmits(['reGetListData']);
    let obsUpload = useObsUpload();
    const labelCol = {
        style: {
            width: '70px',
            marginRight: '6px',
        },
    };
    const loading = ref(false);
    const router = useRouter();
    const projectListRef = ref();
    const fileList = ref([]);
    const page = ref({
        current: 1,
        size: 10,
        total: 0,
    });
    const processSelf = ref(0);
    watch(
        [() => props.activeKey, () => props.totalNum],
        ([val, oldVal], [totalVal, oldTotalVal]) => {
            if (val) {
                console.log(props.activeKey);
            }
            page.value.total = props.totalNum;
        },
        {
            deep: true,
            immediate: true,
        },
    );

    // 表格
    const getRowData = (row) => {
        // router.push({
        //     path: '/projectContro/detail',
        //     query: {
        //         id: row.value1,
        //     },
        // });
        detail(row);
    };
    // 获取页面分页
    const changePage = (val) => {
        page.value.current = val.page;
        page.value.size = val.pageSize;
        getTableData(geologyListRef.value.searchKey);
    };
    const openTipsGeologyModal = ref(false);
    const tipTitle = ref('');
    const currentData = ref(null);
    const obsResult = ref(null);
    // 地形图管理、粗糙度管理
    const fileId = ref(null);
    const fileManage = (typeValue, row) => {
        obsResult.value = null;
        console.log(row);
        getGeologyDetail(row.id).then((res) => {
            console.log(res);
            currentData.value = row;
            if (typeValue == 2) {
                // 粗糙度管理
                tipTitle.value = '粗糙度管理';
            } else {
                // 地形图管理
                tipTitle.value = '地形图管理';
            }
            if (res && res.code == 200) {
                res.data.geologyFileRespList &&
                    (fileList.value = res.data.geologyFileRespList.filter(
                        (ele) => ele.fileType == typeValue,
                    ));
                openTipsGeologyModal.value = !openTipsGeologyModal.value;
                if (fileList.value.length) {
                    processSelf.value = 100;
                    fileId.value = fileList.value[0]['id'];
                    console.log(fileId.value);
                }
            }
        });
    };
    // 上传前拦截
    const beforeUpload = (file, fileList) => {
        const type = file.name.substring(file.name.lastIndexOf('.') + 1).toLowerCase();
        console.log(file);
        if (type == 'tif' || type == 'shp') {
            if (file.size / 1024 / 1024 > 500000) {
                message.error('文件最大限制为500M');
                return false || Upload.LIST_IGNORE;
            } else {
                fileList.value = fileList;
                console.log(fileList.value);
                // uploadFileToObs(fileList.value[0]);
            }
        } else {
            message.error('请上传tif、shp格式文件');
            return false || Upload.LIST_IGNORE;
        }
    };
    // 自定义上传逻辑
    const customRequest = (file) => {
        console.log(file);
        console.log('自定义上传');
        uploadFileToObs(file.file);
    };
    // 删除文件
    const delFile = (index) => {
        fileList.value.splice(index, 1);
        obsUpload.abortUpload();
    };
    const handleChange = (info) => {
        if (info.file.status == 'uploading') {
            // fileList.value.push({
            //     name: info.file.name,
            //     file: info.file,
            // });
        }
    };
    // obs文件上传
    const uploadFileToObs = async (file) => {
        console.log(file);
        processSelf.value = obsUpload.processSize;
        fileList.value.forEach((item) => {
            if (item.name === file.name) {
                item.processSelf = processSelf.value;
            }
        });
        let uploadResult = await obsUpload.uploadFile(file);
        const result = {
            filePath: uploadResult.obsPath,
            fileName: file.name,
            suffix: file.name.split('.')[1],
        };
        obsResult.value = result;
        console.log(result, '---结果');
        // result后续传给后台
    };
    // 进度格式处理
    const formatProcess = (data) => {
        // console.log(data.value);
        if (data) {
            return data.value.toFixed(2);
        } else {
            return 0;
        }
    };

    // 获取上传的文件数据
    const handleChangeSortModal = async (val) => {
        if (val) {
            console.log(fileList.value);
            const formData = new FormData();
            formData.append('fileType', tipTitle.value == '粗糙度管理' ? 2 : 1);
            formData.append('fileName', obsResult.value.fileName);
            formData.append('filePath', obsResult.value.filePath || '');
            formData.append('suffix', obsResult.value.suffix || 'tif');
            formData.append('geologyId', currentData.value?.id);
            if (fileId.value) {
                formData.append('id', fileId.value);
            }
            try {
                const data = await submitFileGeology(formData);
                console.log(data);
                if (data.code == 200) {
                    message.success('上传成功');
                    emits('reGetListData');
                    fileList.value = [];
                    processSelf.value = 0;
                    openTipsGeologyModal.value = !openTipsGeologyModal.value;
                } else {
                    message.error(data.msg);
                }
            } catch (error) {
                message.error(error);
                openTipsGeologyModal.value = !openTipsGeologyModal.value;
            }
        } else {
            openTipsGeologyModal.value = !openTipsGeologyModal.value;
        }
    };
    // 操作部分
    const edit = (row) => {
        console.log(row);
        router.push({
            path: '/geology/edit',
            query: {
                type: 'edit',
                sourceType: props.activeKey,
                id: row.id,
            },
        });
    };
    const detail = (row) => {
        console.log(row);
        router.push({
            path: '/geology/detail',
            query: {
                id: row.id,
            },
        });
    };
    // 删除、禁用操作提示窗
    const openTipsUpdateStatus = ref(false);
    const openTipsTitle = ref('');
    const openTipsType = ref(0);
    const handleChangeDelete = (value) => {
        if (value) {
            if (openTipsType.value < 0) {
                // 删除操作
                deleteGeology({ geologyId: currentData.value.id })
                    .then((res) => {
                        if (res && res.code == 200) {
                            message.success('删除成功');
                            emits('reGetListData');
                            openTipsUpdateStatus.value = false;
                        } else {
                            message.error(res.msg);
                            openTipsUpdateStatus.value = false;
                        }
                    })
                    .catch((err) => {
                        message.error(res.msg);
                        openTipsUpdateStatus.value = false;
                    });
            } else {
                openFormRef.value
                    .validateFields()
                    .then(() => {
                        // 置为开放、禁用
                        updateGeologyStatus({
                            id: currentData.value.id,
                            isDisable: openTipsType.value,
                            reason: openFormData.value.reason,
                        })
                            .then((res) => {
                                if (res && res.code == 200) {
                                    message.success('操作成功');
                                    emits('reGetListData');
                                    openFormRef.value.resetFields();
                                    openTipsUpdateStatus.value = false;
                                }
                            })
                            .catch((err) => {
                                message.error(err);
                                openFormRef.value.resetFields();
                                openTipsUpdateStatus.value = false;
                            });
                    })
                    .catch((error) => {
                        console.log('错误', error);
                    });
            }
        } else {
            openTipsUpdateStatus.value = false;
        }
    };
    const updateStatus = (row, isDel, type) => {
        currentData.value = row;
        openTipsUpdateStatus.value = true;
        if (isDel) {
            openTipsTitle.value = '是否要删除该数据？';
            openTipsType.value = -1;
        } else {
            openTipsType.value = type;
            if (type) {
                openTipsTitle.value = '是否要禁用该数据？';
            } else {
                openTipsTitle.value = '是否要将该数据置为开放？';
            }
        }
    };
    // 关联项目
    const correlationProgress = (row) => {
        console.log(row);
        sessionStorage.setItem('linkProgressInfo', JSON.stringify(row));
        router.push({
            path: '/geology/linkage',
        });
    };

    onMounted(() => {
        //console.log('3.-组件挂载到页面之后执行-------onMounted')
    });
    const getPageInfo = () => {
        return page.value;
    };
    defineExpose({
        page,
        getPageInfo,
    });
</script>
<style scoped lang="scss">
    @import './css/tableList.scss';
    .openTitle {
        display: flex;
        align-items: center;
        margin-bottom: 16px;
        iconpark-icon {
            color: #ff8411;
            margin-right: 6px;
        }
    }
    .operation-btn-item-error {
        color: #ff3e3e;
        &:hover {
            color: #fa7e7e;
        }
    }
</style>
