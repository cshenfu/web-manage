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
            <a-button type="primary" class="fixed-btn" @click="saveTemplate">保存模板</a-button>
            <a-table
                :dataSource="tableData"
                :columns="computedColumns['columns']"
                bordered
                size="small"
                style="width: 100%"
                :defaultExpandAllRows="defaultExpandAllRows"
                :pagination="false"
                :scroll="{ x: 800, y: 670 }"
                :rowKey="'id'"
                :row-class-name="(_record, index) => (index % 2 === 1 ? 'table-striped' : null)"
            >
                <template #title>
                    <span style="color: #036b64; font-weight: 500; line-height: 2">{{
                        computedColumns['title']
                    }}</span>
                </template>
                <template #headerCell="{ column }">
                    <p class="self_table_title">{{ column.title }}</p>
                </template>
                <template #bodyCell="{ column, record, index }">
                    <div class="cell-wrapper">
                        <template v-if="column.dataIndex == 'serial'">
                            <a-dropdown :trigger="['contextmenu']">
                                <div class="serial-number serial-number-line">
                                    {{ record[column.dataIndex] }}
                                    <template v-for="item in record['tier']">
                                        <i
                                            v-if="item !== record['tier']"
                                            class="serial-number-dot"
                                            :style="{ left: (item + 1) * 18 + 'px' }"
                                        ></i>
                                    </template>
                                </div>
                                <template #overlay>
                                    <a-menu>
                                        <a-menu-item
                                            key="addChild"
                                            @click="handleMenuClick('addChild', record, index)"
                                        >
                                            <span>添加子项</span>
                                        </a-menu-item>
                                        <a-menu-item
                                            key="addSibling"
                                            @click="handleMenuClick('addSibling', record, index)"
                                        >
                                            <span>添加平级项</span>
                                        </a-menu-item>
                                        <a-menu-item
                                            key="upItem"
                                            @click="handleMenuClick('moveUp', record, index)"
                                        >
                                            <span>上移</span>
                                        </a-menu-item>
                                        <a-menu-item
                                            key="downItem"
                                            @click="handleMenuClick('moveDown', record, index)"
                                        >
                                            <span>下移</span>
                                        </a-menu-item>
                                        <a-menu-item
                                            key="delItem"
                                            @click="handleMenuClick('delete', record, index)"
                                        >
                                            <span class="warning-item">删除</span>
                                        </a-menu-item>
                                        <template v-if="leftActive !== 4">
                                            <a-menu-divider />
                                            <a-menu-item
                                                key="addPrice"
                                                @click="handleAddPrice(record, index)"
                                            >
                                                <span>添加定额</span>
                                            </a-menu-item>
                                            <a-menu-item
                                                key="delPrice"
                                                @click="handleDelPrice(record, index)"
                                            >
                                                <span class="warning-item">删除定额</span>
                                            </a-menu-item>
                                        </template>        
                                    </a-menu>
                                </template>
                            </a-dropdown>
                        </template>
                        <template v-else-if="column.dataIndex == 'price'">
                            <template v-if="record.isEdit">
                                <a-input
                                    v-model:value.trim="record.price"
                                    placeholder="请输入"
                                    style="width: 100%"
                                    @blur="record.isEdit = false"
                                ></a-input>
                            </template>
                            <template v-else-if="parseInt(record['serial']) == record['serial']">
                                <span style="color: #036b64">-- / --</span>
                            </template>
                            <template v-else>
                                <a-dropdown :trigger="['contextmenu']">
                                    <div
                                        class="serial-number"
                                        @dblclick="dblClickEvent(record, index)"
                                    >
                                        {{ record[column.dataIndex] }}
                                    </div>
                                    <template #overlay>
                                        <a-menu>
                                            <a-menu-item key="addChild">
                                                <span @click="handleAssociatedQuota(record, index)"
                                                    >关联定额自动计算</span
                                                >
                                            </a-menu-item>
                                        </a-menu>
                                    </template>
                                </a-dropdown>
                                <!-- <div class="serial-number" @dblclick="dblClickEvent(record, index)">
                                    {{ record[column.dataIndex] }}
                                </div>     -->
                            </template>
                        </template>
                        <template v-else-if="column.dataIndex == 'quota'">
                            <template v-if="record.quota && Array.isArray(record.quota)">
                                <div style="cursor: pointer" @click="openPriceModal(record)">
                                    <span v-for="(item, itemIndex) in record.quota">
                                        {{ item['quotaCode']
                                        }}{{ itemIndex < record.quota.length - 1 ? '，' : '' }}
                                    </span>
                                </div>
                            </template>
                        </template>
                        <template v-else>
                            <template v-if="parseInt(record['serial']) == record['serial']">
                                <template v-if="column.dataIndex == 'name'">
                                    <a-input v-model:value="record[column.dataIndex]"></a-input>
                                </template>
                                <template v-else>
                                    <span style="padding-left: 10px">-- / --</span>
                                </template>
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
            <a-drawer
                title="关联定额"
                :placement="'bottom'"
                :visible="visible"
                :get-container="false"
                :style="{ position: 'absolute' }"
                @close="visible = false"
            >
                <template #extra>
                    <a-button type="primary" @click="handleAddPrice(selectedData)"
                        >添加关联定额</a-button
                    >
                </template>
                <a-table
                    :columns="PRICECOLUMNS"
                    :dataSource="selectedData?.quota || []"
                    :pagination="false"
                    :row-class-name="(_record, index) => (index % 2 === 1 ? 'table-striped' : null)"
                >
                    <template #bodyCell="{ column, record, index }">
                        <template
                            v-if="
                                column.dataIndex == 'a' ||
                                column.dataIndex == 'b' ||
                                column.dataIndex == 'c'
                            "
                        >
                            <a-input-number
                                :controls="false"
                                :step="0.1"
                                style="color: #036b64"
                                v-model:value="record[column.dataIndex]"
                            ></a-input-number>
                        </template>
                        <template v-else>
                            <span
                                class="warning-item"
                                @click="handleDelPriceItem(record, index)"
                                v-if="column.dataIndex == 'd'"
                            >
                                移除
                            </span>
                            <span v-else>{{ record[column.dataIndex] }}</span>
                        </template>
                    </template>
                </a-table>
            </a-drawer>
        </div>
        <a-modal
            :maskClosable="false"
            v-model:open="addPriceVisible"
            :width="1000"
            title="添加定额"
            @ok="handleOk"
        >
            <template #footer>
                <a-button key="back" @click="addPriceVisible = false">取消</a-button>
                <a-button key="submit" type="primary" @click="replacehandleOk">确定</a-button>
            </template>
            <addPriceVue ref="addPriceRef"></addPriceVue>
        </a-modal>
        <a-modal :maskClosable="true" v-model:open="replacePriceVisible" title="选择替换项" :width="1000">
            <replacePrice ref="replacePriceRef"></replacePrice>
        </a-modal>
    </div>
</template>

<script setup>
    import { ref, onBeforeMount, onMounted, computed, createVNode } from 'vue';
    import { useRoute, useRouter } from 'vue-router';
    import { message, Modal } from 'ant-design-vue';
    import { treeDataOperator } from '@/utils/handleTreeNodeData';
    import addPriceVue from './addPrice.vue';
    import replacePrice from './replacePrice.vue';
    import {getConstructionServiceTree} from '@/api/modules/sourceData/estimateProject.js';
    import {
        CONSTRUCTION_AUXILIARY_WORKS,
        EQUIPMENT_AND_INSTALLATION_WORKS,
        OTHER_EXPENSES,
    } from '../budget';
    const route = useRoute();
    const router = useRouter();
    const addPriceVisible = ref(false);
    const replacePriceVisible = ref(false);
    const visible = ref(false);
    const defaultExpandAllRows = ref(true);
    const addPriceRef = ref(null);
    const replacePriceRef = ref(null);
    // 左侧菜单
    const LEFT_MENU = [
        {
            label: '施工辅助工程',
            value: 1,
            title: '一、施工辅助工程',
            columns: [
                {
                    title: '编号',
                    dataIndex: 'serial',
                    width: 180,
                },
                {
                    title: '名称',
                    dataIndex: 'name',
                    type: 'input',
                    width: 210,
                },
                {
                    title: '单位',
                    dataIndex: 'unit',
                    type: 'input',
                    width: '160px',
                },
                {
                    title: '数量',
                    dataIndex: 'quantity',
                    type: 'input',
                    width: '160px',
                },
                {
                    title: '单价/元',
                    dataIndex: 'price',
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
                    dataIndex: 'quota',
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
            title: '二、设备及安装工程',
            columns: [
                {
                    title: '编号',
                    dataIndex: 'serial',
                    width: 180,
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
            title: '三、建筑工程',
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
            title: '四、施工辅助工程',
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
    // 关联定额表头
    const PRICECOLUMNS = [
        {
            title: '定额编码',
            dataIndex: 'quotaCode',
            width: 130,
        },
        {
            title: '定额名称',
            dataIndex: 'quotaName',
        },
        {
            title: '单位',
            dataIndex: 'unit',
            width: 120,
        },
        {
            title: '数量',
            dataIndex: 'quantity',
            width: 120,
        },
        {
            title: '人工系数',
            dataIndex: 'a',
            width: 120,
        },
        {
            title: '材料系数',
            dataIndex: 'b',
            width: 120,
        },
        {
            title: '机械系数',
            dataIndex: 'c',
            width: 120,
        },
        {
            title: '操作',
            dataIndex: 'd',
            width: 120,
        },
    ];
    // 左侧菜单选中
    const leftActive = ref(1);
    // 左侧菜单选择
    const changeMenu = (val) => {
        console.log(val);
        leftActive.value = val.value;
        visible.value = false;
    };
    const tableHeadData = ref([]);
    // 右侧表格数据
    const tableData = ref([
        {
            key: 1,
            name: '施工供电工程',
            age: 60,
            address: 'New York No. 1 Lake Park',
            children: [
                {
                    key: 11,
                    name: '供电线路工程',
                    age: 42,
                    address: 'New York No. 2 Lake Park',
                },
                {
                    key: 12,
                    name: '供电设施工程',
                    age: 30,
                    address: 'New York No. 3 Lake Park',
                    children: [
                        {
                            key: 121,
                            name: 'Jimmy Brown',
                            age: 16,
                            address: 'New York No. 3 Lake Park',
                            price: 1000,
                            quotaCode: ['陆安1037', '陆安1038'],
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
    // 右侧操作数据
    const selectedData = ref(null);
    const computedColumns = computed(() => {
        let result = LEFT_MENU.filter((m) => m.value === leftActive.value);
        return result[0];
    });
    // 关联定额列表数据
    const priceTabelData = ref([
        {
            a: null,
            b: null,
            c: null,
        },
    ]);
    // 定额双击
    const dblClickEvent = (record, index) => {
        selectedData.value = record;
        console.log(record, index);
        // if (record.price) {
        Modal.confirm({
            title: '提示',
            content: createVNode(
                'div',
                {
                    style: '',
                },
                '手动调整安装费将清除该费用项所有的定额，确定改为手动调整么',
            ),
            onOk() {
                console.log('OK');
                selectedData.value.isEdit = true;
            },
            onCancel() {
                console.log('Cancel');
            },
            class: 'test',
        });
        // }
    };
    // 关联定额自动计算
    const handleAssociatedQuota = (record, index) => {
        selectedData.value = record;
        if (!selectedData.value.quota) {
            message.warning('请先添加关联定额！');
        }
    };
    // 处理菜单点击
    const handleMenuClick = (key, data, index) => {
        selectedData.value = data;
        console.log(key, data, index);
        let newNode = null;

        if (key === 'addChild' || key === 'addSibling') {
            newNode = {};
        }
        if (key === 'delete') {
            Modal.confirm({
                title: '提示',
                content: '确定删除该分类及其所属的费用项么',
                okText: '确定',
                cancelText: '取消',
                onOk: () => {
                    tableData.value = treeDataOperator(tableData.value, data['serial'], key);
                    addSerialNumbers(tableData.value);
                },
            });
            return;
        }
        // 重新处理数据添加序号
        tableData.value = treeDataOperator(tableData.value, data['serial'], key, newNode);
        console.log('tableData.value', tableData.value);
        addSerialNumbers(tableData.value);
    };
    // 给数据添加序号
    const addSerialNumbers = (nodes, parentSerial = '') => {
        defaultExpandAllRows.value = false;
        if (!nodes || !nodes.length) return;

        for (let i = 0; i < nodes.length; i++) {
            const serial = parentSerial ? `${parentSerial}.${i + 1}` : `${i + 1}`;
            nodes[i].serial = serial;
            nodes[i].tier = serial.split('.').length;

            if (nodes[i].children && nodes[i].children.length) {
                addSerialNumbers(nodes[i].children, serial);
            }
        }
        defaultExpandAllRows.value = true;
    };
    // 添加定额
    const handleAddPrice = (record) => {
        selectedData.value = record;
        addPriceVisible.value = true;
        addPriceRef.value && addPriceRef.value.resetEvent();
    };
    // 删除所有定额
    const handleDelPrice = (record, index) => {
        selectedData.value = record;
        Modal.confirm({
            title: '提示',
            content: '确定清除该费用项所有的定额么',
            okText: '确定',
            cancelText: '取消',
            onOk() {
                selectedData.value.quota = [];
            },
        });
    };
    // 删除定额
    const handleDelPriceItem = (record, index) => {
        selectedData.value = record;
        Modal.confirm({
            title: '提示',
            content: '确定删除该费用项么',
            okText: '确定',
            cancelText: '取消',
            onOk() {
                selectedData.value.quota.splice(index, 1);
            },
        });
    };
    // 打开定额抽屉
    const openPriceModal = (record) => {
        selectedData.value = record;
        visible.value = true;
    };
    // 获取要添加的定额数据
    const handleOk = () => {
        const quotaData = addPriceRef.value.getSelectionData();
        console.log(quotaData);
        if (quotaData) {
            quotaData.forEach((item) => {
                item.a = 1.0;
                item.b = 1.0;
                item.c = 1.0;
            });
            if (!selectedData.value.quota) {
                selectedData.value.quota = [];
            }
            selectedData.value.quota = [...new Set([...selectedData.value.quota, ...quotaData])];
            console.log(selectedData.value);
            addPriceVisible.value = false;
        }
    };
    // 获取要替换的定额项
    const replacehandleOk = () => {
        
    }
    // 验证数据
    const checkDataValidate = () => {
        console.log(tableData.value);
    };
    // 保存模板
    const saveTemplate = () => {
        checkDataValidate();
    };
    const onInitTableData = async () => {
        const res = await getConstructionServiceTree(route.query.id)
        if (res.code == 200) {
            console.log(res);
            tableData.value = res.data || [];
            if (tableData.value.length) {
                tableHeadData.value = tableData.value[0];
            }
            addSerialNumbers(tableData.value);
        }
    }
    onBeforeMount(() => {
        leftActive.value = 1;
        if (route.query.id) {
            onInitTableData(); // 获取施工辅助树数据
        }
    });
    onMounted(() => {
        
    });
</script>
<style scoped lang="scss">
    .template-set {
        display: flex;
        user-select: none;

        .template-set-left {
            flex: none;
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
                    font-weight: 600;
                }
            }
        }

        .template-set-right {
            height: calc(100vh - 120px);
            background-color: #fff;
            padding: 24px;
            flex: 1;
            overflow: hidden;
            position: relative;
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
            user-select: none;
        }
        .serial-number-line {
            // position: relative;
            i {
                position: absolute;
                width: 1px;
                top: -1px;
                height: 100%;
                border-left: 1px dashed #dadada;
                pointer-events: none;
                &:last-child {
                    // height: 50%;
                    &::after {
                        content: '';
                        position: absolute;
                        width: 6px;
                        border-top: 1px dashed #dadada;
                        top: 50%;
                    }
                }
            }
        }
    }
    :deep(.warning-item) {
        color: red;
        cursor: pointer;
    }
    :deep(tbody .ant-table-cell) {
        // padding: 4px 8px !important;
        padding-top: 4px !important;
        padding-bottom: 4px !important;
    }
    :deep(tbody tr td) {
        &:first-child {
            border-inline-end: 1px solid #fff;
            border-inline-start: 1px solid #fff;
            // background-color: transparent !important;
            border-bottom-color: #fff !important;
        }
    }
    :deep(.ant-input) {
        font-size: 12px;
        height: 34px;
        line-height: 34px;
        border: none;
        background: transparent;
    }
    :deep(.ant-input-number) {
        font-size: 12px;

        border: none;
        background: transparent;
    }
    :deep(.ant-input-number-input) {
        color: #036b64;
        font-weight: 500;
        height: 34px;
        line-height: 34px;
    }
    :deep(.ant-dropdown-menu-title-content) {
        font-size: 12px;
    }
    :deep(.table-striped td) {
        background-color: #fafafa;
    }
    .fixed-btn {
        position: fixed;
        right: 20px;
        top: 60px;
    }
</style>
