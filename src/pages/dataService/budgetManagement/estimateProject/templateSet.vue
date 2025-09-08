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
                :dataSource="tableData"
                :columns="computedColumns"
                bordered
                size="small"
                :pagination="false"
                :defaultExpandAllRows="true"
                :scroll="{ x: true }"
            >
                <template #headerCell="{ column }">
                    <p class="self_table_title">{{ column.title }}</p>
                </template>
                <template #bodyCell="{ column, record, index }">
                    <div class="cell-wrapper">
                        <template v-if="column.dataIndex == 'serial'">
                            <a-dropdown :trigger="['contextmenu']">
                                <div class="serial-number">
                                    {{ record[column.dataIndex] }}
                                </div>
                                <template #overlay>
                                    <a-menu>
                                        <a-menu-item key="addChild">
                                            <span @click.stop="handleMenuClick('addChild', record, index)"
                                                >添加子项</span
                                            >
                                        </a-menu-item>
                                        <a-menu-item key="addSibling">
                                            <span @click.stop="handleMenuClick('addSibling', record, index)"
                                                >添加平级项</span
                                            >
                                        </a-menu-item>
                                        <a-menu-item key="upItem">
                                            <span @click.stop="handleMenuClick('moveUp', record, index)">上移</span>
                                        </a-menu-item>
                                        <a-menu-item key="downItem">
                                            <span @click.stop="handleMenuClick('moveDown', record, index)">下移</span>
                                        </a-menu-item>
                                        <a-menu-item key="delItem">
                                            <span class="warning-item" @click.stop="handleMenuClick('delete', record, index)">删除</span>
                                        </a-menu-item>
                                        <p class="line-item"></p>
                                        <a-menu-item key="addPrice">
                                            <span>添加定额</span>
                                        </a-menu-item>
                                        <a-menu-item key="delPrice">
                                            <span class="warning-item">删除定额</span>
                                        </a-menu-item>
                                    </a-menu>
                                </template>
                            </a-dropdown>
                        </template>
                        <template v-else>
                            <template v-if="parseInt(record['serial']) == record['serial']">
                                --
                            </template>
                            <template v-else>
                                <a-input
                                    v-if="column.type === 'input'"
                                    :placeholder="column.placeholder"
                                    v-model:value="record[column.dataIndex]"
                                />
                                <span v-else-if="column.type === 'text'">{{
                                    record[column.dataIndex]
                                }}</span>
                                <span v-else>{{ record[column.dataIndex] }}</span>
                            </template>
                        </template>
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
    import treeDataOperator from '@/utils/handleTreeNodeData';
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
                    width: 210,
                },
                {
                    title: '名称',
                    dataIndex: 'age',
                    type: 'input',
                    width: 160,
                },
                {
                    title: '单位',
                    dataIndex: 'address',
                    type: 'input',
                    width: '160px',
                },
                {
                    title: '数量',
                    dataIndex: 'operation',
                    type: 'input',
                    width: '160px',
                },
                {
                    title: '单价/元',
                    dataIndex: 'operation',
                    width: '160px',
                },
                {
                    title: '合计/万元',
                    dataIndex: 'operation',
                    width: '160px',
                },
                {
                    title: '单价编号',
                    dataIndex: 'operation',
                    width: '160px',
                },
                {
                    title: '定额编号',
                    dataIndex: 'operation',
                    width: '160px',
                },
                {
                    title: '备注',
                    dataIndex: 'operation',
                    width: '160px',
                },
                {
                    title: '标记',
                    dataIndex: 'operation',
                    width: '120px',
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
    const tableData = ref([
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
    ]);
    const computedColumns = computed(() => {
        let result = LEFT_MENU.filter((m) => m.value === leftActive.value);
        return result[0].columns;
    });
    // 右键菜单相关
    const contextMenuStyle = ref({
        left: '0px',
        top: '0px',
    });
    const rightClick = (e) => {
        console.log(e);
    };

    const findNodePath = (nodes, serial, path = []) => {
        for (let i = 0; i < nodes.length; i++) {
            const node = nodes[i];
            if (node.serial === serial) {
                return [...path, i];
            }
            if (node.children) {
                const childPath = findNodePath(node.children, serial, [...path, i, 'children']);
                if (childPath) return childPath;
            }
        }
        return null;
    };
    // 根据路径获取节点
    const getNodeByPath = (nodes, path) => {
        let current = nodes;
        for (let i = 0; i < path.length; i++) {
            current = current[path[i]];
        }
        return current;
    };

    // 获取节点层级
    const getNodeLevel = (node) => {
        const path = findNodePath(treeData.value, node.serial);
        if (!path) return 0;
        return path.filter((item) => item !== 'children').length;
    };
    // 处理菜单点击
    const handleMenuClick = (key, data, index) => {
        console.log(key, data, index);
        let newNode = null;
        
        if (key === 'addChild' || key === 'addSibling') {
            newNode = { age: '新子节点' };
        }
        let newTableData = treeDataOperator(tableData.value, data['serial'], key, newNode);
        // 重新处理数据添加序号
        tableData.value = newTableData;
        addSerialNumbers(tableData.value);
    };
    // 给数据添加序号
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
        addSerialNumbers(tableData.value);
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
            margin-top: 9px;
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
        .serial-number {
            // background: red;
            height: 32px;
            line-height: 32px;
            cursor: pointer;
        }
    }
    :deep(.warning-item) {
        color: red;
    }
    :deep(.line-item) {
        border: 1px solid #dadada;
        margin: 8px 0;
        transform: scaleY(0.5);
    }
</style>
