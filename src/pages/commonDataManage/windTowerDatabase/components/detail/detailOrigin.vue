<template>
    <div class="detail-origin-components">
        <!-- 测风塔基础数据列表 -->
        <TableList
            :bordered="true"
            :isShowPage="false"
            :pagination="false"
            class="table-common table-account"
            :tableData="tableBaseData"
            :tableColumn="BASICS_DETAIL"
        >
            <template #value5="{record}">
                <div class="custom-cell" v-for="item in record['value5']"> 
                    <span>{{ item['num1'] }}</span>
                    <span>{{ item['num2'] }}</span>
                </div>
            </template>
        </TableList>
        <h4 class="table-title"> 数据实际情况 </h4>
        <!-- 测风塔数据实际情况 -->
        <a-table :pagination="false" :columns="ACTUAL_DETAIL" :data-source="tableActualData[0]['data']" bordered>
            <template #bodyCell="{ column, text, record }">
                <div class="custom-cell-center">{{ text }}</div>
            </template>
        </a-table>
    </div>
</template>
<script setup>
    import { BASICS_DETAIL } from './detailOrigin';
    import TableList from '../../../../../components/tableList/TableList.vue';
    import { reactive } from 'vue';
    const tableBaseData = reactive([
        {
            value1: '111',
            value2: 'sdjkdsj',
            value3: '111',
            value4: '111',
            value5: [
                {
                    num1: '90m',
                    num2: '风速、风向',
                },
                {
                    num1: '90m',
                    num2: '风速、风向',
                },
                {
                    num1: '90m',
                    num2: '风速、风向',
                },
                {
                    num1: '90m',
                    num2: '风速、风向',
                },
            ],
            value6: '111',
            value7: '111',
        },
    ]);

    const tableActualData = reactive([
        {
            data: [
                {
                    value1: 111,
                    value2: 112,
                    value3: 111,
                    value4: 111,
                    value5: 111,
                    value6: 111,
                    value7: 777,
                },
                {
                    value1: 111,
                    value2: 212,
                    value3: 111,
                    value4: 111,
                    value5: 111,
                    value6: 111,
                    value7: 777,
                },
                {
                    value1: 111,
                    value2: 312,
                    value3: 111,
                    value4: 111,
                    value5: 111,
                    value6: 111,
                    value7: 777,
                },
            ],
        },
    ]);
    const ACTUAL_DETAIL = [
        {
            title: '测风塔',
            dataIndex: 'value1',
            align: 'center',
            colSpan: 1,
            customCell: (_, index) => {
                // console.log(index);
                // console.log(_);
                if (index === 0) {
                    return {
                        rowSpan: tableActualData[0]['data'].length,
                    };
                } else {
                    return {
                        rowSpan: 0,
                    };
                }
            },
        },
        {
            title: '数据通道',
            dataIndex: 'value2',
            align: 'center',
        },
        {
            title: '理论个数',
            dataIndex: 'value3',
            align: 'center',
        },
        {
            title: '实测个数',
            dataIndex: 'value4',
            align: 'center',
        },
        {
            title: '缺测数据',
            dataIndex: 'value5',
            align: 'center',
        },
        {
            title: '不合理个数',
            dataIndex: 'value6',
            align: 'center',
        },
        {
            title: '有效数据完整率（%）',
            dataIndex: 'value7',
            align: 'center',
        },
    ];
</script>
<style scoped lang="scss">
    $primary-color: #036b64;
    .detail-origin-components {
        :deep(.ant-table-tbody > tr > td) {
            padding: 0;
        }
        .custom-cell {
            display: flex;
            > span {
                flex: 1;
                padding: 10px;
                border-right: 1px solid #e4e6ee;
                border-bottom: 1px solid #e4e6ee;
                &:last-child {
                    border-right: none;
                    padding-left: 16px;
                }
            }
            &:last-child {
                >span {
                    border-bottom: none;
                }
            }
        }
        .custom-cell-center {
            text-align: center;
            padding: 8px;
        }
        .table-title {
            color: #3d435d;
            position: relative;
            padding-left: 10px;
            padding: 16px 10px;
            &::after {
                content: '';
                width: 4px;
                height: 4px;
                background: $primary-color;
                border-radius: 100%;
                float: left;
                position: absolute;
                left: 0;
                top: 50%;
                margin-top: -2px;
            }
        }
    }
</style>
