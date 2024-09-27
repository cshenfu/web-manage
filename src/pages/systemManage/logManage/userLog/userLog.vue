<template>
  <div  class="user-log">
    <user-log-search-bar ref="userLogRef" @handleSearch="handleSearch" @resetSearch="resetSearch"></user-log-search-bar>
    <table-list
            class="user-table"
            :loading="loading"
            :tableData="dataList" 
            :tableColumn="USER_LOG_TABLE_LIST_CLOUMN"
            :page="page"
            @changePage="changePage"
        >
            <template #customerNameAndphoneNum="{record}">
            {{ record.customerName}}/{{ record.phoneNum }}
            </template>
            <template #companyName="{record}">
                <a-popover overlay-class-name="name-popover-self">
                    <template #content>
                        {{ record.companyName }}
                    </template>
                    <div class="ellipsis-text-name">{{ record.companyName }}</div>
                </a-popover>
            </template>
            <template #companyProfile="{record}">
                <a-popover overlay-class-name="name-popover-self">
                    <template #content>
                        {{ record.companyProfile }}
                    </template>
                    <div class="ellipsis-text-name">{{ record.companyProfile }}</div>
                </a-popover>
            </template>
    </table-list>
  </div>
</template>

<script setup>
import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import UserLogSearchBar from './components/UserLogSearchBar.vue';
import {USER_LOG_TABLE_LIST_CLOUMN} from './log'
import TableList from '@/components/tableList/TableList.vue';
import {getPageLogList}  from '@/api/modules/logManage'
import dayjs from "dayjs";
const route = useRoute();
const router = useRouter();
const userLogRef = ref(null)
const loading = ref(false)
const dataList = ref([])
const page= ref({
    pageNo: 1,
    pageSize: 10,
    total: 0
})
    // 搜索
    const handleSearch = (val) => {
        page.value.pageNo = 1;
        getTableData(val)
    }
    // 重置
    const resetSearch = (val) => {
        page.value.pageSize = 10;
        handleSearch(val);
    }
    // 获取表格数据
    const getTableData = async(val) => {
        let data = {
            ...val,
            startTime: val.dateTime ? val.dateTime[0] : '',
            endTime: val.dateTime ? val.dateTime[1] : '',
            pageNo: page.value.pageNo,
            pageSize: page.value.pageSize,
        }
        data.dateTime = undefined
        let res = await getPageLogList(data)
        if(res.code == 200) {
            dataList.value = res.data?.list.map((item,index)=> {
               return {
                    ...item,
                    'createTime':dayjs(item.createTime).format('YYYY-MM-DD HH:mm:ss'),
               }
            })
            page.value.total = res.data?.total;
        }else {
            dataList.value = []
            page.value.total = 0
        }
        loading.value = false
    }
    // 获取页面分页
    const changePage =(val)=>{
        page.value.pageNo = val.page;
        page.value.pageSize = val.pageSize;
        getTableData(userLogRef.value.searchKey)
    }
onBeforeMount(() => {
})
onMounted(() => {
    getTableData(userLogRef.value.searchKey)
})

</script>
<style scoped lang='scss'>
.user-log{
    height: calc(100vh - 106px);
    background-color: #fff;
    padding: 16px 24px ;
    position: relative;
}
</style>