<template>
    <!-- 土建数据 -->
    <div class="civil-engineering">
        <header class="resource-management-header">升压站面积</header>
        <TableList
            :tableData="dataList"
            :bordered="true"
            :isShowPage="false"
            :tableColumn="BOOSTER_STATION_CLOUMN"
        >
            <template #adjustNum="{ record }">
                <template v-if="record['name'] == '总面积'"> 自动计算 </template>
                <template v-else>
                    <a-input-number
                        placeholder="请输入"
                        v-model:value="record['adjustNum']"
                        :controls="false"
                        style="width: 100%; font-size: 12px"
                    ></a-input-number>
                </template>
            </template>
        </TableList>
        <header class="resource-management-header" style="margin-top: 24px">工程量表</header>
        <a-tabs v-model:activeKey="activeKey" type="card">
            <a-tab-pane key="1" tab="风机基础工程量表">
                <TableList
                    :tableData="fanDataList"
                    :bordered="true"
                    :isShowPage="false"
                    :tableColumn="ENGINEERING_CLOUMN"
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
            </a-tab-pane>
            <a-tab-pane key="2" tab="箱变基础工程量表">
                <TableList
                    :tableData="boxDataList"
                    :bordered="true"
                    :isShowPage="false"
                    :tableColumn="ENGINEERING_CLOUMN"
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
            </a-tab-pane>
            <a-tab-pane key="3" tab="升压站工程量表">
                <TableList
                    :tableData="boosterDataList"
                    :bordered="true"
                    :isShowPage="false"
                    :tableColumn="ENGINEERING_CLOUMN"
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
            </a-tab-pane>
        </a-tabs>
    </div>
</template>
<script setup>
    import { ref } from 'vue';
    import TableList from '@/components/tableList/TableList.vue';
    import { ENGINEERING_CLOUMN, BOOSTER_STATION_CLOUMN } from './CivilEngineering';
    const activeKey = ref('1');
    const dataList = ref([
        {
            name: '长',
            unit: 'm2',
            quality: 12,
            adjustNum: null,
            adjustRemark: null,
        },
        {
            name: '宽',
            unit: 'm2',
            quality: 12,
            adjustNum: null,
            adjustRemark: null,
        },
        {
            name: '总面积',
            unit: 'm2',
            quality: 12,
            adjustNum: null,
            adjustRemark: null,
        },
    ]);
    const fanDataList = ref([
        {
            number: '1.2',
            name: '长',
            unit: 'm2',
            quality: 12,
            adjustNum: null,
            adjustRemark: null,
        },
        {
            name: '宽',
            unit: 'm2',
            quality: 12,
            adjustNum: null,
            adjustRemark: null,
        },
        {
            name: '总长',
            unit: 'm2',
            quality: 12,
            adjustNum: null,
            adjustRemark: null,
        }
    ])
    const boxDataList = ref([
        {
            number: '1.1',
            name: '长',
            unit: 'm2',
            quality: 12,
            adjustNum: null,
            adjustRemark: null,
        },
        {
            name: '宽',
            unit: 'm2',
            quality: 12,
            adjustNum: null,
            adjustRemark: null,
        },
        {
            name: '总长',
            unit: 'm2',
            quality: 12,
            adjustNum: null,
            adjustRemark: null,
        }
    ])
    const boosterDataList = ref([
        {
            number: '1.3',
            name: '长',
            unit: 'm2',
            quality: 12,
            adjustNum: null,
            adjustRemark: null,
        },
        {
            name: '宽',
            unit: 'm2',
            quality: 12,
            adjustNum: null,
            adjustRemark: null,
        },
        {
            name: '总长',
            unit: 'm2',
            quality: 12,
            adjustNum: null,
            adjustRemark: null,
        }
    ])
</script>
<style scoped lang="scss">
    @import './ResourceManage.scss';
</style>
