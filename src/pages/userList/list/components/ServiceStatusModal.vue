<template>
 <tips-modal :showForm="true"  tipType="danger" class="tip-content-modal" :okText="okText"  :openTipsModal.sync="openTipsModal" @handleChangeFileModal="handleOperationModal" :width="'490px'">
       <template #customTitle>{{ tipTitle }}</template>
       <template #contentBody>
            <div class="tuning-tip">
                <iconpark-icon name="jinggao" size="18" class="success"></iconpark-icon>
                <span class="tuning-tip-title">{{ contentTitle }}</span>
            </div>
       </template>
    </tips-modal>
</template>

<script setup>
import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
import TipsModal from './TipsModal.vue';
import { useRoute, useRouter } from 'vue-router';
const props = defineProps({
    openTipsModal: {
        type: Boolean,
        default: false
    },
    tipTitle: {
        type: String,
        default: ''
    },
    contentTitle: {
        type: String,
        default: ''
    },
    okText: {
        type: String,
        default: '确定'
    }
})
const emit = defineEmits(['getModalData'])
// 获取弹窗的内容
const handleOperationModal = (val)=> {
    emit('getModalData',val)
}
onBeforeMount(() => {
})
onMounted(() => {
})
watchEffect(()=>{
})

</script>
<style scoped lang='scss'>
   .tuning-tip {
        display: flex;
        align-items: flex-start;
        // width: 442px;
        // height: 42px;
        padding: 8px 0 5px 0;
        background: #FEF1DF;
        border-radius: 4px;
        padding-right: 26px;
        .success {
            color: #FE830F;
            margin:0 9px 0 12px;
        }
        .tuning-tip-title {
            font-size: 14px;
            color: #21263F;
            line-height: 20px;
        }
    }
</style>