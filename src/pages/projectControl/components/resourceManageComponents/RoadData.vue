<template>
    <div class="road-data-template">
        <p class="desc-message">说明：未调整的数据，将按照元数据进行使用计算</p>
        <header class="resource-management-header">新建道路</header>
        <TableList
            :tableData="newRoadDataList"
            :bordered="true"
            :isShowPage="false"
            :tableColumn="ENGINEERING_CLOUMN"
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
        <header class="resource-management-header">场内道路</header>
        <TableList
            :tableData="newRoadDataList"
            :bordered="true"
            :isShowPage="false"
            :tableColumn="ENGINEERING_CLOUMN"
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
        <header class="resource-management-header">扩建道路</header>
        <TableList
            :tableData="newRoadDataList"
            :bordered="true"
            :isShowPage="false"
            :tableColumn="ENGINEERING_CLOUMN"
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
<script setup>
    import { ref } from 'vue';
    import TableList from '@/components/tableList/TableList.vue';
    import { ENGINEERING_CLOUMN } from './RoadData.js';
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
<style scoped lang="scss">
    @import './ResourceManage.scss';
</style>
