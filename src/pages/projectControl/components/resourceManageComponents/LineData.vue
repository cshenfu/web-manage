<template>
    <div class="road-data-template">
        <header class="resource-management-header">线路数据</header>
        <div>
            <p class="sub-title">>>>原数据：</p>
            <div class="origin-data-content">
                <p>线路铺设方式： 架空线路</p>
                <p>回路数： 2</p>
                <p>Ⅰ回集电线路连接： ZX05#、XZ06#，2台风机，输送容量12.5MW，架空线路长度约2.6km</p>
                <p>Ⅱ回集电线路连接： ZX05#、XZ06#，2台风机，输送容量12.5MW，架空线路长度约2.6km</p>
            </div>
            <p class="sub-title">>>>调整数据：</p>
            <div class="adjust-data-content">
                <!-- <p>
                    <span>线路铺设方式</span>
                    <a-select
                        v-model:value="layWay"
                        style="width: 215px"
                        placeholder="请选择"
                        :options="[
                            {
                                value: 1,
                                label: '架空线路',
                            },
                            {
                                value: 2,
                                label: '电缆铺设',
                            },
                        ]"
                        @change="handleChange"
                    ></a-select>
                </p> -->
                <p>
                    <span>回路数</span>
                    <a-input-number
                        :controls="false"
                        v-model:value="lineNumber"
                        @blur="lineNumberChangeEvent"
                        placeholder="请输入"
                        min="1"
                        max="10"
                        addon-after="回"
                    ></a-input-number>
                </p>
                <TableList
                    :tableData="lineListData"
                    :bordered="true"
                    :isShowPage="false"
                    :tableColumn="ADJUST_LINE_CLOUMN"
                >
                <template #fanNumber="{ record }">
                        <a-input
                            placeholder="请输入"
                            v-model:value="record['fanNumber']"
                            style="width: 100%; font-size: 12px"
                        ></a-input>
                    </template>
                    <template #value1="{ record }">
                        <a-input-number
                            placeholder="请输入"
                            v-model:value="record['value1']"
                            :controls="false"
                            style="width: 100%; font-size: 12px"
                        ></a-input-number>
                    </template>
                    <template #value2="{ record }">
                        <a-input
                            placeholder="请输入"
                            v-model:value="record['value2']"
                            style="width: 100%; font-size: 12px"
                        ></a-input>
                    </template>
                </TableList>
            </div>
        </div>
        <header class="resource-management-header">集电线路工程量表</header>
        <a-tabs v-model:activeKey="activeKey" type="card">
            <a-tab-pane key="1" tab="导、地线材料量表">
                <TableList
                    :tableData="newRoadDataList"
                    :bordered="true"
                    :isShowPage="false"
                    :tableColumn="LINE_MATERIAL_CLOUMN"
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
            <a-tab-pane key="2" tab="绝缘子、主要金具及其它材料量表">
                <TableList
                    :tableData="boxDataList"
                    :bordered="true"
                    :isShowPage="false"
                    :tableColumn="INSULATION_LINE_CLOUMN"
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
            <a-tab-pane key="3" tab="结构部分材料表">
                <TableList
                    :tableData="boosterDataList"
                    :bordered="true"
                    :isShowPage="false"
                    :tableColumn="STRUCTURE_MATERIAL_CLOUMN"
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
            <a-tab-pane key="4" tab="电缆土建量表">
                <TableList
                    :tableData="boosterDataList"
                    :bordered="true"
                    :isShowPage="false"
                    :tableColumn="CABLE_MATERIAL_CLOUMN"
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
    import {
        ADJUST_LINE_CLOUMN,
        LINE_MATERIAL_CLOUMN,
        INSULATION_LINE_CLOUMN,
        STRUCTURE_MATERIAL_CLOUMN,
        CABLE_MATERIAL_CLOUMN,
    } from './LineData.js';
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
    const lineNumber = ref('');
    const layWay = ref(null);
    const numberList = ['Ⅰ','Ⅱ','Ⅲ','Ⅳ','Ⅴ','Ⅵ','Ⅶ','Ⅷ','Ⅸ','Ⅹ'];
    const lineListData = ref([])
    const lineNumberChangeEvent = () => {
        if (!lineNumber.value) {
            return false;
        }
        if (lineListData.value.length < lineNumber.value) {
            for (let index = lineListData.value.length; index < lineNumber.value; index++) {
                const obj = {
                    number: numberList[index],
                    fanNumber: '',
                    value1: '',
                    value2: '',
                }
                lineListData.value.push(obj);
            }
        } else if (lineListData.value.length > lineNumber.value) {
            lineListData.value.splice(lineNumber.value)
        }
        
    }
</script>
<style scoped lang="scss">
    @import './ResourceManage.scss';
    .sub-title {
        font-weight: 500;
        font-size: 12px;
        margin-bottom: 8px;
    }
    .origin-data-content {
        background-color: #f7f7f8;
        padding: 8px 16px;
        color: #666;
        margin-bottom: 16px;
        p {
            margin: 8px 0;
            font-size: 12px;
        }
    }
    .adjust-data-content {
        background-color: #f7f7f8;
        padding: 8px 16px 16px 16px;
        color: #666;
        margin-bottom: 16px;
        p {
            margin: 8px 0;
            font-size: 12px;
            display: flex;
            align-items: center;
            span {
                flex: none;
                // width: 85px;
                // text-align: right;
                padding-right: 12px;
                color: #333;
            }
        }
    }
    :deep(.ant-table-header >table >thead>tr>th) {
        font-size: 12px;
    }
</style>
