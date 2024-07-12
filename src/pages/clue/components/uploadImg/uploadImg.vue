<template>
   
    <div class="flex-horizontal">
        <a-spin :spinning="spinning">
        <a-upload
            class="uploadImg"
            list-type="picture-card"
            :accept="props.fileType"
            :showUploadList="false"
            :customRequest="customRequest"
            :before-upload="beforeUpload"
            :max-count="1"
            :disabled="fileList.length >= 1"
        >
        <div>
            <iconpark-icon size="26" name="shangchuan"></iconpark-icon>
            <p class="shangchuanDsc">点击上传</p>
        </div>
        </a-upload>
        </a-spin>
        <ul class="file-components">
            <template v-for="(file, fileIndex) in fileList">
                <li class="file-item" v-if="fileListInfo[fileIndex]['suffix'] !== '.pdf'">
                    {{ file.fileName }}
                    <iconpark-icon
                        class="close-file-item"
                        name="guanbi"
                        @click="delFileItem(fileIndex)"
                    ></iconpark-icon>
                    <!-- <img :src="file.url" alt="" /> -->
                    <a-image width="86px" height="86px" style="font-size: 12px;" :src="file.url"></a-image>
                </li>
                <p class="filePDF" v-if="fileListInfo[fileIndex]['suffix'] == '.pdf'">
                    <iconpark-icon
                        class="close-file-item"
                        name="guanbi"
                        @click="delFileItem(fileIndex)"
                    ></iconpark-icon>
                    <iconpark-icon size="20" name="pdf" style="margin-right: 8px;"></iconpark-icon>
                   <span>{{ fileListInfo[fileIndex]['fileName'] }}</span>  </p>
            </template>
        </ul>
    </div>
</template>
<style scoped lang="scss">
    @import './uploadImg.scss';
</style>
<script setup>
    import { toUnicode } from 'punycode';
    import ObsClient from 'esdk-obs-browserjs';
    import { ref, onMounted } from 'vue';
    import { useObsUpload } from '@/components/obsClient/obsUpload';
    import { getCertificate } from '@/api/modules/public';
    import { obsClientInfo } from '@/assets/js/static.js';
    let obsClient = null;
    const spinning = ref(false);

    const getObsClient = async () => {
        await getCertificate().then((res) => {
            if (res && res.data) {
                obsClient = new ObsClient({
                    access_key_id: res.data.access, // ak
                    secret_access_key: res.data.secret, // sk
                    security_token: res.data.securityToken,
                    server: obsClientInfo.endPoint, // endPoint
                });
            }
        });
    };
    onMounted(() => {
        // getObsClient();
    });
    let obsUpload = useObsUpload();
    const props = defineProps({
        fileType: {
            deep: true,
            type: String,
            default: '.png,.jpg,.jpge,.pdf',
        },
        maxFileLength: {
            deep: true,
            type: Number,
            default: 2,
        },
    });
    const fileList = ref([]);
    const fileListInfo = ref([]);
    // 上传前验证
    const beforeUpload = async (file) => {
        console.log(file);
        spinning.value = true;
        let uploadResult = await obsUpload.uploadFile(file);
        console.log(uploadResult);
        fileList.value = [{
            url: uploadResult.obsPath,
            file: file,
        }];
        fileListInfo.value = [{
            fileName: file.name,
            filePath: uploadResult.obsPath,
            suffix: '.' + file.name.split('.')[file.name.split('.').length - 1],
        }];
        spinning.value = false;
        console.log(fileListInfo.value);
    };
    // 删除图片
    const delFileItem = (index) => {
        fileList.value.splice(index, 1);
        fileListInfo.value.splice(index, 1);
    };
    // 自定义上传文件
    const customRequest = (file) => {
        console.log(file);
    };
    // 获取上传图片的文件信息
    const getData = () => {
        // [{"fileName":"123","filePath":"456","suffix":".jpg"}
        return fileListInfo.value;
    };
    // 根据项目ID回显图片信息
    const updateFileData = async (data) => {
        console.log('data',data);
        // if (!obsClient) {
        //     await getObsClient();
        // }
        fileList.value = [];
        fileListInfo.value = [];
        if (data && data.length) {
            const files = ref([]);
            const infos = ref([]);
            for (let index = 0; index < data.length; index++) {
                const ele = data[index];
                const getNameAndSuffix = isImgOrPdf(ele);
                await obsUpload.getFileUrl(data);
                infos.value.push({
                    suffix: getNameAndSuffix.suffix,
                    fileName: getNameAndSuffix.fileName,
                    // filePath: obsUpload.urlPath,
                    // 使用的长路径
                    filePath: data[index],
                });
                files.value.push({
                    file: null,
                    // url: obsUpload.urlPath,
                       // 使用的长路径
                    url: data[index],
                });
                if (index === data.length - 1) {
                    fileList.value = files.value;
                    fileListInfo.value = infos.value;
                }
            }
        }
      
    };
    // 回显图片路径逻辑处理
    const isImgOrPdf = (url) => {
        const filename = url.split('/clue/').pop();  
        const extension = filename.split('.').pop().toLowerCase(); 
        let result = {
            fileName: filename,
            suffix: `.${extension}`
        } 
        return result;
    }
    defineExpose({
        getData,
        updateFileData,
        delFileItem,
        spinning
    });
</script>
