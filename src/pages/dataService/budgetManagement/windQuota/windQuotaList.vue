<template>
  <div class="wind-qouta-list">
    <table-list
        :loading="loading"
        :tableData="dataList"
        :tableColumn="WIND_BUDGET_HEADER"
        :isShowPage="false"
    >
        <template #operation="{ record }">
            <div class="operation-btn">
                <span class="operation-btn-item" @click.stop="edit(record)">单价库管理</span>
                <span class="operation-btn-item" @click.stop="check(record)">查看</span>
            </div>
        </template>
    </table-list>
  </div>
</template>

<script setup>
import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import tableList from '@/components/tableList/TableList.vue';
import dayjs from 'dayjs';
import { WIND_BUDGET_HEADER} from '../budget'
const router = useRouter();
const loading = ref(false);
const dataList = ref([{id:1}]);
// 单价库管理
const edit = (record) =>{
    router.push({
        path:'/windQuota/priceManagement',
        query: {
            id: record.id
        }

    })
    console.log(record)
}
// 查看
const check = (record) =>{
    console.log(record)
    router.push({
        path:'/windQuota/quotaDetailList',
        query: {
            id: record.id
        }
    })
}

onBeforeMount(() => {
})
onMounted(() => {
})
</script>
<style scoped lang='scss'>
.wind-qouta-list {
    background-color: #fff;
    padding: 24px 24px 16px 24px;
    position: relative;
    min-height: calc(100vh - 120px)
}
</style>