<template>
    <div class="land-area-template">
        <header class="resource-management-header">永久用地</header>
        <TableList
            :tableData="newRoadDataList"
            :bordered="true"
            :isShowPage="false"
            :tableColumn="LAND_AREA_CLOUMN"
            style="margin-bottom: 12px;"
        >
            <template #adjustNum="{ record }">
                <a-input-number
                    placeholder="请输入"
                    v-model:value="record['adjustNum']"
                    :controls="false"
                    style="width: 100%; font-size: 12px"
                ></a-input-number>
            </template>
            <template #adjustRemark="{ record }">
                <a-input
                    placeholder="请输入"
                    v-model:value="record['adjustRemark']"
                    style="width: 100%; font-size: 12px"
                ></a-input>
            </template>
        </TableList>
        <header class="resource-management-header">长期租地</header>
        <TableList
            :tableData="newRoadDataList"
            :bordered="true"
            :isShowPage="false"
            :tableColumn="LAND_AREA_CLOUMN"
            style="margin-bottom: 12px;"
        >
            <template #adjustNum="{ record }">
                <a-input-number
                    placeholder="请输入"
                    v-model:value="record['adjustNum']"
                    :controls="false"
                    style="width: 100%; font-size: 12px"
                ></a-input-number>
            </template>
            <template #adjustRemark="{ record }">
                <a-input
                    placeholder="请输入"
                    v-model:value="record['adjustRemark']"
                    style="width: 100%; font-size: 12px"
                ></a-input>
            </template>
        </TableList>
        <header class="resource-management-header">临时用地</header>
        <TableList
            :tableData="newRoadDataList"
            :bordered="true"
            :isShowPage="false"
            :tableColumn="LAND_AREA_CLOUMN"
            style="margin-bottom: 12px;"
        >
            <template #adjustNum="{ record }">
                <a-input-number
                    placeholder="请输入"
                    v-model:value="record['adjustNum']"
                    :controls="false"
                    style="width: 100%; font-size: 12px"
                ></a-input-number>
            </template>
            <template #adjustRemark="{ record }">
                <a-input
                    placeholder="请输入"
                    v-model:value="record['adjustRemark']"
                    style="width: 100%; font-size: 12px"
                ></a-input>
            </template>
        </TableList>
    </div>
</template>
<style scoped lang="scss">
    @import './ResourceManage.scss';
</style>
<script setup>
    import { ref } from 'vue';
    import TableList from '@/components/tableList/TableList.vue';
    import {
        LAND_AREA_CLOUMN
    } from './LandArea.js';
    const activeKey = ref('1');
    const newRoadDataList = ref([
        {
            projectName: '新建道路',
            unit: 'm³',
            quality: 12,
            adjustNum: '',
            adjustRemark: '',
        },
    ]);
</script>
