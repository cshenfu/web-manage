<template>
    <div class="wind-tower-list">
        <wind-tower-list-search-bar
            ref="windTowerListRef"
            @handleSearch="handleSearch"
            @resetSearch="resetSearch"
            @getModeType="getModeType"
        />
        <table-list
            class="user-table"
            :loading="loading"
            :tableData="data"
            :tableColumn="WIND_TOWER_TABLE_LIST_CLOUMN"
            :page="page"
            @getRowData="getRowData"
            @changePage="changePage"
        >
            <template #value3="record">
                <div class="associated-num has-bind-clor">
                    <span v-if="record.value3.length <= 1">{{ record.value3[0] }}</span>
                    <template v-if="record.value3.length > 1">
                        <a-popover title="">
                            <template #content>
                                <p v-for="(item, index) in record.value3" :key="index">{{
                                    item
                                }}</p>
                            </template>
                            <span>{{ record.value3[0] }}...共{{ record.value3.length }}个</span>
                        </a-popover>
                    </template>
                </div>
            </template>
            <template #value5="record">
                <template v-if="activeKey == 1">
                    <div :key="activeKey" class="status-tag pending-icon" v-if="record.value5 == 1"
                        >已完成</div
                    >
                    <div :key="activeKey" class="status-tag finish-icon" v-if="record.value5 == 2"
                        >解析失败</div
                    >
                    <div :key="activeKey" class="status-tag bind-icon" v-if="record.value5 == 4"
                        >系统解析</div
                    >
                </template>
                <template v-if="activeKey == 2">
                    <div :key="activeKey" class="status-tag pending-icon" v-if="record.value5 == 1"
                        >已开放</div
                    >
                    <div :key="activeKey" class="status-tag finish-icon" v-if="record.value5 == 2"
                        >已禁用</div
                    >
                </template>
            </template>
            <template #value6="record">
                <iconpark-icon :name="record.value6 == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #value7="record">
                <iconpark-icon :name="record.value7 == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #value8="record">
                <iconpark-icon :name="record.value8 == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #value9="record">
                <iconpark-icon :name="record.value9 == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #value10="record">
                <iconpark-icon :name="record.value10 == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #value11="record">
                <iconpark-icon :name="record.value11 == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #value12="record">
                <iconpark-icon :name="record.value12 == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #value13="record">
                <iconpark-icon :name="record.value13 == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #operation="record">
                <div class="operation-btn">
                    <template v-if="activeKey == 1">
                        <span class="operation-btn-item" @click.stop="editFile(record)">{{
                            record.value5 == 1 ? '核对' : '编辑'
                        }}</span>
                        <span class="operation-btn-item" @click.stop="deleteFile(record)"
                            >删除</span
                        >
                    </template>
                    <template v-if="activeKey == 2">
                        <span class="operation-btn-item" @click.stop="editFile(record)">编辑</span>
                        <span class="operation-btn-item" @click.stop="deleteFile(record)"
                            >删除</span
                        >
                        <span class="operation-btn-item" @click.stop="disableFile(record)"
                            >禁用</span
                        >
                        <span class="operation-btn-item" @click.stop="openFile(record)"
                            >置为开放</span
                        >
                    </template>
                </div>
            </template>
        </table-list>
    </div>
</template>

<script setup>
    import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
    import { useRoute, useRouter } from 'vue-router';
    import WindTowerListSearchBar from './WindTowerListSearchBar.vue';
    import TableList from '../../../../components/tableList/TableList.vue';
    import {WIND_TOWER_TABLE_LIST_CLOUMN} from '../windTower'
    const props = defineProps({
        activeKey: {
            type: Number,
            default: 1,
        },
    })
    const windTowerListRef = ref(null);
    const loading = ref(false);
    const router = useRouter();
    const modeType = ref('a');
    const data = [
        {
            value1: 'FDL0767899',
            value2: '毕节市织金县风电场工程',
            value3: ['FD00767899'],
            value4: '1',
            value5: '1',
            value6: '1',
            value7: '2',
            value8: '1',
            value9: '1',
            value10: '1',
            value11: '2',
            value12: '1',
            value13: '2023-11-18 09:00',
        },
        {
            status: 1,
            value1: 'FDL0767899',
            value2: '毕节市织金县风电场工程',
            value3: ['FD00767899', 'FD00767899'],
            value4: '2',
            value5: '2',
            value6: '1',
            value7: '2',
            value8: '1',
            value9: '1',
            value10: '1',
            value11: '2',
            value12: '1',
            value13: '2023-11-18 09:00',
        },
        {
            value1: 'FDL0767899',
            value2: '毕节市织金县风电场工程',
            value3: ['FD00767899', 'FD00767899'],
            value4: '3',
            value5: '3',
            value6: '1',
            value7: '2',
            value8: '1',
            value9: '1',
            value10: '1',
            value11: '2',
            value12: '1',
            value13: '2023-11-18 09:00',
        },
        {
            value1: 'FDL0767899',
            value2: '毕节市织金县风电场工程',
            value3: ['FD00767899', 'FD00767899'],
            value4: '4',
            value5: '4',
            value6: '1',
            value7: '2',
            value8: '1',
            value9: '1',
            value10: '1',
            value11: '2',
            value12: '1',
            value13: '2023-11-18 09:00',
        },
        {
            value1: 'FDL0767899',
            value2: '毕节市织金县风电场工程',
            value3: ['FD00767899', 'FD00767899'],
            value4: '5',
            value5: '5',
            value6: '1',
            value7: '2',
            value8: '1',
            value9: '1',
            value10: '1',
            value11: '2',
            value12: '1',
            value13: '2023-11-18 09:00',
        },
    ];
    const page = ref({
        current: 1,
        size: 10,
        totalNum: 10000,
    });
    // 搜索
    const handleSearch = (val) => {
        console.log('搜索', val, page.value);
        getTableData(val);
    };
    // 重置
    const resetSearch = (val) => {
        page.value.current = 1;
        page.value.size = 10;
        handleSearch(val);
    };
    // 获取表格数据
    const getTableData = (val) => {
        console.log('请求是数据', val);
    };
    // 表格
    const getRowData = (row) => {
        router.push({
            path: '/currentPower/detail',
            query: {
                id: row.value1,
            },
        });
        console.log('点击行', row);
    };
    // 获取页面分页
    const changePage = (val) => {
        page.value.current = val.page;
        page.value.size = val.pageSize;
        getTableData(powerListRef.value.searchKey);
    };
    const getModeType = (val) => {
        modeType.value = val;
        console.log('获取模式类型', val);
    };
</script>
<style scoped lang="less"></style>
