<template>
    <tips-modal
        class="adjust-data-modal"
        :width="'1000px'" 
        :tipType="'success'" 
        :okText="'保存调整'"
        :openTipsModal.sync="openTipsProjectModal" 
        @handleChangeFileModal="handleAdjustDataModal"
        :getContainer="getContainer"
    >
        <template #customTitle>调整</template>
        <template #contentBody>
            <div class="adjust-data-content">
                <a-descriptions :column="1" :colon="false">
                    <a-descriptions-item>
                        <template #label>
                            <span class="adjust-data-content-label">所选项目:</span>
                        </template>
                        {{ currentData.projectName }}
                    </a-descriptions-item>
                    <a-descriptions-item>
                        <template #label>
                            <span class="adjust-data-content-label">调整数据:</span>
                        </template>
                        <div class="adjust-data-content-uoload">
                            <p class="export-data" @click="exportDataPower(currentData)">下载原数据</p>
                            <div>
                                <a-upload class="content-add-upload export-data" name="file" :maxCount="1" :showUploadList="false"
                                    v-model:file-list="fileList" :customRequest="customRequest"
                                    :before-upload="beforeUpload">
                                    <!-- list-type="picture-card" -->
                                    <div>
                                        <!-- <iconpark-icon :size="30" name="shangchuanshuju"></iconpark-icon> -->
                                        <div style="font-size: 14px">上传修改后数据</div>
                                    </div>
                                </a-upload>
                            </div>
                        </div>
                    </a-descriptions-item>
                    <a-descriptions-item v-if="fileList.length">
                        <template #label>
                            <span class="adjust-data-content-label special-item">文件列表:</span>
                        </template>
                        <span v-show="isShowRequire" class="content-add-tip">请上传导入文件</span>
                        <ul v-if="fileList.length">
                            <li v-for="(file, fileIndex) in fileList" :key="fileIndex" class="file-list">
                                <iconpark-icon name="exc"></iconpark-icon>
                                <span>{{ file['name'] }}</span>
                                <iconpark-icon @click="delFile(fileIndex)" class="file-del-icon"name="shanchu"></iconpark-icon>
                                <template v-if="file.msg">
                                    <iconpark-icon
                                        name="jinggao"
                                        size="14px"
                                        class="upload-error-icon"
                                    ></iconpark-icon
                                    >{{ file.msg }}
                                </template>
                            </li>
                        </ul>
                    </a-descriptions-item>
                </a-descriptions>
                <div class="user-tabs">
                    <ul class="user-tabs-ul">
                        <li class="user-tabs-li" @click="chooseTabs(-1)" :class="activeKey == -1 ? 'active' : ''">原始数据</li>
                        <li class="user-tabs-li" @click="chooseTabs(0)" :class="activeKey == 0 ? 'active' : ''">调整后数据</li>
                    </ul>
                </div>
            </div>
            <table-list
                :isShowPage="false"
                :loading="loading"
                :tableData="powerData"
                :tableColumn="ADJUST_DATA_TABLE_LIST_CLOUMN"
            >
            </table-list>   
        </template>

    </tips-modal>
</template>

<script setup>
import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
import { message, Upload } from 'ant-design-vue';
import TipsModal from '@/components/tipsDialog/TipsModal.vue';
import { exportExcel } from '@/utils/exportExcel';
import { getPowerList } from '@/api/modules/autoResult.js';
import {ADJUST_DATA_TABLE_LIST_CLOUMN} from '../projectList'
import TableList from '@/components/tableList/TableList.vue';

const props = defineProps({
    openTipsProjectModal: {
        type: Boolean,
        default: false,
    },
    currentData: {
        type: Object,
        default: () => { }
    }
})
const emit = defineEmits(['update:openTipsProjectModal'])
const activeKey = ref(-1)
const chooseTabs = (index) => {
    activeKey.value = index
}
const powerData = ref([])
const loading = ref(false)
const handleAdjustDataModal = (value) => {
    if (value) {

    } else {
        emit('update:openTipsProjectModal', value)
    }
}

// 请求发电量数据
const getPowerListEvent = () => {
    loading.value = true;
    getPowerList(props.currentData.id).then((res) => {
        if (res.code === 200) {
            loading.value = false;
            powerData.value = res.data || [];
        }
    });
};
// 导出发电量Excel
const exportDataPower = () => {
    const fields = [
        'label',
        'x',
        'y',
        'z',
        'energyDensity',
        'theoryPower',
        'powerWithWake',
        'yearPower',
        'fullPowerHours',
        'avgWindSpeed',
        'rateWithWake',
        'airDensity',
    ];
    const headers = [
        '标签',
        'X',
        'Y',
        'Z',
        '能量密度（W/m²）',
        '理论发电量（MWh/a）',
        '考虑尾流发电量（MWh/a）',
        '年上网电量（万kWh）',
        '满发小时数（h）',
        '平均风速（m/s）',
        '尾流折减率（%）',
        '空气密度（kg/m³）',
    ];
    exportExcel(
        powerData.value,
        fields,
        headers,
        `${projectName.value}发电量表.xlsx`,
        '发电量表',
    );
};
const fileList = ref([]);
const isShowRequire = ref(false);
// 上传前拦截
const beforeUpload = (file) => {
    const type = file.name.substring(file.name.lastIndexOf('.') + 1).toLowerCase();
    console.log(file, type);
    if (type == 'xlsx' || type == 'xls') {
        if (file.size / 1024 / 1024 > 100000) {
            message.error('文件最大限制为100M');
            return false || Upload.LIST_IGNORE;
        } else {
            console.log(fileList);
        }
    } else {
        message.error('请上传xlsx、xls格式文件');
        return false || Upload.LIST_IGNORE;
    }
    isShowRequire.value = false;
};
// 自定义上传逻辑
const customRequest = async (file) => {
    console.log('自定义上传', file);
};

// 删除文件
const delFile = (index) => {
    fileList.value.splice(index, 1);
    isShowRequire.value = true;
};
const  getContainer = ()=> {
    return document.querySelector(".project-control-list");
  }
onBeforeMount(() => {
    getPowerListEvent()
})
onMounted(() => {
})

</script>
<style scoped lang='scss'>
@import '@/assets/css/tabs.scss';
.adjust-data-content{
    margin: 20px;
    .adjust-data-content-label {
        font-size: 14px;
        font-weight: bold;
    }
    .special-item{
        visibility: hidden
    }
    .adjust-data-content-uoload {
        display: flex;
    }
    .export-data {
        color: #036b64;
        cursor: pointer;
        margin-bottom: 10px;
        margin-right: 20px;
        font-size: 14px;
    }

    .content-add-upload {
        :deep(.ant-upload.ant-upload-select) {
            width:  100%;
            height: 20px !important;
            :deep(.ant-upload) {
                height: 100% !important;
            }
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
    }

    .tuning-example {

        font-size: 14px;
        color: #363B4D;
        line-height: 12px;
        margin-top: 20px;

        span {
            color: #036B64;
            cursor: pointer;
        }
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

    .content-add-tip {
        color: #FF3E3E;
        font-size: 12PX;
    }

    .problem-list {
        margin-top: 20px;

        li {
            width: 409px;
            // height: 40px;
            background: #FFFFFF;
            border-radius: 4px;
            border: 1px solid #E5E5E5;
            padding: 10px 16px;
            font-size: 12px;
            color: #363B4D;
            line-height: 14px;
        }
    }

    .data-type {
        span {
            font-size: 14px;
            font-family: PingFangSC, PingFang SC;
            color: #5C6170;
            margin-right: 16px;
        }
    }
}
</style>