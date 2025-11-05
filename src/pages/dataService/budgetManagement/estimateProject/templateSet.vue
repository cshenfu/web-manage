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
            <div class="loading-box" v-if="isLoading">
                <a-spin></a-spin>
            </div>
            <a-button type="primary" class="fixed-btn" @click="saveTemplate">保存模板</a-button>
            <a-table
                v-if="tableData.length > 0"
                :dataSource="tableData"
                :columns="computedColumns['columns']"
                bordered
                size="small"
                style="width: 100%"
                :defaultExpandAllRows="true"
                :pagination="false"
                :scroll="{ x: 800, y: scrollHeight }"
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
                        <template v-if="column.dataIndex == 'itemNumber'">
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
                                                v-if="leftActive !== 4"
                                                @click="handleAddPrice(record, index)"
                                            >
                                                <span>添加定额</span>
                                            </a-menu-item>
                                            <a-menu-item
                                                key="delPrice"
                                                v-if="leftActive !== 4"
                                                @click="handleDelPrice(record, index)"
                                            >
                                                <span class="warning-item">删除定额</span>
                                            </a-menu-item>
                                        </template>
                                    </a-menu>
                                </template>
                            </a-dropdown>
                        </template>
                        <template v-else-if="column.dataIndex == 'unitPrice' && leftActive !== 4">
                            <template v-if="record.isEdit">
                                <a-input
                                    v-model:value.trim="record.unitPrice"
                                    placeholder="请输入"
                                    style="width: 100%"
                                    @blur="record.isEdit = false"
                                ></a-input>
                            </template>
                            <template
                                v-else-if="parseInt(record['itemNumber']) == record['itemNumber']"
                            >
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
                        <template v-else-if="column.dataIndex == 'itemQuotaReqList'">
                            <template v-if="record.itemQuotaReqList && Array.isArray(record.itemQuotaReqList)">
                                <div style="cursor: pointer" @click="openPriceModal(record)">
                                    <span v-for="(item, itemIndex) in record.itemQuotaReqList">
                                        {{ item['quotaCode']
                                        }}{{ itemIndex < record.itemQuotaReqList.length - 1 ? '，' : '' }}
                                    </span>
                                </div>
                            </template>
                        </template>

                        <template v-else>
                            <!-- input模块 -->
                            <template v-if="column.type === 'input'">
                                <template v-if="!record.children || column.dataIndex == 'itemName'">
                                    <!-- 为了单独处理自动逻辑需要给特殊字段进行特殊处理 -->
                                    <template
                                        v-if="
                                            leftActive === 4 &&
                                            (column.dataIndex === 'unitPrice' ||
                                                column.dataIndex == 'quantity')
                                        "
                                    >
                                        <span
                                            v-if="
                                                record.autoCalculate ||
                                                (record.calculateWay == '基数X费率' &&
                                                    column.dataIndex == 'unitPrice')
                                            "
                                            >自动计算</span
                                        >
                                        <a-input
                                            v-else
                                            @blur="calculateTotalPriceEvent(record)"
                                            :placeholder="column.placeholder"
                                            v-model:value="record[column.dataIndex]"
                                        />
                                    </template>
                                    <template v-else>
                                        <a-input
                                            @blur="calculateTotalPriceEvent(record)"
                                            :placeholder="column.placeholder"
                                            v-model:value="record[column.dataIndex]"
                                        />
                                    </template>
                                </template>
                            </template>
                            <!-- select模块 -->
                            <template v-else-if="column.type === 'select'">
                                <template v-if="leftActive == 4">
                                    <!-- 单独处理计算方式相关逻辑 -->
                                    <a-select
                                        :disabled="record.autoCalculate"
                                        @change="handleChangeCalculateWayEvent(record)"
                                        allowClear
                                        style="width: 100%"
                                        v-model:value="record[column.dataIndex]"
                                        :options="column.options"
                                    ></a-select>
                                </template>
                                <a-select
                                    v-else
                                    allowClear
                                    style="width: 100%"
                                    v-model:value="record[column.dataIndex]"
                                    :options="column.options"
                                ></a-select>
                            </template>
                            <a-checkbox
                                v-else-if="column.type === 'checkbox'"
                                @change="handleChangeSelectEvent(record)"
                                v-model:checked="record[column.dataIndex]"
                            ></a-checkbox>
                            <span v-else-if="column.type === 'text'">{{
                                record[column.dataIndex]
                            }}</span>
                            <span v-else>{{ record[column.dataIndex] }}</span>
                            <!-- </template> -->
                        </template>
                    </div>
                </template>
            </a-table>
            <div class="no-result" v-else>
                <img src="@/assets/img/no-result-bg.png" alt="" />
                <p>暂无数据</p>
            </div>
            <!-- 关联定额模块 -->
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
                    :dataSource="selectedData?.itemQuotaReqList || []"
                    :pagination="false"
                    :row-class-name="(_record, index) => (index % 2 === 1 ? 'table-striped' : null)"
                >
                    <template #bodyCell="{ column, record, index }">
                        <template
                            v-if="
                                column.dataIndex == 'manualFactor' ||
                                column.dataIndex == 'materialFactor' ||
                                column.dataIndex == 'machineryFactor'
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
                                v-if="column.dataIndex == 'operation'"
                            >
                                移除
                            </span>
                            <span v-else>{{ record[column.dataIndex] }}</span>
                        </template>
                    </template>
                </a-table>
            </a-drawer>
        </div>
        <!-- 定额模块 -->
        <a-modal
            :maskClosable="false"
            v-model:open="addPriceVisible"
            :width="1000"
            title="添加定额"
        >
            <template #footer>
                <a-button key="back" @click="addPriceVisible = false">取消</a-button>
                <a-button key="submit" type="primary" @click="replacehandleOk">确定</a-button>
            </template>
            <addPriceVue ref="addPriceRef"></addPriceVue>
        </a-modal>
        <!-- 替换项模块 -->
        <a-modal
            :maskClosable="true"
            v-model:open="replacePriceVisible"
            title="选择替换项"
            :width="1000"
            @ok="handleReplaceOk"
        >
            <replacePrice ref="replacePriceRef" :resourceData="replacePriceData"></replacePrice>
        </a-modal>
    </div>
</template>

<script setup>
    import { ref, onBeforeMount, onMounted, computed, createVNode, watch, nextTick } from 'vue';
    import { useRoute, useRouter } from 'vue-router';
    import { message, Modal } from 'ant-design-vue';
    import { treeDataOperator } from '@/utils/handleTreeNodeData';
    import addPriceVue from './addPrice.vue';
    import replacePrice from './replacePrice.vue';
    import {
        getConstructionServiceTree,
        saveConstructionServiceTree,
        getDeviceInstallTree,
        saveDeviceInstallTree,
        getConstructionTree,
        saveConstructionTree,
        getOtherCostTree,
        saveOtherCostTree,
        getReplaceItem,
    } from '@/api/modules/sourceData/estimateProject.js';
    import {
        CONSTRUCTION_AUXILIARY_WORKS,
        EQUIPMENT_AND_INSTALLATION_WORKS,
        OTHER_EXPENSES,
    } from '../budget';
    const scrollHeight = ref(500);
    const route = useRoute();
    const router = useRouter();
    const addPriceVisible = ref(false);
    const replacePriceVisible = ref(false);
    const visible = ref(false);
    const defaultExpandAllRows = ref(true);
    const addPriceRef = ref(null);
    const replacePriceRef = ref(null);
    const replacePriceData = ref(null); // 替换项数据常量
    // 左侧菜单
    const LEFT_MENU = [
        {
            label: '施工辅助工程',
            value: 1,
            title: '一、施工辅助工程',
            columns: [
                {
                    title: '编号',
                    dataIndex: 'itemNumber',
                    width: 180,
                    fixed: 'left',
                },
                {
                    title: '名称',
                    dataIndex: 'itemName',
                    type: 'input',
                    width: 210,
                    fixed: 'left',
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
                    dataIndex: 'unitPrice',
                    width: '160px',
                },
                {
                    title: '合计/万元',
                    dataIndex: 'totalPrice',
                    width: '160px',
                },
                {
                    title: '单价编号',
                    dataIndex: 'priceCode',
                    width: '160px',
                },
                {
                    title: '定额编号',
                    dataIndex: 'itemQuotaReqList',
                    width: '160px',
                },
                {
                    title: '备注',
                    dataIndex: 'remarks',
                    type: 'input',
                    width: '160px',
                },
                {
                    title: '标记',
                    dataIndex: 'tag',
                    type: 'input',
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
                    dataIndex: 'itemNumber',
                    width: 180,
                },
                {
                    title: '名称',
                    dataIndex: 'itemName',
                    type: 'input',
                    width: 160,
                },
                {
                    title: '单位',
                    dataIndex: 'unit',
                    type: 'input',
                    width: 160,
                },
                {
                    title: '数量',
                    dataIndex: 'quantity',
                    type: 'input',
                    width: 160,
                },
                {
                    title: '单价/元',
                    dataIndex: 'unitPrice',
                    children: [
                        {
                            title: '设备费',
                            dataIndex: 'x1',
                            width: 160,
                            type: 'input',
                        },
                        {
                            title: '安装费',
                            dataIndex: 'x2',
                            width: 160,
                            type: 'input',
                        },
                        {
                            title: '装置性材料费',
                            dataIndex: 'x3',
                            width: 160,
                            type: 'input',
                        },
                        {
                            title: '甲供装置性材料费',
                            dataIndex: 'x4',
                            width: 160,
                            type: 'input',
                        },
                        {
                            title: '单价编号',
                            dataIndex: 'x5',
                            width: 160,
                        },
                        {
                            title: '定额编号',
                            dataIndex: 'x6',
                            width: 160,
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
                            width: 160,
                        },
                        {
                            title: '安装费',
                            dataIndex: 'x8',
                            width: 160,
                        },
                        {
                            title: '装置性材料费',
                            dataIndex: 'x9',
                            width: 160,
                        },
                        {
                            title: '甲供装置性材料费',
                            dataIndex: 'x10',
                            width: 160,
                        },
                    ],
                },
                {
                    title: '合计/万元',
                    dataIndex: 'age',
                    width: 160,
                },
                {
                    title: '备注',
                    dataIndex: 'remarks',
                    width: 160,
                },
                {
                    title: '标记',
                    dataIndex: 'tag',
                    width: 160,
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
                    dataIndex: 'itemNumber',
                    width: 180,
                },
                {
                    title: '名称',
                    dataIndex: 'itemName',
                    width: 210,
                    type: 'input',
                },
                {
                    title: '单位',
                    dataIndex: 'unit',
                    width: 120,
                    type: 'input',
                },
                {
                    title: '数量',
                    dataIndex: 'quantity',
                    width: 120,
                    type: 'input',
                },
                {
                    title: '单价/元',
                    dataIndex: 'unitPrice',
                    width: 120,
                },
                {
                    title: '合计/万元',
                    dataIndex: 'totalPrice',
                    width: 120,
                },
                {
                    title: '单价编号',
                    dataIndex: 'priceCode',
                    width: 120,
                },
                {
                    title: '定额编号',
                    dataIndex: 'itemQuotaReqList',
                    width: 160,
                },
                {
                    title: '备注',
                    dataIndex: 'remarks',
                    width: 160,
                },
                {
                    title: '标记',
                    dataIndex: 'tag',
                    width: 160,
                },
            ],
        },
        {
            label: '其他费用',
            value: 4,
            title: '四、其他费用',
            columns: [
                {
                    title: '编号',
                    dataIndex: 'itemNumber',
                    width: 180,
                },
                {
                    title: '工程或费用名称',
                    dataIndex: 'itemName',
                    type: 'input',
                    width: 210,
                },
                {
                    title: '单位',
                    dataIndex: 'unit',
                    type: 'input',
                    width: 120,
                },
                {
                    title: '计算方式',
                    dataIndex: 'calculateWay',
                    type: 'select',
                    width: 140,
                    options: [
                        {
                            label: '数量×单价',
                            value: '数量X单价',
                        },
                        {
                            label: '基数×费率',
                            value: '基数X费率',
                        },
                    ],
                },
                {
                    title: '费率（%）/数量',
                    dataIndex: 'quantity',
                    type: 'input',
                    width: 120,
                },
                {
                    title: '计算基础（万元）/单价（元）',
                    dataIndex: 'unitPrice',
                    type: 'input',
                    width: 140,
                },
                {
                    title: '合计/万元',
                    dataIndex: 'totalPrice',
                    width: 140,
                },
                {
                    title: '自动计算',
                    dataIndex: 'autoCalculate',
                    type: 'checkbox',
                    width: 100,
                },
                {
                    title: '增值税率（%）',
                    dataIndex: 'vatRate',
                    type: 'input',
                    width: 120,
                },
                {
                    title: '备注',
                    dataIndex: 'remarks',
                    type: 'input',
                    width: 120,
                },
                {
                    title: '标记',
                    dataIndex: 'tag',
                    type: 'input',
                    width: 120,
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
            width: 180,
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
            dataIndex: 'manualFactor',
            width: 100,
        },
        {
            title: '材料系数',
            dataIndex: 'materialFactor',
            width: 100,
        },
        {
            title: '机械系数',
            dataIndex: 'machineryFactor',
            width: 100,
        },
        {
            title: '操作',
            dataIndex: 'operation',
            width: 110,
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
    const tableData = ref([]);
    // 右侧操作数据
    const selectedData = ref(null);
    const computedColumns = computed(() => {
        let result = LEFT_MENU.filter((m) => m.value === leftActive.value);
        return result[0];
    });
    const isLoading = ref(false);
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
        if (!selectedData.value.itemQuotaReqList) {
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
                    tableData.value = treeDataOperator(tableData.value, data['itemNumber'], key);
                    addSerialNumbers(tableData.value);
                },
            });
            return;
        }
        // 重新处理数据添加序号
        tableData.value = treeDataOperator(tableData.value, data['itemNumber'], key, newNode);
        console.log('tableData.value', tableData.value);
        addSerialNumbers(tableData.value);
    };
    // 给数据添加序号
    const addSerialNumbers = (nodes, parentSerial = '') => {
        // defaultExpandAllRows.value = false;
        if (!nodes || !nodes.length) return;

        for (let i = 0; i < nodes.length; i++) {
            const itemNumber = parentSerial ? `${parentSerial}.${i + 1}` : `${i + 1}`;
            nodes[i].itemNumber = itemNumber;
            nodes[i].tier = itemNumber.split('.').length;

            if (nodes[i].children && nodes[i].children.length) {
                addSerialNumbers(nodes[i].children, itemNumber);
            } else {
                delete nodes[i].children;
            }
        }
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
                selectedData.value.itemQuotaReqList = [];
            },
        });
    };
    // 删除定额
    const handleDelPriceItem = (record, index) => {
        Modal.confirm({
            title: '提示',
            content: '确定删除该费用项么',
            okText: '确定',
            cancelText: '取消',
            onOk() {
                selectedData.value.itemQuotaReqList && selectedData.value.itemQuotaReqList.length && selectedData.value.itemQuotaReqList.splice(index, 1);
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
                item['manualFactor'] = 1.0;
                item['materialFactor'] = 1.0;
                item['machineryFactor'] = 1.0;
            });
            if (!selectedData.value.itemQuotaReqList) {
                selectedData.value.itemQuotaReqList = [];
            }
            selectedData.value.itemQuotaReqList = [
                ...new Set([...selectedData.value.itemQuotaReqList, ...quotaData]),
            ];
            console.log(selectedData.value);
            addPriceVisible.value = false;
        }
    };
    // 获取定额项
    const replacehandleOk = async () => {
        const quotaData = addPriceRef.value.getSelectionData();
        console.log(quotaData);
        if (quotaData.length) {
            const res = await getReplaceItem(
                quotaData[0]['quotaCatalogId'],
                quotaData[0]['quotaCode'],
            );
            if (res.code == 200 && res.data) {
                if (
                    (res.data.quotaPriceList && res.data.quotaPriceList.length) ||
                    (res.data.priceMap && Object.keys(res.data.priceMap).length)
                ) {
                    // 存在替换项的情况下，展示替换弹窗
                    replacePriceData.value = res.data;
                    replacePriceVisible.value = true;
                } else {
                    console.log('不存在替换项');
                    replacePriceData.value = null;
                    // 不存在替换项直接添加定额
                    quotaData.forEach((item) => {
                        item['manualFactor'] = 1.0;
                        item['materialFactor'] = 1.0;
                        item['machineryFactor'] = 1.0;
                    });
                    if (!selectedData.value.itemQuotaReqList) {
                        selectedData.value.itemQuotaReqList = [];
                    }
                    selectedData.value.itemQuotaReqList = [
                        ...new Set([...selectedData.value.itemQuotaReqList, ...quotaData]),
                    ];
                    console.log(selectedData.value);
                    addPriceVisible.value = false;
                }
            }
        }
    };
    // 获取要替换的定额项
    const handleReplaceOk = async () => { 
        console.log(replacePriceData.value);
        console.log(selectedData.value);
        const getReplacePriceData = replacePriceRef.value.getSelectionData();
        if (getReplacePriceData && getReplacePriceData.length) {
            console.log('getReplacePriceData', getReplacePriceData);
            const quotaData = addPriceRef.value.getSelectionData();
            quotaData.forEach((item) => {
                        item['manualFactor'] = 1.0;
                        item['materialFactor'] = 1.0;
                        item['machineryFactor'] = 1.0;
                    });
                    if (!selectedData.value.itemQuotaReqList) {
                        selectedData.value.itemQuotaReqList = [];
                    }
                    selectedData.value.itemQuotaReqList = [
                        ...new Set([...selectedData.value.itemQuotaReqList, ...quotaData]),
                    ];
        }
    };
    // 验证数据
    const checkDataValidate = async () => {
        // console.log(tableData.value);
        // console.log(tableHeadData.value);
        const submitTableData = JSON.parse(JSON.stringify(tableHeadData.value));
        submitTableData.children = tableData.value;
        console.log(submitTableData);
        return;
        let res = null;
        switch (leftActive.value) {
            case 1:
                res = await saveConstructionServiceTree();

                break;
            case 2:
                break;
            case 3:
                break;
            case 4:
                break;
        }
        if (res.code == 200) {
            message.success('操作成功！');
            onInitTableData();
        }
    };
    // 保存模板
    const saveTemplate = () => {
        checkDataValidate();
    };
    const onInitTableData = async () => {
        tableData.value = [];
        let res = null;
        isLoading.value = true;
        switch (leftActive.value) {
            case 1:
                res = await getConstructionServiceTree(route.query.id);
                break;
            case 2:
                res = await getDeviceInstallTree(route.query.id);
                break;
            case 3:
                res = await getConstructionTree(route.query.id);
                break;
            case 4:
                res = await getOtherCostTree(route.query.id);
                break;
        }

        if (res.code == 200) {
            console.log(res);
            if (res.data.length) {
                tableData.value = res.data[0]['children'] || [];
                tableHeadData.value = res.data[0];
            }
            addSerialNumbers(tableData.value);
        }
        isLoading.value = false;
    };
    const handleChangeSelectEvent = (record) => {
        console.log(record);
        if (leftActive.value == 4) {
            // 针对其他费用中自动计算相关逻辑
            if (record.autoCalculate) {
                record.calculateWay = '基数X费率';
                record.quantity = null; // 费率自动计算
                record.unitPrice = null; // 基数自动计算
            }
        }
    };
    // 其他计算模块更改计算方式触发逻辑
    const handleChangeCalculateWayEvent = (record) => {
        console.log(record);
        if (record.calculateWay == '基数X费率') {
            record.unitPrice = null; // 基数自动计算
        }
    };
    // 其他计算模块 数量*单价计算方式下，触发逻辑计算出合计值
    const calculateTotalPriceEvent = (record) => {
        if (record.unitPrice && record.quantity) {
            record.totalPrice = record.unitPrice * record.quantity;
        }
    };
    watch(
        () => leftActive.value,
        () => {
            if (route.query.id) {
                onInitTableData(); // 获取施工辅助树数据
            }
        },
        {
            deep: true,
            immediate: true,
        },
    );
    onBeforeMount(() => {
        leftActive.value = 1;
        scrollHeight.value = document.body.clientHeight - 300;
    });
    onMounted(() => {});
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
        .loading-box {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba($color: #ffffff, $alpha: 0.6);
            z-index: 9;
            display: flex;
            justify-content: center;
            align-items: center;
        }
        :deep(.ant-table-row-expand-icon) {
            margin-top: 9px;
            &::before {
                height: 0;
            }
        }
        :deep(.template-set-right .ant-table-row-expand-icon-expanded) {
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
        :deep(.template-set-right .ant-table-row-expand-icon-collapsed) {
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
    :deep(.template-set-right tbody tr td) {
        &:first-child {
            border-inline-end: 1px solid #fff;
            border-inline-start: 1px solid #fff;
            // background-color: transparent !important;
            border-bottom-color: #fff !important;
        }
    }
    :deep(.template-set-right .ant-input) {
        font-size: 12px;
        height: 34px;
        line-height: 34px;
        border-color: #eee;
        background: rgba($color: #a8dad3, $alpha: 0.1);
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
        // background-color: #fcfcfe;
    }
    .fixed-btn {
        position: fixed;
        right: 20px;
        top: 60px;
    }
    .no-result {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        text-align: center;
        color: #999;
        font-size: 12px;
        img {
            height: 100px;
            margin-bottom: 16px;
        }
    }
</style>
