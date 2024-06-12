<template>
    <div class="flex-horizontal">
        <a-upload
            class="uploadImg"
            list-type="picture-card"
            :accept="props.fileType"
            :disabled="maxFileLength <= fileList.length"
            :showUploadList="false"
            :customRequest="customRequest"
            :before-upload="beforeUpload"
        >
            <div style="margin-top: 8px">
                <iconpark-icon :size="20" name="shangchuantupian"></iconpark-icon>
            </div>
        </a-upload>
        <ul class="file-components">
            <li class="file-item" v-for="(file, fileIndex) in fileList">
                <iconpark-icon
                    class="close-file-item"
                    name="guanbi"
                    @click="delFileItem(fileIndex)"
                ></iconpark-icon>
                <!-- <img :src="file.url" alt="" /> -->
                <a-image style="width: 50px;font-size: 12px;" :src="file.url"></a-image>
            </li>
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
    import { useObsUpload } from '../obsClient/obsUpload';
    import { getCertificate } from '@/api/modules/public';
    import { obsClientInfo } from '@/assets/js/static.js';
    // let obsClient = null;

    // const getObsClient = async () => {
    //     await getCertificate().then((res) => {
    //         if (res && res.data) {
    //             obsClient = new ObsClient({
    //                 access_key_id: res.data.access, // ak
    //                 secret_access_key: res.data.secret, // sk
    //                 security_token: res.data.securityToken,
    //                 server: obsClientInfo.endPoint, // endPoint
    //             });
    //         }
    //     });
    // };
    // onMounted(() => {
    //     getObsClient();
    // });
    let obsUpload = useObsUpload();
    const props = defineProps({
        fileType: {
            deep: true,
            type: String,
            default: '.png,.jpg,.jpge',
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
        let uploadResult = await obsUpload.uploadFile(file);
        console.log(uploadResult);
        fileList.value.push({
            url: uploadResult.obsPath,
            file: file,
        });
        fileListInfo.value.push({
            fileName: file.name,
            filePath: uploadResult.obsPath,
            suffix: '.' + file.name.split('.')[file.name.split('.').length - 1],
        });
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
                const path = ele.filePath;
                await obsUpload.getFileUrl(data);
                infos.value.push({
                    suffix: ele.suff,
                    fileName: ele.fileName,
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
        console.log('文件',fileList.value);
        // if (data && data.length) {
        //     const files = ref([]);
        //     const infos = ref([]);
        //     for (let index = 0; index < data.length; index++) {
        //         const ele = data[index];
        //         const path = ele.filePath;
        //         const formatPath = decodeURIComponent(path.split('?')[0]);
        //         const filePath = formatPath.split(obsClientInfo.domain + ':443/')[1];
        //         obsClient.getObject(
        //             {
        //                 Bucket: obsClientInfo.bucketname,
        //                 Key: decodeURIComponent(filePath ? filePath : path), // 路径+文件名
        //                 SaveByType: 'file',
        //             },
        //             function (err, result) {
        //                 if (err) {
        //                     console.error('Error-->' + err);
        //                 } else {
        //                     // console.log('Status-->', result.InterfaceResult);
        //                     if (result.CommonMsg.Status < 300 && result.InterfaceResult) {
        //                         // 获取下载对象的路径
        //                         // urlPath.value = result.InterfaceResult.Content.SignedUrl;
        //                         infos.value.push({
        //                             suffix: ele.suff,
        //                             fileName: ele.fileName,
        //                             filePath: result.InterfaceResult.Content.SignedUrl,
        //                         });
        //                         files.value.push({
        //                             file: null,
        //                             url: result.InterfaceResult.Content.SignedUrl,
        //                         });
        //                         if (index === data.length - 1) {
        //                             fileList.value = files.value;
        //                             fileListInfo.value = infos.value;
        //                         }
        //                     } else {
        //                         // urlPath.value = '';
        //                     }
        //                 }
        //             },
        //         );
        //     }
        // }
    };
    // 回显图片路径逻辑处理
    const resetFileUrl = (fileInfos) => {
        fileListInfo.value = [];
        fileList.value = [];
        fileInfos.length &&
            fileInfos.map(async (ele, eleIndex) => {
                const path = ele.filePath;
                const formatPath = decodeURIComponent(path.split('?')[0]);
                const filePath = formatPath.split('obs.cn-east-3.myhuaweicloud.com:443/')[1];
                console.log(filePath);
                await obsUpload.getFileUrl(decodeURIComponent(filePath ? filePath : path));
                const resultPath = obsUpload.urlPath;
                console.log(resultPath);
                fileListInfo.value[eleIndex] = {};
                fileListInfo.value[eleIndex]['filePath'] = resultPath.value
                    .split(':443/')[1]
                    .split('?')[0];
                fileList.value[eleIndex] = {};
                fileList.value[eleIndex]['url'] = resultPath.value;
            });
        console.log(fileList);
    };
    defineExpose({
        getData,
        updateFileData,
    });
</script>
