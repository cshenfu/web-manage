<template>
    <div class="allencrypt-list-component">
        <SearchBar @handleSearch="handleSearch">
            <a-input style="width: 220px;" placeholder="设备编码" v-model="searchInfo.deviceCode">
                <template #addonAfter>
                    <iconpark-icon name="sousuo"></iconpark-icon>
                </template>
            </a-input>
        </SearchBar>
        <TableList
            @changePage="tableLogChangePage"
            class="table-common table-account"
            :page="tablePageEncrypt"
            :tableData="tableDataEncrypt"
            :tableColumn="tableColumnEncrypt"
        >
            <template #state="record">
                <span>{{ record['state'] == 1 ? '已绑定' : '未绑定' }}</span>
            </template>
            <template #operation="record">
                <span class="handle-span" v-if="record['state'] == 2">删除</span>
                <span class="handle-span" v-else>置为停用</span>
            </template>
        </TableList>
    </div>
</template>
<script setup>
import { reactive } from 'vue';
import TableList from '../../../components/tableList/TableList.vue';
import SearchBar from '../../../components/searchBar/SearchBar.vue';
import {ENCRYPY_TABLE_LIST_CLOUMN} from './AllencryptList';
// 搜索常量
let searchInfo = reactive({});
// 搜索事件
const handleSearch = () => {
    console.log(searchInfo);
}
// 重置事件
const resetSearch = () => {
    searchInfo = {};
}
// 表格变量
// 表格表头
const tableColumnEncrypt = ENCRYPY_TABLE_LIST_CLOUMN;
// 表格数据
const tableDataEncrypt = reactive([{
    code: 'DG2949503',
    codeNumber: '349238845993',
    account: 'MC294993',
    state: 1,
    lastTime: '2023-09-09 19:00:00',
    createTime: '2023-09-09 19:00:00'
},{
    code: 'DG2949503',
    codeNumber: '349238845993',
    account: 'MC294993',
    state: 2,
    lastTime: '2023-09-09 19:00:00',
    createTime: '2023-09-09 19:00:00'
}]);
// 表格页码常量
const tablePageEncrypt = reactive({
    current: 1,
    size: 10,
    totalNum: 100
})
// 切换页码事件
const tableLogChangePage = (page) => {
    console.log(page);
}
</script>
<style scoped lang="scss">
$primary-color: #036B64;
.allencrypt-list-component{
    :deep(.ant-table-wrapper .ant-table:not(.ant-table-bordered) .ant-table-tbody >tr >td){
        font-size: 12px;
    }
    .handle-span{
        cursor: pointer;
        color: $primary-color;
    }
}

</style>