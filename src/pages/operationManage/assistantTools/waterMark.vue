<template>
    <div class="water-mark">
        <a-form
            ref="waterMarkFormRef"
            name="waterMark"
            :rules="rules"
            :model="formState"
            @finish="onFinish"
        >
            <a-form-item name="filePath" label="上传文件">
                <Upload
                    class="water-upload"
                    :name="uploadName"
                    v-model:defaultFiles="formState.filePath"
                    :fileTypes="fileTypes"
                    :fileSize="5000"
                    :maxCount="1"
                    fileTypeMessage="目前支持 JPG、PNG、PDF格式"
                    fileSizeMessage="文件最大5000M"
                    @upFileList="(e) => getUploadFile(e, 'filePath')"
                >
                    <template #tip>
                        <div class="tip"
                            >说明：资料支持格式为 JPG、PNG、pdf等类型，上限1个，文件最大5000M</div
                        >
                    </template>
                </Upload>
            </a-form-item>
            <a-form-item name="isFirstPage" label="首页水印">
                <a-radio-group v-model:value="formState.isFirstPage" name="radioGroup">
                    <a-radio :value="false">不加</a-radio>
                    <a-radio :value="true">加</a-radio>
                </a-radio-group>
            </a-form-item>
            <a-form-item name="waterMarker" label="水印名称">
                <a-input
                    style="width: 300px"
                    v-model:value="formState['waterMarker']"
                    placeholder="请输入水印名称"
                ></a-input>
            </a-form-item>
            <a-form-item v-if="formState.fileUrl">
                <template #label>
                    <span class="special-label">文件下载</span>
                </template>
                <span class="special-label-down" @click="downFIle(formState.fileUrl)">{{
                    formState.fileName
                }}</span>
            </a-form-item>
            <a-row>
                <a-col :span="2" :offset="2" style="text-align: center">
                    <a-button class="form-button" type="primary" html-type="submit">
                        提交
                    </a-button>
                </a-col>
            </a-row>
        </a-form>
        <div class="loading-spin" v-if="isShowLoading">
            <a-spin tip="添加中，请稍等..." />
        </div>
    </div>
</template>

<script setup>
    import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, onUnmounted } from 'vue';
    import { useRoute, useRouter } from 'vue-router';
    import Upload from '@/components/upload/Upload';
    import { generateWaterMark, getWaterMark } from '@/api/modules/tools';
    import { getTempDownloadUrl } from '@/api/modules/public';

    const route = useRoute();
    const router = useRouter();
    const waterMarkFormRef = ref(null);
    const timer = ref(null);
    const formState = ref({
        filePath: [],
        isFirstPage: false,
        waterMarker: '',
        fileUrl: '',
        fileName: '',
    });
    const isShowLoading = ref(false);
    const uploadName = ref('file');
    const checkFilePathUpload = (rule, value, callback) => {
        if (value.length > 0) {
            return new Promise((resolve, reject) => {
                let isAllHasFilePath = value.every((item) => item.filePath);
                if (!isAllHasFilePath) {
                    return reject('请等待文件全部上传成功后再提交');
                } else {
                    resolve();
                }
            });
        } else {
            return Promise.reject(`${rule.fieldMessage}`);
        }
    };
    const rules = {
        filePath: [
            {
                required: true,
                fieldMessage: '请上传文件',
                validator: checkFilePathUpload,
                trigger: ['blur'],
            },
        ],
        waterMarker: [{ required: true, message: '请填写水印名称', trigger: ['change'] }],
        isFirstPage: [{ required: true, message: '请选择首页是否添加水印', trigger: ['change'] }],
    };
    const fileTypes = 'jpg,jpeg,png,pdf';
    // 获取文件
    const getUploadFile = async (file, type) => {
        console.log('file', file);

        formState.value[type] = [file];
        // 判断文件是图像文件还是pdf文件
        const isPdf = file.suffix.startsWith('pdf');
        uploadName.value = isPdf ? 'file' : 'pic';
    };
    const onFinish = async (values) => {
        console.log('values', values);
        try {
            let data = {
                fileName: values.filePath[0].fileName,
                fileUrl: values.filePath[0].filePath,
                waterMarker: values.waterMarker,
                isFirstPage: values.isFirstPage,
            };
            let res = await generateWaterMark(data);
            // console.log('res', res);

            if (res.code === 200 && res.data) {
                isShowLoading.value = true;
                getWaterMarkUrl(res.data);
            } else {
                isShowLoading.value = false;
            }
        } catch (error) {}
    };
    // 获取加密水印的地址
    const getWaterMarkUrl = async (id) => {
        // 轮询获取加密水印的地址
        timer.value = setInterval(async () => {
            try {
                let data = {
                    unitId: id,
                };
                let res = await getWaterMark(data);
                if (res.code === 200 && res.data) {
                    isShowLoading.value = false;
                    clearInterval(timer.value);
                    formState.value.fileUrl = res.data.fileUrl;
                    formState.value.fileName = res.data.fileName;
                    // a链接自动下载
                    downFIle(res.data.fileUrl);
                }
            } catch (error) {}
        }, 5000);
    };
    // 下载模版
    const downFIle = async (record) => {
        console.log('下载模版', record);
        let data = `objectKey=${record}`;
        try {
            let res = await getTempDownloadUrl(data);
            if (res.code === 200 && res.data) {
                // window.open(res.data,'_blank')
                const link = document.createElement('a');
                link.href = res.data;
                link.style.display = 'none';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            }
        } catch (err) {}
    };
    onBeforeMount(() => {
        sessionStorage.setItem('obsPath', 'tools/waterMark/');
    });
    onMounted(() => {});
    onUnmounted(() => {
        if (timer.value) {
            clearInterval(timer.value);
        }
    });
</script>
<style scoped lang="scss">
    .water-mark {
        height: calc(100vh - 102px);
        width: 100%;
        padding: 20px;
        background-color: #fff;
        position: relative;
        .water-upload {
            margin-top: 0px;

            .tip {
                color: #7c8294;
                font-size: 12px;
            }
        }

        .form-button {
            width: 80px;
            height: 32px;
            background: #036b64;
            color: #fff;
            border-radius: 4px;
            outline: none;
        }
        .loading-spin {
            width: 100%;
            height: 100%;
            position: absolute;
            top: 0;
            left: 0;
            background-color: rgba(0, 0, 0, 0.25);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10;
        }
        .special-label {
            margin-left: 10px;
        }
        .special-label-down {
            cursor: pointer;
        }
    }
</style>
