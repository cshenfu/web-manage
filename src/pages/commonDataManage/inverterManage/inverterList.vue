<template>
  <div class="inverter-list">
    <inverter-list-search-bar @handleSearch="handleSearch"></inverter-list-search-bar>
    <table-list id="currentPowerTable" class="user-table" :loading="loading" :tableData="dataList"
        :tableColumn="INVERTER_TABLE_LIST_CLOUMN" :page="page" @getRowData="getRowData" @changePage="changePage">
    </table-list>
  </div>
</template>

<script setup>
import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import InverterListSearchBar from './components/InverterListSearchBar.vue'
import TableList from '@/components/tableList/TableList.vue';
import {INVERTER_TABLE_LIST_CLOUMN} from './inverter'
const route = useRoute();
const router = useRouter();
const dataList = ref([]);
const loading = ref(false);
const page = ref({
    pageNo: 1,
    pageSize: 10,
    total: 0,
});
// 表格
const getRowData = (row) => {
    router.push({
        // path: '/currentPower/detail',
        query: {
            id: row.id,
        },
    });
    console.log('点击行', row);
};
const handleSearch= (e) => {

}
// 获取页面分页
const changePage = (val) => {
    page.value.pageNo = val.page;
    page.value.pageSize = val.pageSize;
    getTableData(searchKey.value);
};
const getTableData =(val)=> {
    console.log('获取表格数据', val);
}
onBeforeMount(() => {
})
onMounted(() => {
})
</script>
<style scoped lang='scss'>
.inverter-list{
    background-color: #fff;
    padding: 32px 24px  16px 24px;
    position: relative;
    min-height: calc(100vh - 120px);
}
</style>