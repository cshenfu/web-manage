<template>
    <div class="import-file-modal">
        <tips-modal :width="'490px'" :showCancel="false" title="导入文件" :tipType="'success'" class="tip-content-modal"
            :okText="'确定上传数据'" v-model:openTipsModal="openTipsImportFileModal" @handleChangeFileModal="handleChangeClose">
            <template #customTitle>{{ tipTitle }}</template>
            <template #contentBody>
                <div class="tuning-tip">
                    <iconpark-icon name="jinggao" size="18" class="success"></iconpark-icon>
                    <span class="tuning-tip-title">{{ contentTip }}</span>
                </div>
                <div class="data-type">
                    <span>数据类型</span>
                    <a-radio-group v-model:value="dataType" :options="plainOptions" />
                </div>
                <template v-if="!problemList.length">
                    <div class="tuning-example"  @click="downTemplate">导入前请先下载数据模版，<span>下载模版</span></div>
                    <a-upload class="content-add-upload" name="file" :maxCount="1" :showUploadList="false"
                        v-model:file-list="fileList" :customRequest="customRequest" :before-upload="beforeUpload"
                        @change="handleChange" list-type="picture-card">
                        <div>
                            <iconpark-icon :size="30" name="shangchuanshuju"></iconpark-icon>
                            <div style="margin-top: 8px">目前支持 xlsx、xls格式，最多上传1个文件，文件最大500M</div>
                        </div>
                    </a-upload>
                    <span v-show="isShowRequire" class="content-add-tip">请上传导入文件</span>
                    <div class="tips-memo content-add-tip"> 说明：导入基于设备编号，相同设备编号会进行数据覆盖</div>
                    <ul v-if="fileList.length">
                        <li v-for="(file, fileIndex) in fileList" :key="fileIndex" class="file-list">
                            <iconpark-icon name="qitawenjian"></iconpark-icon>
                            <span>{{ file['name'] }}</span>
                            <iconpark-icon @click="delFile(fileIndex)" class="file-del-icon" name="shanchu"></iconpark-icon>
                        </li>
                    </ul>
                </template>
                <ul class="problem-list" v-if="problemList.length">
                    <li v-for="(item, index) in problemList" :key="index">{{ item.problem }}</li>
                </ul>
            </template>
        </tips-modal>
    </div>
</template>

<script setup>
import { ref, reactive, toRefs, onBeforeMount, onMounted, watch, computed } from 'vue';

import { useRoute, useRouter } from 'vue-router';
import TipsModal from '../../../../components/tipsDialog/TipsModal.vue';
import { message, Upload } from 'ant-design-vue';
import mitt from '@/utils/eventBus';
import  {useObsUpload } from '@/components/obsClient/obsUpload'
import  {importClimateData} from '@/api/modules/commonDataManage'
const props = defineProps({
    importFileFlg: {
        type: Boolean,
        default: false
    }
});
const emit = defineEmits(['update:importFileFlg']);
const openTipsImportFileModal = ref(props.importFileFlg);
watch(() => props.importFileFlg, (val) => {
    openTipsImportFileModal.value = val;
});
const dataType = ref(1);
const plainOptions = [
    {
        label: '雷暴',
        value: 1,
    },
    // {
    //     label: '覆冰',
    //     value: 2,
    // },
    {
        label: '酸雨',
        value: 2,
    },
    {
        label: '温度',
        value: 3,
    },
    {
        label: '风压',
        value: 4,
    },
]
// const templateUrl = {
//     1:'https://whln-public.obs.cn-north-4.myhuaweicloud.com/climate/气候数据-雷暴模版.xlsx',
//     2:'https://whln-public.obs.cn-north-4.myhuaweicloud.com/climate/气候数据-酸雨模版.xlsx',
//     3:'https://whln-public.obs.cn-north-4.myhuaweicloud.com/climate/气候数据-温度模版.xlsx',
//     4:'https://whln-public.obs.cn-north-4.myhuaweicloud.com/climate/气候数据-风压模版.xlsx',
// }
const templateUrl = {
    1: 'https://whln-prod-public.obs.cn-north-4.myhuaweicloud.com/template/气候数据-雷暴模版.xlsx',
    2: 'https://whln-prod-public.obs.cn-north-4.myhuaweicloud.com/template/气候数据-酸雨模版.xlsx',
    3: 'https://whln-prod-public.obs.cn-north-4.myhuaweicloud.com/template/气候数据-温度模版.xlsx',
    4: 'https://whln-prod-public.obs.cn-north-4.myhuaweicloud.com/template/气候数据-风压模版.xlsx',
}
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
// 自定义上传逻辑
const customRequest = async(file) => {
    console.log('自定义上传',file);
};
const tipTitle = '导入数据';
const contentTip = ref('导入相同省市区数据会进行数据覆盖');
const problemList = ref([]); // 上传之后问题了列表
const handleChangeClose = (val) => {
    if (val) {
        if (fileList.value.length > 0) {
            isShowRequire.value = false;
        } else {
            isShowRequire.value = true;
            return
        }
        console.log(fileList.value);
        submitFile()

    } else {
        dataType.value = 1
        fileList.value = [];
        isShowRequire.value = false;
        emit('update:importFileFlg', false)
    }
};
const submitFile = async() => {
    // setTimeout(() => {
    //     fileList.value = [];
    //     contentTip.value = '系统检测到以下数据有问题，请调整后重新上传'
    //     problemList.value = [{
    //         name: '设备型号',
    //         problem: '设备型号不能为空',
    //         index: 0
    //     }];
    //     console.log('problemList', problemList.value);
    // }, 3000);
    const formData = new FormData();
    formData.append('file', fileList.value[0].file);
    try {
        let res = await importClimateData(formData)
    }catch(err){
        console.log('报错');
        
    }
    mitt.emit('updateListData',dataType.value);
    dataType.value = 1
    fileList.value = [];
    isShowRequire.value = false;
    emit('update:importFileFlg', false)

}
// 下载模版
const downTemplate = ()=> {
    window.open(templateUrl[dataType.value])
}
onBeforeMount(() => {
    //console.log('2.组件挂载页面之前执行----onBeforeMount')
});
onMounted(() => {
    //console.log('3.-组件挂载到页面之后执行-------onMounted')
});

defineExpose({});
</script>
<style scoped lang="scss">
.content-add-upload {
    :deep(.ant-upload.ant-upload-select) {
        width: 100% !important;
        margin-top: 20px;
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
</style>
