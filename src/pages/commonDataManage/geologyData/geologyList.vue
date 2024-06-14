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
                <div
                    style="cursor: pointer; color: #036b64; font-weight: bold"
                    @click.stop="correlationProgress(record)"
                    v-if="record.progressNumber"
                >
                    <p> FD738393943 </p>
                    <span> ...共几个 </span>
                    {{ record.progressNumber }}
                </div>
            </template>
            <template #status="{ record }">
                <template v-if="props.activeKey == 2">
                    <a-tag v-if="record.status == 5" color="warning">已核对，待计算</a-tag>
                    <a-tag v-if="record.status == 4" color="warning">待核对</a-tag>
                    <a-tag v-if="record.status == 3" color="error">解析错误</a-tag>
                    <a-tag v-if="record.status == 2" color="success">已核对</a-tag>
                    <a-tag v-if="record.status == 1" color="default">待解析</a-tag>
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
                    <span
                        v-if="record.status !== 5"
                        class="operation-btn-item"
                        @click.stop="edit(record)"
                        >{{
                            record.status == 4
                                ? '核对'
                                : props.activeKey == 1 || record.status == 2
                                  ? '编辑'
                                  : ''
                        }}</span
                    >
                    <span
                        class="operation-btn-item"
                        v-if="props.activeKey == 1"
                        :class="record.isDisable ? '' : 'operation-btn-item-error'"
                        @click.stop="updateStatus(record, false, record.isDisable ? 0 : 1)"
                    >
                        {{ record.isDisable ? '置为开放' : '禁用' }}
                    </span>
                    <span
                        class="operation-btn-item"
                        v-if="props.activeKey == 2 && record.status == 5"
                        @click.stop="toCalculation(record)"
                        >发送计算</span
                    >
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
            <!-- 粗糙度部分 -->
            <template #contentBody v-if="tipTitle !== '地形图管理'">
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
                            @click="delFile(fileIndex, 0)"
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
            <!-- 地形图管理部分 -->
            <template #contentBody v-else>
                <p class="content-body-title"> 原始数据 </p>
                <p class="content-body-text">
                    <template v-if="fileGeo.length">
                        <span @click="goJump(fileGeo[0]['filePath'])">{{ fileGeo[0]['fileName'] }}</span>   
                    </template>
                    <template v-else>暂无</template>
                </p>
                <p class="content-body-title"> 高程数据 </p>
                <p class="content-body-desc"> 支持tif格式，最多上传1个文件，文件最大500M </p>
                <a-upload
                    name="file"
                    :maxCount="1"
                    :showUploadList="false"
                    v-model:file-list="fileList"
                    :customRequest="customRequest"
                    :before-upload="beforeUpload"
                    @change="handleChange"
                    list-type="picture-card"
                    :accept="'.tif'"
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
                            @click="delFile(fileIndex, 0)"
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
                <p class="content-body-title">避让区域</p>
                <p class="content-body-desc"> 支持shp、xlsx格式，可上传多个文件，文件最大500M </p>
                <a-upload
                    name="file"
                    :maxCount="1"
                    :showUploadList="false"
                    :customRequest="customRequest1"
                    :before-upload="beforeUpload1"
                    @change="handleChange"
                    list-type="picture-card"
                    :accept="'.shp'"
                >
                    <div>
                        <iconpark-icon :size="30" name="shangchuanshuju"></iconpark-icon>
                        <div style="margin-top: 8px">上传shp数据</div>
                    </div>
                </a-upload>
                <ul v-if="fileList1.length">
                    <li v-for="(file, fileIndex) in fileList1" :key="fileIndex" class="file-list">
                        <iconpark-icon name="qitawenjian"></iconpark-icon>
                        <span>{{ file['name'] || file['fileName'] }}</span>
                        <iconpark-icon
                            @click="delFile(fileIndex, 1)"
                            class="file-del-icon"
                            name="shanchu"
                        ></iconpark-icon>
                    </li>
                    <a-progress
                        v-if="processSelf1 !== 100"
                        :stroke-color="{
                            '0%': '#108ee9',
                            '100%': '#87d068',
                        }"
                        status="active"
                        :percent="formatProcess(processSelf1)"
                    />
                </ul>
                <a-upload
                    name="file"
                    :maxCount="1"
                    :showUploadList="false"
                    :customRequest="customRequest2"
                    :before-upload="beforeUpload2"
                    @change="handleChange"
                    list-type="picture-card"
                    :accept="'.xlsx,.xls'"
                    :multiple="false"
                >
                    <div>
                        <iconpark-icon :size="30" name="shangchuanshuju"></iconpark-icon>
                        <div style="margin-top: 8px">上传坐标数据</div>
                    </div>
                </a-upload>
                <ul v-if="fileList2.length">
                    <li v-for="(file, fileIndex) in fileList2" :key="fileIndex" class="file-list">
                        <iconpark-icon name="xlsl"></iconpark-icon>
                        <span>{{ file['name'] || file['fileName'] }}</span>
                        <iconpark-icon
                            @click="delFile(fileIndex, 2)"
                            class="file-del-icon"
                            name="shanchu"
                        ></iconpark-icon>
                    </li>
                    <a-progress
                        v-if="processSelf2 !== 100"
                        :stroke-color="{
                            '0%': '#108ee9',
                            '100%': '#87d068',
                        }"
                        status="active"
                        :percent="formatProcess(processSelf2)"
                    />
                </ul>
                <p
                    class="content-body-link"
                    @click="
                        downloadFile(
                            'https://whln-public.obs.cn-north-4.myhuaweicloud.com/template/%E5%9D%90%E6%A0%87%E6%95%B0%E6%8D%AE%E6%A8%A1%E6%9D%BF.xlsx',
                        )
                    "
                    >
                    下载坐标数据模板
                </p>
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
    import { ref, reactive, toRefs, onMounted, watch } from 'vue';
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
        calculateGeologyStatus,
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
    let obsUpload1 = useObsUpload();
    let obsUpload2 = useObsUpload();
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
    const fileList1 = ref([]);
    const fileList2 = ref([]);
    const fileGeo = ref([]);
    const page = ref({
        current: 1,
        pageSize: 10,
        total: 0,
    });
    const processSelf = ref(0);
    const processSelf1 = ref(0);
    const processSelf2 = ref(0);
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
        page.value.pageSize = val.pageSize;
        emits('reGetListData');
    };
    const openTipsGeologyModal = ref(false);
    const tipTitle = ref('');
    const currentData = ref(null);
    const obsResult = ref(null);
    const obsResult1 = ref(null);
    const obsResult2 = ref(null);
    // 地形图管理、粗糙度管理
    const fileId = ref(null);
    const fileId1 = ref(null);
    const fileId2 = ref(null);
    const fileManage = (typeValue, row) => {
        obsResult.value = null;
        obsResult1.value = null;
        obsResult2.value = null;
        console.log(row);
        getGeologyDetail(row.id).then((res) => {
            console.log('457------',res);
            currentData.value = row;
            if (typeValue == 2) {
                // 粗糙度管理
                tipTitle.value = '粗糙度管理';
                res.data.geologyFileRespList &&
                    (fileList.value = res.data.geologyFileRespList.filter(
                        (ele) => ele.fileType == typeValue,
                    ));
            } else {
                // 地形图管理
                tipTitle.value = '地形图管理';
                if (res.data.geologyFileRespList) {
                    // 地质数据回显
                    fileGeo.value = res.data.geologyFileRespList.filter(
                        (ele) => ele.fileType == 3,
                    )
                    // 高程数据回显
                    fileList.value = res.data.geologyFileRespList.filter(
                        (ele) => ele.fileType == 4,
                    )
                    console.log(fileList.value);
                    fileList.value.length && (obsResult.value = fileList.value[0]);
                    // 避让区域shp回显
                    fileList1.value = res.data.geologyFileRespList.filter(
                        (ele) => ele.fileType == 5,
                    )
                    fileList1.value.length && (obsResult1.value = fileList1.value[0]);
                    // 避让区域xlsx回显
                    fileList2.value = res.data.geologyFileRespList.filter(
                        (ele) => ele.fileType == 6,
                    )
                    fileList2.value.length && (obsResult2.value = fileList2.value[0]);
                }
            }
            console.log(fileList.value);
            console.log(fileList1.value);
            console.log(fileList2.value);
            if (res && res.code == 200) {
                openTipsGeologyModal.value = !openTipsGeologyModal.value;
                if (fileList.value.length) {
                    fileId.value = fileList.value[0]['id'];
                    console.log(fileId.value);
                    processSelf.value = 100;
                }
                if (fileList1.value.length) {
                    fileId1.value = fileList1.value[0]['id'];
                    console.log(fileId1.value);
                    processSelf1.value = 100;
                }
                if (fileList2.value.length) {
                    processSelf2.value = 100;
                    fileId2.value = fileList2.value[0]['id'];
                    console.log(fileId2.value);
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
    const beforeUpload1 = (file, fileList) => {
        const type = file.name.substring(file.name.lastIndexOf('.') + 1).toLowerCase();
        console.log(file);
        if (type == 'shp') {
            if (file.size / 1024 / 1024 > 500000) {
                message.error('文件最大限制为500M');
                return false || Upload.LIST_IGNORE;
            } else {
                // fileList1.value = fileList;
                fileList1.value.push(file);
                console.log(fileList1.value);
                // uploadFileToObs(fileList.value[0]);
            }
        } else {
            message.error('请上传shp格式文件');
            return false || Upload.LIST_IGNORE;
        }
    };
    const beforeUpload2 = (file, fileList) => {
        console.log(fileList);
        const type = file.name.substring(file.name.lastIndexOf('.') + 1).toLowerCase();
        console.log(file);
        if (type == 'xlsx' || type == 'xls') {
            if (file.size / 1024 / 1024 > 500000) {
                message.error('文件最大限制为500M');
                return false || Upload.LIST_IGNORE;
            } else {
                fileList2.value.push(file);
                // fileList2.value = fileList;
                console.log(fileList2.value);
                // uploadFileToObs(fileList.value[0]);
            }
        } else {
            message.error('请上传xlsx或xls格式文件');
            return false || Upload.LIST_IGNORE;
        }
    };
    // 自定义上传逻辑
    const customRequest = (file) => {
        console.log(file);
        uploadFileToObs(file.file);
    };
    const customRequest1 = (file) => {
        console.log(file);
        uploadFileToObs1(file.file, 1);
    };
    const customRequest2 = (file) => {
        console.log(file);
        uploadFileToObs2(file.file, 2);
    };
    // 删除文件
    const delFile = (index, type) => {
        if (type) {
            if (type == 1) {
                fileList1.value.splice(index, 1);
                obsUpload1.abortUpload();
            } else {
                fileList2.value.splice(index, 1);
                obsUpload2.abortUpload();
            }
        } else {
            fileList.value.splice(index, 1);
            obsUpload.abortUpload();
        }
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
    const uploadFileToObs = async (file, type) => {
        console.log(file);
        console.log(type);
        processSelf.value = obsUpload.processSize;
            fileList.value.forEach((item) => {
                if (item.name === file.name) {
                    item.processSelf = processSelf.value;
                }
            });
        let uploadResult = await obsUpload.uploadFile(file, 'dz/');
        console.log(uploadResult);
        const result = {
            filePath: uploadResult.obsPath,
            fileName: file.name,
            suffix: file.name.split('.')[1],
        };
        obsResult.value = result;
        console.log(result, '---结果');
        // result后续传给后台
    };
    const uploadFileToObs1 = async (file, type) => {
        console.log(file);
        console.log(type);
        processSelf1.value = obsUpload1.processSize;
        fileList1.value.forEach((item) => {
            if (item.name === file.name) {
                item.processSelf = processSelf1.value;
            }
        });
        let uploadResult = await obsUpload1.uploadFile(file, 'dz/');
        const result = {
            filePath: uploadResult.obsPath,
            fileName: file.name,
            suffix: file.name.split('.')[1],
        };
        obsResult1.value = result;
        console.log(result, '---结果');
        // result后续传给后台
    };
    const uploadFileToObs2 = async (file, type) => {
        processSelf2.value = obsUpload2.processSize;
        fileList2.value.forEach((item) => {
            if (item.name === file.name) {
                item.processSelf = processSelf2.value;
            }
        });
        let uploadResult = await obsUpload2.uploadFile(file, 'dz/');
        const result = {
            filePath: uploadResult.obsPath,
            fileName: file.name,
            suffix: file.name.split('.')[1],
        };
        obsResult2.value = result;
        console.log(result, '---结果');
        // result后续传给后台
    };
    // 进度格式处理
    const formatProcess = (data) => {
        if (data.value) {
            return data.value.toFixed(2);
        } else {
            return 0;
        }
    };
    // 文件上传至后台
    const pushFile = async(dataLists, typeLists) => {
            dataLists.length && dataLists.map(async(ele, eleIndex) => {
                if (ele) {
                    const formData = new FormData();
                    formData.append('fileType', typeLists[eleIndex]);
                    formData.append('fileName', ele.fileName);
                    formData.append('filePath', ele.filePath || '');
                    formData.append('suffix', ele.suffix || 'tif');
                    formData.append('geologyId', currentData.value?.id);
                        if (eleIndex == 0) {
                            formData.append('id', ele.id || fileId.value);
                        } else if (eleIndex == 1) {
                            formData.append('id', ele.id || fileId1.value);
                        } else {
                            formData.append('id', ele.id || fileId2.value);
                        }
                    try {
                        const data = await submitFileGeology(formData);
                        console.log(data);
                        if (data.code == 200) {
                            if (eleIndex == 0) {
                                fileList.value = [];
                                processSelf.value = 0;
                            } else if (eleIndex == 1) {
                                fileList1.value = [];
                                processSelf1.value = 0;
                            } else {
                                fileList2.value = [];
                                processSelf2.value = 0;
                                message.success('上传成功');
                                emits('reGetListData');
                                openTipsGeologyModal.value = !openTipsGeologyModal.value;
                            }
                        } else {
                            message.error(data.msg);
                        }
                    } catch (error) {
                        message.error(error);
                        openTipsGeologyModal.value = !openTipsGeologyModal.value;
                    }
                } else {
                    if (eleIndex == 2) {
                        message.success('上传成功');
                        emits('reGetListData');
                        openTipsGeologyModal.value = !openTipsGeologyModal.value;
                    }
                }
            })


    }
    // 获取上传的文件数据
    const handleChangeSortModal = async (val) => {
        if (val) {
            console.log(fileList.value);
            if (!fileList.value.length) {
                return false;
            }
            const formData = new FormData();
            formData.append('fileType', tipTitle.value == '粗糙度管理' ? 2 : 1);
            formData.append('fileName', obsResult.value.fileName);
            formData.append('filePath', obsResult.value.filePath || '');
            formData.append('suffix', obsResult.value.suffix || 'tif');
            formData.append('geologyId', currentData.value?.id);
            if (fileId.value) {
                formData.append('id', fileId.value);
            }
            console.log(obsResult.value);
            console.log(obsResult1.value);
            console.log(obsResult2.value);
            if (tipTitle.value == '粗糙度管理') {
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
                // debugger;
                // 高程数据上传、避让区域文件shp、避让区域文件xlsx
                pushFile([obsResult.value, obsResult1.value, obsResult2.value], [4,5,6])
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
    // 发送计算
    const toCalculation = (row) => {
        calculateGeologyStatus({
            geologyId: row.id,
        }).then((res) => {
            if (res.code == 200) {
                emits('reGetListData');
            }
        });
    };
    // 跳转链接
    const goJump = (path) => {
        window.open(path);
    }

    onMounted(() => {
        //console.log('3.-组件挂载到页面之后执行-------onMounted')
    });
    const getPageInfo = () => {
        return page.value;
    };
    // 下载模板文件
    const downloadFile = (path) => {
        window.open(path);
    }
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
    .content-body-title {
        background: url(../../../assets/img/user/detail-title.png) no-repeat;
        background-position: center left;
        background-size: auto 16px;
        text-indent: 12px;
        margin: 8px 0;
        &:first-child {
            margin-top: 16px;
        }
    }
    .content-body-desc {
        color: #999;
        font-size: 12px;
        text-indent: 12px;
    }
    .content-body-text {
        text-indent: 12px;
        margin: 8px 0;
        span{
            cursor: pointer;
            color: #036B64;
        } 
    }
    .content-body-link {
        // text-indent: 12px;
        font-size: 12px;
        color: #036b64;
        text-decoration: underline;
        text-underline-offset: 3px;
        cursor: pointer;
    }
</style>
