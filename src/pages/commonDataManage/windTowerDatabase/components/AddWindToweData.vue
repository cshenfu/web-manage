<template>
    <div class="content-add">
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
                <p class="content-add-title"><span>*</span>测风塔数据上传</p>
                <a-upload
                    class="content-add-upload"
                    :accept="'.txt'"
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
                        <div class="upload-itp">上传数据</div>
                        <div style="margin-top: 4px"
                            >目前支持 txt格式，最多上传1个文件，文件最大500M</div
                        >
                    </div>
                </a-upload>
                <span v-show="isShowRequire" class="content-add-tip">请上传测风塔数据文件</span>
                <ul v-if="fileList.length">
                    <li
                        v-for="(file, fileIndex) in fileList"
                        :key="fileIndex"
                        class="file-list-li"
                    >
                        <div class="file-list">
                            <iconpark-icon name="qitawenjian"></iconpark-icon>
                            <span>{{ file['name'] }}</span>
                            <iconpark-icon
                                @click="delFile(fileIndex)"
                                class="file-del-icon"
                                name="shanchu"
                            ></iconpark-icon>
                        </div>
                        <a-progress :percent="file.processTotal" :show-info="false" :stroke-color="strokeColor"/>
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
    import { addWindTower } from '@/api/modules/commonDataManage';
    import { useObsUpload } from '@/components/obsClient/obsUpload';
    const props = defineProps({
        openModal: { type: Boolean, default: false },
    });
    const emit = defineEmits(['update:openModal', 'uploadList']);
    const openTipsGeologyModal = ref(props.openModal);
    watch(
        () => props.openModal,
        (nl, ol) => {
            openTipsGeologyModal.value = nl;
        },
    );
    const fileUploadResult = ref([])
    const strokeColor = {
        from: '#9AC4C1',
        to: '#036b64',
    }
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
    const customRequest = async (file) => {
        console.log('自定义上传file', file);
        let obsUpload = useObsUpload();
        fileList.value.forEach((item)=> {
            if(item.uid === file.file.uid) {
                item.processTotal =  obsUpload.processSize
            }
        })
        let fileResult = await obsUpload.uploadFile(file.file);
        console.log(fileList.value,'fileResult',fileResult);
        fileUploadResult.value.push({...fileResult, name: file.file.name})
    };

    // 获取上传的文件数据
    const handleChangeSortModal = (val) => {
        console.log('获取上传的文件数据', val);
        if (val) {
            if (fileList.value.length > 0) {
                let data = {
                    filePath: fileUploadResult.value[0].obsPath
                };
                console.log('sssss',data);
                
                addWindTower(data).then((res) => {
                    console.log(res);
                    if (res.code === 200) {
                        message.success('上传成功');
                        fileList.value = [];
                        isShowRequire.value = false;
                    } else {
                        message.error('上传失败');
                    }
                });
            } else {
                isShowRequire.value = true;
                return;
            }
            emit('update:openModal', false);
            mitt.emit('uploadList');
        } else {
            fileList.value = [];
            fileUploadResult.value = []
            isShowRequire.value = false;
            emit('update:openModal', false);
        }
    };
</script>
<style scoped lang="scss">
    .content-add-upload {
        :deep(.ant-upload.ant-upload-select) {
            width: 100% !important;
            margin-top: 20px;
        }
    }
    .file-list-li {
        .file-list {
            display: flex;
            align-items: center;

            span {
                margin: 0 5px;
            }

            .file-del-icon {
                cursor: pointer;
                visibility: hidden;
                margin-left: 5px;
            }

            &:hover {
                .file-del-icon {
                    visibility: visible;
                }
            }
        }
    }

    .content-add-title {
        font-size: 14px;
        color: #363b4d;
        line-height: 12px;

        span {
            color: #ff3e3e;
            margin-right: 5px;
        }
    }

    .content-add-tip {
        color: #ff3e3e;
        font-size: 12px;
    }
    .upload-itp {
        font-size: 14px;
        line-height: 14px;
        font-weight: 500;
        color: #7c8294;
    }
</style>
