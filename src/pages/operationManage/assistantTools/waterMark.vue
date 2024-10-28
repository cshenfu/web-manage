<template>
    <div class="water-mark">
        <a-form ref="waterMarkFormRef" name="waterMark" :rules="rules" :model="formState">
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
                            >说明：资料支持格式为
                            JPG、PNG、doc、docx、pdf等类型，上限1个，文件最大50M</div
                        >
                    </template>
                </Upload>
            </a-form-item>
        </a-form>
    </div>
</template>

<script setup>
    import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
    import { useRoute, useRouter } from 'vue-router';
    import Upload from '@/components/upload/Upload';

    const route = useRoute();
    const router = useRouter();
    const waterMarkFormRef = ref(null);
    const formState = ref({
        filePath: [],
    });
    const uploadName= ref('file');
    const rules = { 
      filePath: [{ required: true, message: '请上传文件', trigger: ['change'] }] 
    };
    const fileTypes = 'jpg,jpeg,png,pdf';
    // 获取文件
    const getUploadFile = async (file, type) => {
      console.log('getUploadFile', file, type);
       // 判断文件是图像文件还是pdf文件
      const isPdf = file.suffix.startsWith('pdf');
      uploadName.value = isPdf ? 'file' : 'pic';
        // const res = await checkPointsExcel(formData);
        // if (res.code == 200) {
        //   formState.locations = JSON.stringify(res.data);
        //   let uploadResult = await obsUpload.uploadFile(file);
        //   formState[type] = [
        //     {
        //       fileName: file.name,
        //       filePath: uploadResult.obsPath,
        //       suffix: file.name.split('.')[file.name.split('.').length - 1],
        //       fileType: 2
        //     },
        //   ];
        // } else {
        //   message.error(res.msg);
        // }
        waterMarkFormRef.value.validateFields([type]);
    };
    onBeforeMount(() => {
      sessionStorage.setItem('obsPath', 'tools/waterMark/');
    });
    onMounted(() => {});
</script>
<style scoped lang="scss">
    .water-mark {
        height: 100vh;
        width: 100%;
        padding: 20px;
        background-color: #fff;

        .water-upload {
            margin-top: 0px;

            .tip {
                color: #7c8294;
                font-size: 12px;
            }
        }
    }
</style>
