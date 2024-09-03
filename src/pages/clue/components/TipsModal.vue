<template>
    <div class="tips-modal-content">
        <a-modal
            :maskClosable="false"
            v-model:open="open"
            @ok="handleOk(true)"
            class="tips-modal" 
            :width="width"  
            :getContainer="getContainer">
                <template #title>
                    <template v-if="$slots.customTitle">
                        <slot name="customTitle"></slot>
                    </template>
                    <div class="modal-title-content" v-else>
                        <iconpark-icon name="jinggao" size="22" :class="tipTypes[tipType]"></iconpark-icon>
                        <span class="modal-title">{{ title }}</span>
                    </div>
                </template>
                <slot name="contentBody" v-if="$slots.contentBody"></slot>                    
                <a-form
                    :colon="false"
                    v-if="showForm"
                    class="tuning-form"
                    ref="tuningFormRef"
                    :model="formState"
                >
                    <a-form-item
                        label="状态"
                        name="fellowStatus"
                        :rules="[{ required: true, message: '请选择状态', trigger: 'blur'}]"
                        >
                        <a-radio-group v-model:value="formState.fellowStatus" :options="INFO_STATUS" /> 
                        <!-- <select-search :allowClear="false" placeholder="省市区"
                            v-model:selectValue="formState.fellowStatus" :options="INFO_STATUS"
                        >
                        </select-search> -->
                    </a-form-item>
                    <a-form-item
                        label="备注"
                        name="remark"
                        :rules="[{ required: true, message: '请输入备注', trigger: 'blur'}]"
                        >
                            <a-textarea
                                v-model:value="formState.remark"
                                placeholder="请输入备注"
                            />
                    </a-form-item>
                    <a-form-item
                        class="tip-form-item"
                        label="附件"
                        name="annex"
                        style="margin-left: -10px"
                        >
                        <Upload
                            :defaultFiles="formState.annex"
                            :fileTypes="fileTypes" 
                            :fileSize="50"
                            :maxCount="1"
                            fileTypeMessage="目前支持 JPG、PNG、PDF格式"
                            fileSizeMessage="文件最大50M"
                            @upFileList="getUploadFile"
                            >
                            <template #tip>
                                <div class="tip">JPG、PNG、PDF格式<br/>
                                    上限1个，单个文件最大50M
                                </div>
                            </template>
                        </Upload>
                    </a-form-item>
                </a-form>
                <template #footer>
                    <div class="footer-content">
                        <div class="footer-btn-cancel" :disabled="isFinishDisabled" v-show="props.cancelKey"  @click="handleOk(false)">{{ cancelText }}</div>
                        <div class="footer-btn-ok" :class="btnClassName" @click="handleOk(true)">{{ okText }}</div>
                    </div>
            </template>
        </a-modal>
    </div>
</template>

<script setup>
import { ref, reactive, toRefs, onBeforeMount, onMounted, watch, computed } from 'vue';
import Upload from '@/components/upload/Upload.vue'
import SelectSearch from '@/components/selectSearch/SelectSearch.vue';
import {INFO_STATUS} from '../clue'
const props = defineProps({
    width:{
        type:String,
        default:'418px'
    },
    title:{
        type:String,
    },
    openTipsModal: {
        type: Boolean,
        default: false,
    },
    tipType:{
        type: String,
        default: 'danger'
    },
    cancelKey: {
        type: Boolean,
        default: true
    },
    cancelText: {
        type: String,
        default: '取消'
    },
    okText: {
        type: String,
        default: '确定'
    },
    showForm:{
        type: Boolean,
        default: false,
    },
    baseData: {
        type: Object,
    }
})
const open = computed({
  get() {
    return props.openTipsModal
  },
  set(value) {
    emit('handleChangeFileModal',value)
  }
})
const isFinishDisabled = ref(false)
const  tipTypes = {
    'success':'success',
    'danger':'danger',
    'normal':'normal'
}
const fileTypes = "jpg,jpeg,png,pdf"
const tuningFormRef = ref(null)
const formState = ref({
    fellowStatus: null,
    remark:'',
    annex:[]
})
const getUploadFile = (val)=> {
    formState.value.annex = [val]
}

const btnClassName = computed(()=>{
    let result = tipTypes[props.tipType] ==='success' ? 
    'footer-btn-success' : tipTypes[props.tipType] ==='danger'?
    'footer-btn-danger':'footer-btn-normal'
    return result
})
const emit = defineEmits(['handleChangeFileModal'])
// 校验数据
const onFormSubmit =(val) => {
    let falg = false;
    tuningFormRef.value.validate().then((res) => {
        falg = true;
        let result = {
                val:val,
                formState:{...formState.value}
            }
            emit('handleChangeFileModal',result)
            handleCancelRest()
    }).catch(error => {
        console.log('error',error);
        falg = false;
        
    });
    return falg;
};
// 关闭
const handleOk = (val) => {    
    if(props.showForm) {
        if(val){
            onFormSubmit(val)
        }else{
            handleCancelRest()
            emit('handleChangeFileModal',val)
        }
    }else {
        emit('handleChangeFileModal',val)
    }

}
const handleCancelRest = () => {
    tuningFormRef.value.resetFields();
    formState.value.fellowStatus = null;   
}
const  getContainer = ()=> {
    return document.querySelector(".tips-modal-content");
  }
  onBeforeMount(()=> {
    formState.value.fellowStatus = props.baseData.infoStatus
  })
</script>
<style scoped lang='scss'>
.tips-modal-content {
    :deep(.ant-modal-body){

        .modalTip {
            font-size: 14px;
            color: #363B4D;
            line-height: 26px;
            margin: 16px 0 0 16px;
        }
    }
}
.tips-modal {

    .modal-title-content{
        display: flex;
        align-items: center;
        .modal-title {
            font-size: 16px;
            font-weight: 500;
            color: #070D2F;
            line-height: 16px;
            margin-left: 8px;
        }
        .success {
            color: #036B64;
        }
        .danger{
            color: #FC5F55;
        }
        .normal {
            color: #FF8411;
        }

    }
    .tuning-form {
        margin-top: 20px;
    }
    .tip-form-item {
        margin-left: 10px;
    }
    .footer-content {
        display: flex;
        justify-content: flex-end;
        line-height: 32px;
        font-size: 14px;
        text-align: center;
    }
    .footer-btn-cancel {
        width: 60px;
        height: 32px;
        background: #FFFFFF;
        border-radius: 4px;
        border: 1px solid #D2D5E1;
        color: #363B4D;
        cursor: pointer;

    }
    .footer-btn-ok{
        width: 88px;
        height: 32px;
        border-radius: 4px;
        font-size: 14px;
        margin-left: 16px;
        cursor: pointer;
    }
    .footer-btn-success {
        background: #036B64;
        color: #fff;
    }
    .footer-btn-danger {
        background: #FC5F55;
        color: #fff;
    }
    .footer-btn-normal {
        background: #FF8411;
        color: #fff;
    }
    .footer-btn-red {
        background: #FC5F55;
        color: #fff;
    }
    

}

</style>