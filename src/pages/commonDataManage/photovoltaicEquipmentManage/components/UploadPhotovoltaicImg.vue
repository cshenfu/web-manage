<template>
    <div class="import-file-modal">
        <tips-modal
            :width="'490px'"
            :showCancel="false"
            title="上传文件"
            :tipType="'success'"
            class="tip-content-modal"
            v-model:openTipsModal="openTipsImportFileModal"
            @handleChangeFileModal="handleChangeClose"
        >
            <template #customTitle>{{ tipTitle }}</template>
            <template #contentBody>
                <div class="tuning-tip">
                    <iconpark-icon name="jinggao" size="18" class="success"></iconpark-icon>
                    <span class="tuning-tip-title">支持上传图片格式jpg、png，不超过5M</span>
                </div>
                <a-form
                    ref="imgFormRef"
                    name="pvImageForm"
                    class="ant-advanced-search-form"
                    :model="formState"
                    autocomplete="off"
                    layout="vertical"
                    :rules="rules"
                >
                    <a-form-item  label="光伏件结构图">
                        <div class="flex-horizontal">
                            <uploadImg ref="uploadInverterImg" :maxFileLength="1"></uploadImg>
                        </div>
                    </a-form-item>
                    <a-form-item  label="组件特性曲线图">
                        <div class="flex-horizontal">
                            <uploadImg ref="uploadPhotovoltaicImg" :maxFileLength="1"></uploadImg>
                        </div>
                    </a-form-item>
                </a-form>
            </template>
            <template #footerSlot>
                <div class="footer-content">
                    <div class="footer-btn-ok"  @click="handleChangeClose(true)">上传</div>
                </div>
            </template>
        </tips-modal>
    </div>
</template>

<script setup>
    import { ref, reactive, toRefs, onBeforeMount, onMounted, watch, computed } from 'vue';
    import { useRoute, useRouter } from 'vue-router';
    import TipsModal from '@/components/tipsDialog/TipsModal.vue';
    import { message, Upload } from 'ant-design-vue';
    import uploadImg from '@/components/uploadImg/uploadImg.vue';
    import {uploadPvComponentImg,getPvComponentDetail} from '@/api/modules/commonDataManage'
    import {regexObsPath} from '@/utils/regular'
    import {ossClientInfo} from '@/assets/js/static.js';
    const props = defineProps({
        upLoadImgFlg: {
            type: Boolean,
            default: false,
        },
        chooseDataId: {
            type: Number,
        }
    });
    const emits = defineEmits(['update:upLoadImgFlg','updateList']);
    const openTipsImportFileModal = ref(props.upLoadImgFlg);
    const tipTitle = '上传图片';
    const imgFormRef = ref(null);
    const uploadPhotovoltaicImg = ref(null);
    const uploadInverterImg = ref(null); 
    const validateLogo = async (_rult, value) => {
        let data = _rult._selfType === 'photovoltaicImg'? uploadPhotovoltaicImg.value.getData() :uploadInverterImg.value.getData();
        let msg = _rult._selfType === 'photovoltaicImg'? '光伏组件结构图' :'组件特性曲线图';
        if (data.length) {
            console.log('校验数据',data);
            return Promise.resolve();
        } else {
            return Promise.reject(`请选择要上传的${msg}`);
        }
    };
    const isDisabled = computed(() => {
        return uploadPhotovoltaicImg.value.getData().length || uploadInverterImg.value.getData().length;
    })
    watch(
        () => props.upLoadImgFlg,
        (val) => {
            openTipsImportFileModal.value = val;
        },
    );
    const rules = {
        photovoltaicImg:[
        // validator: validateLogo
            { required: false,trigger: 'change',_selfType:'photovoltaicImg'},
        ],
        inverterImg:[
            { required: false,trigger: 'change',_selfType:'inverterImg'},
        ]
    }
    const formState =ref({
        photovoltaicImg:[],
        inverterImg:[],
    })
    const handleChangeClose = async (val) => {
        let componentCharacteristicCurveDiagram = uploadPhotovoltaicImg.value.getData()
        let structuralDiagramComponents = uploadInverterImg.value.getData()
        let cNewPath ,sNewPath
        if(componentCharacteristicCurveDiagram?.length > 0){
            let matchResult = componentCharacteristicCurveDiagram[0]['filePath'].match(regexObsPath);
            cNewPath = matchResult && matchResult[1];
             
        }
        if(structuralDiagramComponents?.length > 0){
            let matchResult = structuralDiagramComponents[0]['filePath'].match(regexObsPath);
            sNewPath = matchResult && matchResult[1];
             
        }
        try {
            let data = {
                id: props.chooseDataId,
                componentCharacteristicCurveDiagram:cNewPath || '',
                structuralDiagramComponents: sNewPath || '',
            }
            console.log('上传数据',data)
            let res = await uploadPvComponentImg(data)
            if(res.code ==200 && res.data ){
                if(val) {
                    message.success('上传成功！')
                }
                imgFormRef.value.clearValidate();
                emits('update:upLoadImgFlg',false);   
                emits('updateList');   
            }
        }catch(err){
            console.log('err',err)
        }
    };
    // 获取详情
    const getDetailInfo = async () => {
        try {
            let res  = await getPvComponentDetail(props.chooseDataId)
            if(res.code == 200){
                let cCompeleteUrl,sCompeleteUrl
                cCompeleteUrl = res.data.componentCharacteristicCurveDiagram?`https://${ossClientInfo.bucketname}.${ossClientInfo.endPointShort}${res.data.componentCharacteristicCurveDiagram}` :''
                sCompeleteUrl = res.data.structuralDiagramComponents?`https://${ossClientInfo.bucketname}.${ossClientInfo.endPointShort}${res.data.structuralDiagramComponents}` :''
                if(cCompeleteUrl){

                    uploadPhotovoltaicImg.value.updateFileData([cCompeleteUrl]);
                }
                if(sCompeleteUrl){
                    uploadInverterImg.value.updateFileData([sCompeleteUrl]);
                }
                
            }
        } catch (error) {
            
        }
    }
    
    onBeforeMount(async() => {
        await getDetailInfo()
        sessionStorage.setItem('obsPath', 'pv-moduleDevice/');
    });
    onMounted(() => {
        // Todo 需要回显原先数据的图片
        // uploadPhotovoltaicImg.value.updateFileData([res.data.logo]);
        // uploadInverterImg.value.updateFileData([res.data.logo]);
    });
    const downloadFile = (path) => {
        path && window.open(path);
    };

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
            line-height: 22px;
        }
    }
    .flex-horizontal {
        display: flex;
        align-items: center;
    }
    .footer-content {
        display: flex;
        justify-content: flex-end;
        line-height: 32px;
        font-size: 14px;
        text-align: center;
    }
    .footer-btn-ok {
        min-width: 88px;
        padding: 0 10px;
        height: 32px;
        border-radius: 4px;
        font-size: 14px;
        margin-left: 16px;
        cursor: pointer;
        background: #036b64;
        color: #fff;
    }
</style>
