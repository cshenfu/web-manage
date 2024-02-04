<template>
    <div class="content-add">
        <tips-modal :width="'490px'" :tipType="'success'" class="tip-content-modal" :okText="'保存'"
            :openTipsModal.sync="openTipsGeologyModal" @handleChangeFileModal="handleChangeSortModal">
            <template #customTitle>{{ tipTitle }}</template>
            <template #contentBody>
                <p class=" content-add-title"><span>*</span>测风塔数据上传</p>
                <a-upload class="content-add-upload" :accept="'.txt'" name="file" :maxCount="1" :showUploadList="false"
                    v-model:file-list="fileList" :customRequest="customRequest" :before-upload="beforeUpload"
                    @change="handleChange" list-type="picture-card">
                    <div>
                        <iconpark-icon :size="30" name="shangchuanshuju"></iconpark-icon>
                        <div class="upload-itp">上传数据</div>
                        <div style="margin-top: 4px">目前支持 txt格式，最多上传1个文件，文件最大500M</div>
                    </div>
                </a-upload>
                <span v-show="isShowRequire" class="content-add-tip">请上传测风塔数据文件</span>
                <ul v-if="fileList.length">
                    <li v-for="(file, fileIndex) in fileList" :key="fileIndex" class="file-list">
                        <iconpark-icon name="qitawenjian"></iconpark-icon>
                        <span>{{ file['name'] }}</span>
                        <iconpark-icon @click="delFile(fileIndex)" class="file-del-icon" name="shanchu"></iconpark-icon>
                    </li>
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
const props = defineProps({
    openModal: { type: Boolean, default: false },
})
const emit = defineEmits(['update:openModal', 'uploadList']);
const openTipsGeologyModal = ref(props.openModal);
watch(() => props.openModal, (nl, ol) => {
    openTipsGeologyModal.value = nl
})
const fileList = ref([]);
const tipTitle = ref('新增数据');
const isShowRequire = ref(false);
// 上传前拦截
const beforeUpload = (file) => {
    const type = file.name.substring(file.name.lastIndexOf('.') + 1).toLowerCase();
    console.log(file, type);
    if (type == 'txt') {
        if (file.size / 1024 / 1024 > 100000) {
            message.error('文件最大限制为100M');
            return false || Upload.LIST_IGNORE;
        } else {
            console.log(fileList);
        }
    } else {
        message.error('请上传txt格式文件');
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
const customRequest = () => {
    console.log('自定义上传');
};

// 获取上传的文件数据
const handleChangeSortModal = (val) => {
    if (val) {
        if (fileList.value.length > 0) {
            isShowRequire.value = false;
        } else {
            isShowRequire.value = true;
            return
        }
        console.log(fileList.value);
        emit('update:openModal', false)
        mitt.emit('uploadList');
        // emit('uploadList');

    } else {
        fileList.value = [];
        isShowRequire.value = false;
        emit('update:openModal', false)
    }
};
</script>
<style scoped lang='scss'>
.content-add-upload {
    :deep(.ant-upload.ant-upload-select) {
        width: 100% !important;
        margin-top: 20px;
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

.content-add-title {
    font-size: 14px;
    color: #363B4D;
    line-height: 12px;

    span {
        color: #FF3E3E;
        margin-right: 5px;
    }
}

.content-add-tip {
    color: #FF3E3E;
    font-size: 12PX;
}
.upload-itp {
    font-size: 14px;
    line-height: 14px;
    font-weight: 500;
    color: #7C8294;
}
</style>