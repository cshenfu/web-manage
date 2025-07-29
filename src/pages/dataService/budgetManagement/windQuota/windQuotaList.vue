<template>
  <div class="wind-qouta-list">
    <table-list
        :loading="loading"
        :tableData="dataList"
        :tableColumn="WIND_BUDGET_HEADER"
        :page="page"
          @changePage="changePage"
    >
        <template #operation="{ record }">
            <div class="operation-btn">
                <span class="operation-btn-item" @click.stop="edit(record)">单价库管理</span>
                <span class="operation-btn-item" @click.stop="check(record)">查看</span>
            </div>
        </template>
    </table-list>
    <!-- <test-value></test-value> -->
    <!-- <test></test> -->
  </div>
</template>

<script setup>
import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import tableList from '@/components/tableList/TableList.vue';
import dayjs from 'dayjs';
import { WIND_BUDGET_HEADER} from '../budget'
import { getQuotaCatalogList} from '@/api/modules/sourceData/budgetManagement'
import test from '../components/test.vue';
const router = useRouter();
const page = ref({
    pageNo: 1,
    pageSize: 10,
    total: 0,
});
const loading = ref(false);
const dataList = ref([]);
const getData =async ()=> {
    loading.value = true;
    let {pageNo,pageSize} = page.value;
    let data = {
        pageNo,
        pageSize,
        quotaProjectType:1
    }
    try{
        const res =await getQuotaCatalogList(data)
        if(res.code ==200&&res.data?.list){
            dataList.value = res.data.list;
            page.value.total = res.data.total
        }else {
            dataList.value = [];
            page.value.total = 0
        }
        loading.value = false
    }
    catch(err) {
        console.log('报错',err);
        
    }
}
const changePage = (val) => {
        page.value.pageNo = val.page;
        page.value.pageSize = val.pageSize;
        getData();
    };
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
    getData();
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