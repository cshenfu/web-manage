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
            <template #dataState="record"> 各种状态 </template>
            <template #point="record">
                <iconpark-icon name="you"></iconpark-icon>
            </template>
            <template #mapFile="record">
                <iconpark-icon name="you"></iconpark-icon>
            </template>
            <template #roughFile="record">
                <iconpark-icon name="you"></iconpark-icon>
            </template>
            <template #value1="record">
                <iconpark-icon name="you"></iconpark-icon>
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
                    <span class="operation-btn-item">编辑、核对</span>
                    <span class="operation-btn-item">删除</span>
                    <span class="operation-btn-item">禁用</span>
                    <span class="operation-btn-item">置为开放</span>
                    <span class="operation-btn-item" @click.stop="fileManage(0)">地形图管理</span>
                    <span class="operation-btn-item" @click.stop="fileManage(1)">粗糙度管理</span>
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
                </ul>
            </template>
        </tips-modal>
    </div>
</template>

<script setup>
    import { ref, reactive, toRefs, onBeforeMount, onMounted, watch, computed } from 'vue';
    import TableList from '../../../../components/tableList/TableList.vue';
    import TipsModal from '../../../../components/tipsDialog/TipsModal.vue';
    import UploadEle from '../../../../components/upload/Upload.vue';
    import { GEOLOGY_TABLE_LIST_CLOUMN } from './tableList.js';
    import { message, Upload } from 'ant-design-vue';
    import { useRouter } from 'vue-router';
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
            progressNumber: '1',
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
            value4: '3',
            value5: '3',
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
    watch(
        () => props.activeKey,
        (val, oldVal) => {
            if (val) {
                getTableData(projectListRef.value.searchKey);
            }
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
        router.push({
            path: '/projectContro/detail',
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
        getTableData(geologyListRef.value.searchKey);
    };
    const openTipsGeologyModal = ref(false);
    const changeSortFormRef = ref(null);
    const tipTitle = ref('');

    const tipModalType = ref('');
    const changeSortFormData = ref({
        name: '毕节市织金县风电场工程',
        company: '中国大唐集团有限公司',
        currentSort: '1',
        sort: '',
        reason: '',
    });
    // 地形图管理、粗糙度管理
    const fileManage = (typeValue) => {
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
    const beforeUpload = (file) => {
        const type = file.name.substring(file.name.lastIndexOf('.') + 1).toLowerCase();
        console.log(file);
        if (type == 'tif' || type == 'shp') {
            if (file.size / 1024 / 1024 > 500000) {
                message.error('文件最大限制为500M');
                return false || Upload.LIST_IGNORE;
            } else {
                // fileList.push({
                //     name: file.name,
                //     file: file,
                // });
                console.log(fileList);
            }
        } else {
            message.error('请上传tif、shp格式文件');
            return false || Upload.LIST_IGNORE;
        }
    };
    // 删除文件
    const delFile = (index) => {
        fileList.value.splice(index, 1);
        console.log(fileList);
    };
    const handleChange = (info) => {
        if (info.file.status == 'uploading') {
            // fileList.value.push({
            //     name: info.file.name,
            //     file: info.file,
            // });
        }
    };
    // 自定义上传逻辑
    const customRequest = () => {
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

    onBeforeMount(() => {
        //console.log('2.组件挂载页面之前执行----onBeforeMount')
    });
    onMounted(() => {
        //console.log('3.-组件挂载到页面之后执行-------onMounted')
    });
</script>
<style scoped lang="scss">
    .geology-list {
        padding: 16px 24px 52px 0;
        :deep(.ant-upload.ant-upload-select) {
            width: 100% !important;
            margin-top: 20px;
        }

        .file-list {
            display: flex;
            align-items: center;
            span {
                margin: 0 5px;
            }
            .file-del-icon {
                cursor: pointer;
                visibility: hidden;
            }
            &:hover {
                .file-del-icon {
                    visibility: visible;
                }
            }
        }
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
</style>
