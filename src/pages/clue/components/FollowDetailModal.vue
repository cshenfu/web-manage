<template>
    <div class="tips-modal-content">
        <a-modal 
            v-model:open="open"
            @ok="handleOk(true)"
            class="tips-modal" 
            :width="width"
            :height="'400px'"
        >
            <template #title>
                {{ tipTitle }}
            </template>
            <table-list
                class="user-table"
                :loading="loading"
                :tableData="dataList" 
                :tableColumn="CLUE_FOLLOW_TABLE_LIST_CLOUMN"
                :isShowPage="false"
            >
            <template #filePath="{record}">
                
                <a-image
                    v-if="record.filePath"
                    :width="50"
                    :height="50"
                    :src="record.filePath"
                />
            </template>
            <template #fellowStatusStr="{record}">
                <div class="status-tag" :class="record.fellowStatus ==1?'wait-icon':record.fellowStatus ==2?'finish-icon':'invalid-icon'" >{{ record.fellowStatusStr }}</div>
            </template>
            <template #remark="{record}">
                <a-popover overlay-class-name="name-popover-self">
                    <template #content>
                        {{ record.remark }}
                    </template>
                    <div class="ellipsis-text-name">{{ record.remark }}</div>
                </a-popover>
            </template>
            </table-list>
            <template #footer>
            </template>
        </a-modal>
    </div>
</template>

<script setup>
import { ref, reactive, toRefs, onBeforeMount, onMounted, watch, computed } from 'vue';

import {CLUE_FOLLOW_TABLE_LIST_CLOUMN} from '../clue'
import TableList from '@/components/tableList/TableList.vue';
import {getCustomerPotentialFellowByPotentialId} from '@/api/modules/clue'
import dayjs from 'dayjs';
const props = defineProps({
    width:{
        type:String,
        default:'900px'
    },
    tipTitle:{
        type:String,
    },
    openTipsModal: {
        type: Boolean,
        default: false,
    },
    baseData: {
        type: Object
    }
})

const emit = defineEmits(['update:openTipsModal'])
const loading =ref(false)
const dataList = ref([])
// 获取列表
const getTableData = async () => {
    let params = {
        potentialId: props.baseData.id,
    }
    try {
        let res = await getCustomerPotentialFellowByPotentialId(params)
        if(res.data) {
            console.log('res',res);
            dataList.value = res.data.map((item,index)=> {
                return {
                    ...item,
                    'createTime':dayjs(item.createTime).format('YYYY-MM-DD HH:mm:ss')
                }
            })
            console.log('我就是看看',dataList.value);
        }else {
            dataList.value = []
        }
        console.log('我就是看看22222',dataList.value);
        
    }catch(errr) {

    }
}
// 关闭
// const handleOk = (val) => {
//     emit('update:openTipsModal',false)
// }
const open = computed({
  get() {
    return props.openTipsModal
  },
  set(value) {
    emit('update:openTipsModal',false)
  }
})

watch(()=>props.openTipsModal,(nl,ol)=>{
    if(nl){
        console.log('观察数据',nl);
        getTableData()
    }

  },{deep:true,immediate:true})
</script>
<style scoped lang='scss'>
@import '../clue.scss';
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


</style>