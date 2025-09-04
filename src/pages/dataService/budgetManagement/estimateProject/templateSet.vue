<template>
    <div class="template-set">
        <div class="template-set-left">
            <ul class="template-set-left-ul">
                <li
                    :class="leftActive === item.value ? 'active' : ''"
                    v-for="item in LEFT_MENU"
                    :key="item.value"
                    @click="changeMenu(item)"
                    >{{ item.label }}</li
                >
            </ul>
        </div>
        <div class="template-set-right">
            <a-table
                :dataSource="data"
                :columns="computedColumns"
                bordered
                size="small"
                :pagination="false"
                :defaultExpandAllRows="true"
            >
                <template #headerCell="{ column }">
                    <p class="self_table_title">{{ column.title }}</p>
                </template>
                <template #bodyCell="{ column, record, index }">
                    <div class="cell-wrapper">
                        <a-input
                            v-if="column.type === 'input'"
                            :placeholder="column.placeholder"
                            v-model:value="record[column.dataIndex]"
                        />
                        <span v-else-if="column.type === 'text'">{{ record[column.dataIndex] }}</span>
                        <span v-else>{{ record[column.dataIndex] }}</span>
                    </div>
                </template>
            </a-table>
        </div>
    </div>
</template>

<script setup>
    import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
    import { useRoute, useRouter } from 'vue-router';
    import { CaretDownOutlined, CaretUpOutlined } from '@ant-design/icons-vue';
    import {
        CONSTRUCTION_AUXILIARY_WORKS,
        EQUIPMENT_AND_INSTALLATION_WORKS,
        OTHER_EXPENSES,
    } from '../budget';
    const route = useRoute();
    const router = useRouter();

    // 左侧菜单
    const LEFT_MENU = [
        {
            label: '施工辅助工程',
            value: 1,
            columns: [
                {
                    title: '编号',
                    dataIndex: 'serial',
                    width: '160px'
                },
                {
                    title: '名称',
                    dataIndex: 'age',
                    type: 'input',
                },
                {
                    title: '单位',
                    dataIndex: 'address',
                    type: 'input',
                },
                {
                    title: '数量',
                    dataIndex: 'operation',
                    type: 'input',
                },
                {
                    title: '单价/元',
                    dataIndex: 'operation',
                },
                {
                    title: '合计/万元',
                    dataIndex: 'operation',
                },
                {
                    title: '单价编号',
                    dataIndex: 'operation',
                },
                {
                    title: '定额编号',
                    dataIndex: 'operation',
                },
                {
                    title: '备注',
                    dataIndex: 'operation',
                },
                {
                    title: '标记',
                    dataIndex: 'operation',
                },
            ],
        },
        {
            label: '设备及安装工程',
            value: 2,
            columns: [
                {
                    title: '编号',
                    dataIndex: 'name',
                },
                {
                    title: '名称',
                    dataIndex: 'name',
                },
                {
                    title: '单位',
                    dataIndex: 'name',
                },
                {
                    title: '数量',
                    dataIndex: 'name',
                },
                {
                    title: '单价/元',
                    dataIndex: 'age',
                    children: [
                        {
                            title: '设备费',
                            dataIndex: 'x1',
                        },
                        {
                            title: '安装费',
                            dataIndex: 'x2',
                        },
                        {
                            title: '装置性材料费',
                            dataIndex: 'x3',
                        },
                        {
                            title: '甲供装置性材料费',
                            dataIndex: 'x4',
                        },
                        {
                            title: '单价编号',
                            dataIndex: 'x5',
                        },
                        {
                            title: '定额编号',
                            dataIndex: 'x6',
                        },
                    ],
                },
                {
                    title: '合计/万元',
                    dataIndex: 'age',
                    children: [
                        {
                            title: '设备费',
                            dataIndex: 'x7',
                        },
                        {
                            title: '安装费',
                            dataIndex: 'x8',
                        },
                        {
                            title: '装置性材料费',
                            dataIndex: 'x9',
                        },
                        {
                            title: '甲供装置性材料费',
                            dataIndex: 'x10',
                        },
                    ],
                },
                {
                    title: '合计/万元',
                    dataIndex: 'age',
                },
                {
                    title: '备注',
                    dataIndex: 'age',
                },
                {
                    title: '标记',
                    dataIndex: 'age',
                },
            ],
        },
        {
            label: '建筑工程',
            value: 3,
            columns: [
                {
                    title: '编号',
                    dataIndex: 'name',
                },
                {
                    title: '名称',
                    dataIndex: 'age',
                },
                {
                    title: '单位',
                    dataIndex: 'address',
                },
                {
                    title: '数量',
                    dataIndex: 'operation',
                },
                {
                    title: '单价/元',
                    dataIndex: 'operation',
                },
                {
                    title: '合计/万元',
                    dataIndex: 'operation',
                },
                {
                    title: '单价编号',
                    dataIndex: 'operation',
                },
                {
                    title: '定额编号',
                    dataIndex: 'operation',
                },
                {
                    title: '备注',
                    dataIndex: 'operation',
                },
                {
                    title: '标记',
                    dataIndex: 'operation',
                },
            ],
        },
        {
            label: '施工辅助工程',
            value: 4,
            columns: [
                {
                    title: '编号',
                    dataIndex: 'name',
                },
                {
                    title: '工程或费用名称',
                    dataIndex: 'age',
                },
                {
                    title: '单位',
                    dataIndex: 'address',
                },
                {
                    title: '计算方式',
                    dataIndex: 'operation',
                },
                {
                    title: '费率（%）/数量',
                    dataIndex: 'operation',
                },
                {
                    title: '计算基础（万元）/单价（元）',
                    dataIndex: 'operation',
                },
                {
                    title: '合计/万元',
                    dataIndex: 'operation',
                },
                {
                    title: '自动计算',
                    dataIndex: 'operation',
                },
                {
                    title: '增值税率（%）',
                    dataIndex: 'operation',
                },
                {
                    title: '备注',
                    dataIndex: 'operation',
                },
                {
                    title: '标记',
                    dataIndex: 'operation',
                },
            ],
        },
    ];
    // 左侧菜单选中
    const leftActive = ref(1);
    // 左侧菜单选择
    const changeMenu = (val) => {
        leftActive.value = val.value;
    };
    // 右侧表格数据
    const dataInfo = ref([]);
    const data = [
        {
            key: 1,
            name: 'John Brown sr.',
            age: 60,
            address: 'New York No. 1 Lake Park',
            children: [
                {
                    key: 11,
                    name: 'John Brown',
                    age: 42,
                    address: 'New York No. 2 Lake Park',
                },
                {
                    key: 12,
                    name: 'John Brown jr.',
                    age: 30,
                    address: 'New York No. 3 Lake Park',
                    children: [
                        {
                            key: 121,
                            name: 'Jimmy Brown',
                            age: 16,
                            address: 'New York No. 3 Lake Park',
                        },
                    ],
                },
                {
                    key: 13,
                    name: 'Jim Green sr.',
                    age: 72,
                    address: 'London No. 1 Lake Park',
                    children: [
                        {
                            key: 131,
                            name: 'Jim Green',
                            age: 42,
                            address: 'London No. 2 Lake Park',
                            children: [
                                {
                                    key: 1311,
                                    name: 'Jim Green jr.',
                                    age: 25,
                                    address: 'London No. 3 Lake Park',
                                },
                                {
                                    key: 1312,
                                    name: 'Jimmy Green sr.',
                                    age: 18,
                                    address: 'London No. 4 Lake Park',
                                },
                            ],
                        },
                    ],
                },
            ],
        },
        {
            key: 2,
            name: 'Joe Black',
            age: 32,
            address: 'Sidney No. 1 Lake Park',
        },
    ];
    const computedColumns = computed(() => {
        let result = LEFT_MENU.filter((m) => m.value === leftActive.value);
        return result[0].columns;
    });
    const addSerialNumbers = (nodes, parentSerial = '') => {
        if (!nodes || !nodes.length) return;

        for (let i = 0; i < nodes.length; i++) {
            const serial = parentSerial ? `${parentSerial}.${i + 1}` : `${i + 1}`;
            nodes[i].serial = serial;

            if (nodes[i].children && nodes[i].children.length) {
                addSerialNumbers(nodes[i].children, serial);
            }
        }
    };
    onBeforeMount(() => {});
    onMounted(() => {
        addSerialNumbers(data);
    });
</script>
<style scoped lang="scss">
    .template-set {
        display: flex;

        .template-set-left {
            width: 15%;
            background-color: #fff;
            padding: 24px;
            margin-right: 20px;

            .template-set-left-ul {
                li {
                    padding: 10px;
                    cursor: pointer;
                    margin-bottom: 10px;

                    &:hover {
                        background-color: #e5f0ef;
                        color: #036b64;
                    }
                }

                .active {
                    background-color: #e5f0ef;
                    color: #036b64;
                }
            }
        }

        .template-set-right {
            height: calc(100vh - 120px);
            flex: 1;
            background-color: #fff;
            padding: 24px;
        }
        :deep(.ant-table-row-expand-icon) {
            &::before {
                height: 0;
            }
        }
        :deep(.ant-table-row-expand-icon-expanded) {
            border: none;
            &::after {
                content: '';
                background: url(@/assets/img/right-icon.png) no-repeat;
                background-size: 100%;
                width: 10px;
                height: 10px;
                top: 2px;
                inset-inline-start: 3px;
            }
        }
        :deep(.ant-table-row-expand-icon-collapsed) {
            border: none;
            &::after {
                content: '';
                background: url(@/assets/img/right-icon.png) no-repeat;
                background-size: 100%;
                background-position: center;
                width: 10px;
                height: 10px;
                transform-origin: center;
                transform: rotate(0deg);
                inset-inline-start: 3px;
            }
        }
    }
</style>
