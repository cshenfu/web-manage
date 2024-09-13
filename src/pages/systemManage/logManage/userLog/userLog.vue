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
const route = useRoute();
const router = useRouter();
const userLogRef = ref({})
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
            createStartTime: val.dateTime ? val.dateTime[0] : '',
            createEndTime: val.dateTime ? val.dateTime[1] : '',
            areaCode: val.areaCode?val.areaCode[val.areaCode.length - 1] :'',
            pageNo: page.value.pageNo,
            pageSize: page.value.pageSize,
            isFreeze: props.activeKey == -1? '': props.activeKey
        }
        data.dateTime = undefined
        let res = await getCompanyPage(data)
        if(res.code == 200) {
            dataList.value = res.data?.list.map((item,index)=> {
               return {
                    ...item,
                    'companyTypeName':filterData(item.companyType,COMPANY_TYPE_OPTIONS),
                    'useTypeName':filterData(item.useType,USE_TYPE_OPTIONS),
                    'companyLevelName':filterData(item.companyLevel,COMPANY_LEVEL_OPTIONS),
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
     // 表格
     const getRowData = (row) =>{
        console.log('点击行',row);
        router.push({
            path: '/user/userDetail',
            query: {
                id: row.companyId
            }
        })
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