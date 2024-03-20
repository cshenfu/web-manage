<template>
    <div class="geology-list">
        <table-list
            class="geology-table"
            :loading="loading"
            :tableData="data"
            :tableColumn="GEOLOGY_TABLE_LIST_CLOUMN"
            :page="page"
            @getRowData="getRowData"
            @changePage="changePage"
        >
            <template #progressNumber="{record}">
                <div style="cursor: pointer;" @click.stop="correlationProgress(record)">
                    <p> FD738393943 </p>
                    <span> ...共几个 </span>
                </div>
            </template>
            <template #dataState="record"> 各种状态 </template>
            <template #point="record">
                <iconpark-icon name="wu"></iconpark-icon>
            </template>
            <template #mapFile="record">
                <iconpark-icon name="you"></iconpark-icon>
            </template>
            <template #roughFile="record">
                <iconpark-icon name="you"></iconpark-icon>
            </template>
            <template #value1="record">
                <iconpark-icon name="wu"></iconpark-icon>
            </template>
            <template #value2="record">
                <iconpark-icon name="you"></iconpark-icon>
            </template>
            <template #value3="record">
                <iconpark-icon name="you"></iconpark-icon>
            </template>
            <template #value4="record">
                <iconpark-icon name="you"></iconpark-icon>
            </template>
            <template #value5="record">
                <iconpark-icon name="you"></iconpark-icon>
            </template>
            <template #value6="record">
                <iconpark-icon name="you"></iconpark-icon>
            </template>
            <template #value7="record">
                <iconpark-icon name="you"></iconpark-icon>
            </template>

            <template #operation="record">
                <div class="operation-btn">
                    <span class="operation-btn-item" @click.stop="edit(record)">编辑、核对</span>
                    <span class="operation-btn-item" @click.stop="del(record)">删除</span>
                    <span class="operation-btn-item" @click.stop="fileManage(0, record)"
                        >地形图管理</span
                    >
                    <span class="operation-btn-item" @click.stop="fileManage(1, record)"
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
                >
                    <div>
                        <iconpark-icon :size="30" name="shangchuanshuju"></iconpark-icon>
                        <div style="margin-top: 8px">上传数据</div>
                    </div>
                </a-upload>
                <ul v-if="fileList.length">
                    <li v-for="(file, fileIndex) in fileList" :key="fileIndex" class="file-list">
                        <iconpark-icon name="qitawenjian"></iconpark-icon>
                        <span>{{ file['name'] }}</span>
                        <iconpark-icon
                            @click="delFile(fileIndex)"
                            class="file-del-icon"
                            name="shanchu"
                        ></iconpark-icon>
                    </li>
                    <a-progress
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
            :openTipsModal.sync="openTipsDelete"
            @handleChangeFileModal="handleChangeDelete"
        >
            <template #customTitle>提示</template>
            <template #contentBody> 是否要删除该数据？ </template>
        </tips-modal>
    </div>
    <obsClient></obsClient>
</template>

<script setup>
    import obsClient from '@/components/obsClient/obsClient.vue';
    import { ref, reactive, toRefs, onBeforeMount, onMounted, watch, computed } from 'vue';
    import TableList from '../../../components/tableList/TableList.vue';
    import TipsModal from '../../../components/tipsDialog/TipsModal.vue';
    import { GEOLOGY_TABLE_LIST_CLOUMN } from './components/tableList.js';
    import { message, Upload } from 'ant-design-vue';
    import { useRouter } from 'vue-router';
    import { useObsUpload } from '../../../components/obsClient/obsUpload';
    import { useObsUpLoadFile } from '../../../components/obsClient/obsPartUpload';
    const props = defineProps({
        activeKey: {
            type: Number,
            default: 1,
        },
    });

    const loading = ref(false);
    const router = useRouter();
    const projectListRef = ref();
    const fileList = ref([]);
    const data = [
        {
            codeNumber: 'FDL0767899',
            address: '贵州省/毕节市/织金县',
            progressNumber: 'FDEKJFKSJFK',
            updateTime: '2023-09-09 18:00:00',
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
            value4: '4',
            value5: '4',
            value6: '10,000 万元',
            value7: '20%',
            value8: '10%',
            value9: 3,
            value10: '2023-11-18 09:00',
            value11: '2023-11-18 09:00',
        },
        {
            value1: 'FDL0767899',
            value2: '毕节市织金县风电场工程',
            value3: '贵州省/毕节市/织金县',
            value4: '5',
            value5: '5',
            value6: '10,000 万元',
            value7: '20%',
            value8: '10%',
            value9: 3,
            value10: '2023-11-18 09:00',
            value11: '2023-11-18 09:00',
        },
    ];
    const page = ref({
        current: 1,
        size: 10,
        totalNum: 10000,
    });
    const processSelf = ref(0);
    watch(
        [() => props.activeKey],
        (val, oldVal) => {
            if (val) {
                getTableData(projectListRef.value.searchKey);
            }
        },
        {
            deep: true,
        },
    );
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

    // 地形图管理、粗糙度管理
    const fileManage = (typeValue, row) => {
        if (typeValue) {
            // 粗糙度管理
            tipTitle.value = '粗糙度管理';
        } else {
            // 地形图管理
            tipTitle.value = '地形图管理';
        }
        openTipsGeologyModal.value = !openTipsGeologyModal.value;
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
                uploadFileToObs(fileList.value[0]);
            }
        } else {
            message.error('请上传tif、shp格式文件');
            return false || Upload.LIST_IGNORE;
        }
    };
    // 删除文件
    const delFile = (index) => {
        fileList.value.splice(index, 1);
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
        // let obsUpload = useObsUpload();
        let obsUpload = useObsUpLoadFile();
        processSelf.value = obsUpload.processSize;
        fileList.value.forEach((item) => {
            if (item.name === file.name) {
                item.processSelf = processSelf.value;
            }
        });
        let uploadResult = obsUpload.uploadFile(file);
        // obsUpload.uploadFile(file).then((result) => {
        //     console.log(result);
        // })
        console.log(uploadResult);
        // const result = {
        //     filePath: uploadResult.obsPath,
        //     fileName: file.name,
        //     suffix: file.name.split('.')[1]
        // }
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
    // 自定义上传逻辑
    const customRequest = (file) => {
        console.log(file);
        console.log('自定义上传');
    };

    // 获取上传的文件数据
    const handleChangeSortModal = (val) => {
        if (val) {
            console.log(fileList.value);
            openTipsGeologyModal.value = !openTipsGeologyModal.value;
        } else {
            openTipsGeologyModal.value = !openTipsGeologyModal.value;
        }
    };
    // 操作部分
    const edit = (row) => {
        console.log(row);
        router.push({
            path: '/geology/edit',
        });
    };
    const detail = (row) => {
        console.log(row);
        router.push({
            path: '/geology/detail',
        });
    };
    // 删除、禁用操作提示窗
    const openTipsDelete = ref(false);
    const handleChangeDelete = (value) => {
        console.log(value);
        if (value) {
            // 直接删除
        }
        openTipsDelete.value = false;
    };
    const del = (row) => {
        openTipsDelete.value = true;
    };
    // 关联项目
    const correlationProgress = (row) => {
        console.log(row);
        sessionStorage.setItem('linkProgressInfo', JSON.stringify(row))
        router.push({
            path: '/geology/linkage',
        });
    }

    const closeOrOpen = (type, row) => {
        if (type) {
            // 置为开放
        } else {
            // 禁用
        }
    };

    onBeforeMount(() => {
        //console.log('2.组件挂载页面之前执行----onBeforeMount')
    });
    onMounted(() => {
        //console.log('3.-组件挂载到页面之后执行-------onMounted')
    });
</script>
<style scoped lang="scss">
    @import './css/tableList.scss';
</style>
