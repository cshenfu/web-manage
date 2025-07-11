<template>
    <div class="pric-list">
        <div class="user-tabs">
            <div class="add-btn" @click="goPath"><iconpark-icon name="xinzeng" size="12"
                    class="add-icon"></iconpark-icon>导入数据</div>
        </div>
        <tree-list :dataSource="dataSource" ref="treeListRef" :customFieldNames="fieldNames"
            @getChooseSelectKey="getChooseSelectKey">
            <!-- 自定义右键菜单 -->
            <template #contextMenu="{ dataRef }">
                <a-menu class="context-menu" :style="contextMenuStyle" :selectedKeys="[]">
                    <a-menu-item key="edit" v-if="dataRef.level !== 1" @click="handleMenuClick('edit', dataRef)">
                        编辑名称
                    </a-menu-item>
                    <a-menu-item key="addChild" @click="handleMenuClick('addChild', dataRef)">
                        添加子类
                    </a-menu-item>
                    <a-menu-item v-if="!dataRef.children" key="addPrice" @click="handleMenuClick('addPrice', dataRef)">
                        添加单价
                    </a-menu-item>
                    <a-menu-item v-if="dataRef.level !== 1" key="delete" @click="handleMenuClick('delete', dataRef)">
                        删除
                    </a-menu-item>
                    <!-- <template v-if="dataRef.level === 1">
                        <a-menu-item key="addChild" @click="handleMenuClick('addChild', dataRef)">
                            添加子类
                        </a-menu-item>
                        <a-menu-item v-if="!dataRef.children" key="addPrice"
                            @click="handleMenuClick('addPrice', dataRef)">
                            添加单价
                        </a-menu-item>
                    </template>
<template v-else>
                        <a-menu-item key="edit" v-if="dataRef.level !== 1" @click="handleMenuClick('edit', dataRef)">
                            编辑名称
                        </a-menu-item>
                        <a-menu-item key="addChild" @click="handleMenuClick('addChild', dataRef)">
                            添加子类
                        </a-menu-item>
                        <a-menu-item v-if="!dataRef.children" key="addPrice"
                            @click="handleMenuClick('addPrice', dataRef)">
                            添加单价
                        </a-menu-item>
                        <a-menu-item v-if="dataRef.level !== 1" key="delete"
                            @click="handleMenuClick('delete', dataRef)">
                            删除
                        </a-menu-item>
                    </template> -->
                </a-menu>
            </template>
        </tree-list>
        <div class="right-content">
            <budget-list-search-bar ref="budgetSearchRef" @handleSearch="handleSearch" @resetSearch="resetSearch">
            </budget-list-search-bar>
            <table-list class="user-table" :loading="loading" :tableData="tableData" :tableColumn="computedCloumn"
                :page="page" @changePage="changePage" @getRowData="getRowData">
                <template #operationBtn="{ record }">
                    <div class="operation-btn">
                        <span class="operation-btn-item" @click.stop="editBtn(record)">编辑</span>
                        <span class="operation-btn-item" @click.stop="deleteBtn(record)">删除</span>
                    </div>
                </template>
            </table-list>
            <check-base-info baseType="price" :key="refreshKey"
                :initialTab="chooseData.parentData.isExistFlag ? 'list' : 'basic'" :tableData="basicPriceData"
                @tab-change="handleDetailTabChange" :showListTab="chooseData.parentData.isExistFlag == 0 ? false : true"
                :quotaData="chooseData.detail" :tableColumn="INV_LISTHEADER" v-if="isShowDetail"
                :descriptionItems="PRICE_BASE_INFO">
            </check-base-info>
        </div>
        <!-- 导入数据 -->
        <import-file-modal :componentType="'priceManage'" v-model:problemList="problemList"
            v-model:importFileFlg="importFileFlg" v-if="importFileFlg" @downPath="downTempalte"
            @updateFiles="updateFiles"></import-file-modal>
        <!-- 新增单价 -->
        <add-price-modal v-if="addPriceFlg" v-model:addPriceFlg="addPriceFlg" :selectPricetName="selectPricetName"
            :columns="addTableColumn" :noRequiredArr="['code']"></add-price-modal>
        <!--变价单价  -->
        <modify-price-modal v-if="modifyPriceFlag" v-model:modifyPriceFlag="modifyPriceFlag" :formItems="formItems"
            :initialValues="initialValues"></modify-price-modal>
        <!-- 新增机械单价 -->
        <add-mechanical-unit-price v-if="addMechanicalUnitPriceFlg" :selectPricetName="selectPricetName"
            v-model:addMechanicalUnitPriceFlg="addMechanicalUnitPriceFlg"
            :editDataId="editDataId"></add-mechanical-unit-price>
        <!-- 编辑名称--添加子类 -->
        <modify-public v-if="modifyPublicFlag" v-model:modifyPublicFlag="modifyPublicFlag" :formItems="formItemsPublic"
            :initialValues="publicData" :title="publicTitle"></modify-public>
        <!-- 删除 -->
        <tips-modal v-if="deleteClassModal" :width="'490px'" title="删除提示" :tipType="'danger'" class="tip-content-modal"
            :okText="'确定删除'" :openTipsModal.sync="deleteClassModal" @handleChangeFileModal="handleChangeClose">
            <template #contentBody>
                <template v-if="deleteType == 'classChildren'">
                    <p class="modalTip">确定删除该类别么，若有子类也会同步删除</p>
                    <span class="modalTip">同时删除该类相关联的所有定额数据</span>
                </template>
                <template v-if="deleteType == 'price'">
                    <span class="modalTip">确定删除该单价么？</span>
                </template>
            </template>
        </tips-modal>
    </div>
</template>

<script setup>
import {
    ref,
    onBeforeMount,
    onMounted,
    watchEffect,
    computed,
    nextTick,
} from 'vue';
import { useRoute, useRouter } from 'vue-router';
import TreeList from '../components/TreeList.vue';
import TableList from '@/components/tableList/TableList.vue';
import {
    PERSON_PRICE_TABLE_HEADER,
    GENERAL_TABLE_HEADER,
    OTHER_SOURCE_HEADER,
    MECHANICAL_PRICE_HEADER,
    COMMON_PRICE_HEADER,
    PRICE_BASE_INFO,
    TEMPLATE_LINK,
    INV_LISTHEADER,
    buildNodeMap,
    getParentHierarchyOptimized,
    LABOR_UNIT_PRICE,
    MATERIALS_UNIT_PRICE,
    OPERATION_HEADER,
    EDIT_LABOR_UNIT_PRICE,
    EDIT_MATERIAL_UNIT_PRICE,
    EDIT_NAME_FORM,
    ADD_CHILDREN_FORM,
} from '../budget';
import BudgetListSearchBar from '../components/BudgetListSearchBar.vue';
import ImportFileModal from '../components/ImportFileModal.vue';
import CheckBaseInfo from '../components/CheckBaseInfo.vue';
import { message, Upload } from 'ant-design-vue';
import {
    getBasicUnitPriceTree,
    getBasePriceList,
    getBasicUnitPriceDetail,
    importBasePrice,
    getBasicPriceInfoByCode,
} from '@/api/modules/sourceData/budgetManagement';
import AddPriceModal from '../components/AddPriceModal.vue';
import AddMechanicalUnitPrice from '../components/AddMechanicalUnitPrice.vue';
import ModifyPriceModal from '../components/ModifyPriceModal.vue';
import ModifyPublic from '../components/ModifyPublic.vue';
import TipsModal from '@/components/tipsDialog/TipsModal.vue';
const route = useRoute();
const router = useRouter();
const dataSource = ref([]);
const fieldNames = ref({
    children: 'children',
    title: 'unitPriceCategoryName',
    key: 'id',
});
//   展示文件
const isShowDetail = ref(false);
const treeListRef = ref(null);
const loading = ref(false);
const tableData = ref([]); // 右侧表格数据
const budgetSearchRef = ref(null);
const chooseData = ref({}); // 选中的数据
const basicPriceData = ref([]); //订单信息数据
const leftSelect = ref({}); // 左侧选中的数
const cloumnFlag = ref(''); // 右侧表格计算标志
const refreshKey = ref(0); // 假刷新
const addPriceFlg = ref(false); // 新增单价
let selectPricetName = null; // 选中分类名称
let addTableColumn = [] // 新增单价表格列
const addMechanicalUnitPriceFlg = ref(false) // 新增机械单价弹窗--编辑使用同一个
const editDataId = ref(null) //编辑时传的id
const modifyPriceFlag = ref(false) //其他类型编辑
let formItems = [] //动态表单项目
const initialValues = ref({}) //编辑时详情
const modifyPublicFlag = ref(false) //编辑名称-新增子类
let formItemsPublic = [] //编辑名称-新增子类-动态表单项目
let publicData = null //编辑名称详情
const publicTitle = ref('新增数据')
const deleteClassModal = ref(false)//删除提示框
const deleteSelectData = ref({}) // 选择需要删除的数据
const deleteType = ref(null) // 删除类型

const columnTableColumn = {
    'P0001': {
        'table': LABOR_UNIT_PRICE,
        'form': [...EDIT_LABOR_UNIT_PRICE]
    },
    'P0002': {
        'table': MATERIALS_UNIT_PRICE,
        'form': [...EDIT_MATERIAL_UNIT_PRICE]
    },
    'P0004': {
        'table': MATERIALS_UNIT_PRICE,
        'form': [...EDIT_MATERIAL_UNIT_PRICE]
    },
}
// 右键菜单相关
const contextMenuStyle = ref({
    left: '0px',
    top: '0px',
});
// 导航菜单
const openChange = (e) => {
    console.log('我就是你看看', e);

}

// 处理菜单点击
const handleMenuClick = (key, dataRef) => {
    const data = [...dataSource.value];
    let nodeMap = buildNodeMap(data); // 构建映射
    let result = getParentHierarchyOptimized(nodeMap, dataRef.id);
    if (key === 'addChild' || key === 'addPrice') {
        selectPricetName = result.reduce((acc, current, index) => {
            const name = current.unitPriceCategoryName || '';
            if (index === 0) {
                return name;
            }
            return `${acc}/${name}`;
        }, '');
    }
    console.log('我就是看看', key, 'dataRef', dataRef, '层级关系', result);
    switch (key) {
        case 'edit':
            publicTitle.value = '编辑名称'
            publicData = { ...dataRef }
            modifyPublicFlag.value = true
            formItemsPublic = [...EDIT_NAME_FORM]
            break;
        case 'addChild':
            publicTitle.value = '添加子类'
            modifyPublicFlag.value = true
            formItemsPublic = [...ADD_CHILDREN_FORM]
            break;
        case 'addPrice':
            if ((result && result.length > 0) && result[0].itemTypeCode !== "P0005") {
                addTableColumn = (result && result.length > 0) && columnTableColumn[result[0].itemTypeCode]['table']
                addPriceFlg.value = true;
            } else {
                addMechanicalUnitPriceFlg.value = true;
            }
            break;
        case 'delete':
            deleteType.value = 'classChildren'
            deleteClassModal.value = true;
            deleteSelectData.value = { ...dataRef }
            message.info(`删除节点: ${dataRef.title}`);
            break;
    }
};
// 表头模块配置
const HEADER_MODULES = {
    base: GENERAL_TABLE_HEADER,
    person: PERSON_PRICE_TABLE_HEADER,
    mechanical: MECHANICAL_PRICE_HEADER,
    model: COMMON_PRICE_HEADER,
    other: OTHER_SOURCE_HEADER,
    operation: OPERATION_HEADER
};
// 表头组合策略配置
const HEADER_STRATEGIES = {
    P0001: {
        modules: ['base', 'person', 'operation'],
    },
    P0005: {
        modules: ['base', 'other', 'operation'],
        insertions: [
            { module: 'model', position: 2 },
            { module: 'mechanical', position: 3 },
        ],
    },
    default: {
        modules: ['base', 'other', 'operation'],
        insertions: [{ module: 'model', position: 2 }],
    },
};
// 计算表头
const computedCloumn = computed(() => {
    const selectedKey = cloumnFlag.value;
    const strategy = HEADER_STRATEGIES[selectedKey] || HEADER_STRATEGIES.default;

    // 组合基础模块
    let headers = strategy.modules.flatMap((moduleKey) => HEADER_MODULES[moduleKey] || []);

    // 处理插入项
    if (strategy.insertions) {
        strategy.insertions.forEach(({ module, position }) => {
            const insertHeaders = HEADER_MODULES[module];
            if (insertHeaders) {
                headers.splice(Math.min(position, headers.length), 0, ...insertHeaders);
            }
        });
    }
    return headers;
});

const page = ref({
    pageNo: 1,
    pageSize: 10,
    total: 0,
});
const getChooseSelectKey = (val) => {
    leftSelect.value = { ...val };
    if (val.node.itemTypeCode) {
        cloumnFlag.value = val.node.itemTypeCode;
    }
    isShowDetail.value = false;
    getTableData(budgetSearchRef.value.searchKey);
};
// 获取左侧树的数据
const getTreeData = async () => {
    try {
        let quotaCatalogId = route.query.id;
        const res = await getBasicUnitPriceTree(quotaCatalogId);
        if (res.code == 200 && res.data?.length > 0) {
            dataSource.value = res.data;
            cloumnFlag.value = res.data[0]['itemTypeCode'];
        } else {
            dataSource.value = [];
            cloumnFlag.value = '';
        }
    } catch (error) {
        console.log('获取左侧树报错了', error);
    }
};
const handleSearch = (val) => {
    page.value.pageNo = 1;
    getTableData(val);
};
// 重置
const resetSearch = (val) => {
    handleSearch(val);
};
// 获取页面分页
const changePage = (val) => {
    page.value.pageNo = val.page;
    page.value.pageSize = val.pageSize;
    getTableData(budgetSearchRef.value.searchKey);
};
// 获取表格数据
const getTableData = (val) => {
    loading.value = true;
    let { pageNo, pageSize } = { ...page.value };
    getBasePriceList({
        quotaCatalogId: Number(route.query.id),
        id: leftSelect.value?.node ? leftSelect.value.node.id : leftSelect.value.id,
        unitPriceCode: val.code,
        unitPriceName: val.name,
        pageNo,
        pageSize,
    })
        .then((res) => {
            if (res.code == 200) {
                page.value.total = res.data.total ? res.data.total : 0;
                tableData.value = res.data.list || [];
            } else {
                page.value.total = 0;
                tableData.value = [];
            }
        })
        .finally(() => {
            loading.value = false;
        });
};

//查看详情
const getRowData = (row) => {
    isShowDetail.value = true;
    chooseData.value.parentData = row;
    let flag = row.isExistFlag == 1 ? 'list' : 'basic';
    refreshKey.value++;
    handleDetailTabChange(flag);
};
const importFileFlg = ref(false);
const goPath = () => {
    importFileFlg.value = true;
};
// 上传文件报错
const problemList = ref([]);
// 上传文件
const updateFiles = async (val) => {
    let data = val;
    try {
        data.append('quotaCatalogId', route.query.id);
        let res = await importBasePrice(data);
        if (res.code == 200) {
            const failureNames = Object.keys(res.data.failureNames);
            let flag =
                failureNames.length === 0 && res.data.failureNames.constructor === Object;
            if (flag) {
                getTreeData();
                tableData.value = [];
                problemList.value = [];
                message.success('操作成功！');
                importFileFlg.value = false;
            } else {
                problemList.value = res.data.failureNames;
                console.log('提交失败', problemList.value);
            }
        }
    } catch (error) { }
};
// 清单、基本信息tab切换
const handleDetailTabChange = async (val) => {
    let quotaCatalogId = route.query.id;
    let unitPriceCode = chooseData.value.parentData.unitPriceCode;

    if (val == 'list') {
        await getBasicPriceInfoByCodeData(quotaCatalogId, unitPriceCode);
    } else {
        await getBasicUnitPriceDetailData(quotaCatalogId, unitPriceCode);
    }
};
// 获取基本信息
const getBasicUnitPriceDetailData = async (quotaCatalogId, unitPriceCode) => {
    if (!chooseData.value?.detail) {
        chooseData.value.detail = {}
    }
    try {
        let res = await getBasicUnitPriceDetail(quotaCatalogId, unitPriceCode);
        if (res.code == 200 && res.data) {
            chooseData.value.detail = { ...res.data };
            chooseData.value.detail.parentCodeSelf = chooseData.value.parentData.unitPriceCode
            chooseData.value.detail.parentNameSelf = chooseData.value.parentData.unitPriceName

        } else {
        }
    } catch (error) { }
};
// 获取清单信息
const getBasicPriceInfoByCodeData = async (quotaCatalogId, unitPriceCode) => {
    try {
        let res = await getBasicPriceInfoByCode(quotaCatalogId, unitPriceCode);
        if (res.code == 200 && res.data) {
            basicPriceData.value = res.data;
            chooseData.value.detail.parentCodeSelf = chooseData.value.parentData.unitPriceCode
            chooseData.value.detail.parentNameSelf = chooseData.value.parentData.unitPriceName
        } else {
            basicPriceData.value = [];
        }
    } catch (error) { }
};
// 下载文件
const downTempalte = () => {
    let url = TEMPLATE_LINK.wind['price'];
    url && window.open(url);
};
// 编辑
const editBtn = (val) => {
    editDataId.value = { ...val }
    const data = [...dataSource.value];
    let nodeMap = buildNodeMap(data); // 构建映射
    let result = getParentHierarchyOptimized(nodeMap, leftSelect.value.node.id);
    if (result && result.length > 0) {
        let code = result[0]['itemTypeCode']
        console.log('-----', code);
        if (code === 'P0005') {
            addMechanicalUnitPriceFlg.value = true
        } else {
            formItems = columnTableColumn[result[0]['itemTypeCode']]['form']
            modifyPriceFlag.value = true
        }

    }
    console.log(result, '编辑', val, '左侧选中的数据', leftSelect.value, 'formItems', formItems);
}
// 删除
const deleteBtn = (val) => {
    console.log('删除', val);
    deleteClassModal.value = true;
    deleteType.value = 'price'
    deleteSelectData.value = { ...val }


}
//确定删除--取消
const handleChangeClose = (val) => {
    if (val) {
        console.log('提交删除');

    } else {
        deleteClassModal.value = !deleteClassModal.value
    }
};
onBeforeMount(async () => { });
onMounted(async () => {
    await getTreeData();
    // 初始化右侧表格
    // getTableData(budgetSearchRef.value.searchKey);
});
</script>
<style scoped lang="scss">
.pric-list {
    width: 100%;
    display: flex;
    position: relative;

    .right-content {
        height: calc(100vh - 120px);
        background-color: #fff;
        flex: 1;
        padding: 20px;
        overflow-x: hidden;
        margin-left: 20px;
    }

    .context-menu {
        border: 1px solid #e8e8e8;
        // background: #fff;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        border-radius: 4px;
    }

    .context-menu :deep(*) {
        user-select: none;
    }
}
</style>
