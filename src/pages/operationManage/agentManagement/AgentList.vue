<template>
    <div class="agent-list">
        <div class="add-btn" @click="addAgent"><iconpark-icon name="xinzeng" size="12" class="add-icon"></iconpark-icon> 添加代理</div>
        <agent-list-search-bar ref="agentSearchRef" @handleSearch="handleSearch" @resetSearch="resetSearch"></agent-list-search-bar>
        <table-list
            class="user-table"
            :loading="loading"
            :tableData="dataList" 
            :tableColumn="AGENT_TABLE_LIST_CLOUMN"
            :page="page"
            @changePage="changePage"
        >
            <template #customerNameAndphoneNum="{record}">
            {{ record.contactName}}/{{ record.contactTel }}
            </template>
            <template #operation="{record}">
                <div class="operation-btn">
                    <span class="operation-btn-item" @click.stop="editFile(record)">编辑</span>
                    <span class="operation-btn-item" @click.stop="restSecretKey(record)">重置密钥</span>
                </div>
            </template>
        </table-list>
        <!-- 新增代理 -->
        <add-agent-modal @updateAgentList="handleSearch" v-if="openTipsManageModal" v-model:openTipsManageModal='openTipsManageModal' :selectDataId="selectData"></add-agent-modal>
    </div>
</template>

<script setup>
import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { message } from 'ant-design-vue';
import TableList from '@/components/tableList/TableList.vue';
import AgentListSearchBar from './components/AgentListSearchBar.vue'
import addAgentModal from './components/AddAgentModal.vue'
import {AGENT_TABLE_LIST_CLOUMN} from './agent'
import {getAgentList,resetSecret} from '@/api/modules/agentManagement/agentList'
import dayjs from 'dayjs';

const route = useRoute();
const router = useRouter();
const dataList = ref([])
const selectData = ref(null)
const page= ref({
    pageNo: 1,
    pageSize: 10,
    total: 0
})

const loading = ref(false)
const agentSearchRef = ref(null);
// 搜索
const handleSearch = (val) => {
    let data = val? val: agentSearchRef.value.searchKey
    page.value.pageNo = 1;
    selectData.value = null
    getTableData(data)
}
// 重置
const resetSearch = (val) => {
    page.value.pageSize = 10;
    handleSearch(val);
}
// 获取页面分页
const changePage =(val)=>{
    page.value.pageNo = val.page;
    page.value.pageSize = val.pageSize;
    getTableData(agentSearchRef.value.searchKey)
}
const getTableData = async(val) => {
        let data = {
            ...val,
            pageNo: page.value.pageNo,
            pageSize: page.value.pageSize,
        }
        let res = await getAgentList(data)
        if(res.code == 200) {
            dataList.value = res.data?.list.map((item,index)=> {
               return {
                    ...item,
                    'createTime':dayjs(item.createTime).format('YYYY-MM-DD HH:mm:ss'),
               }
            })
            page.value.total = res.data?.total;
            // console.log('获取数据',res.data);
        }else {
            dataList.value = []
            page.value.total = 0

        }
        loading.value = false
}
// 编辑
const editFile = (record) => {
    selectData.value = record.id
    openTipsManageModal.value= true
}
// 重置秘钥
const restSecretKey = async(key)=> {    
    try {
        let res = await resetSecret(key.id)
        if(res.data) {
            message.success('密钥重置成功')
        }
    } catch (error) {
        
    }
}

// 新增弹窗
const openTipsManageModal = ref(false)
// 新增代理
const addAgent = ()=> {
    openTipsManageModal.value= true
}
onBeforeMount(() => {
})
onMounted(() => {
    handleSearch(agentSearchRef.value.searchKey)
})
watchEffect(()=>{
})


</script>
<style scoped lang='scss'>
.agent-list {
    height: calc(100vh - 106px);
    background-color: #fff;
    padding: 24px ;
    position: relative;
}
</style>