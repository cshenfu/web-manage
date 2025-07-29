<template>
    <div class="pric-list">
        <div class="user-tabs">
            <div class="add-btn" @click="goPath"
                ><iconpark-icon name="xinzeng" size="12" class="add-icon"></iconpark-icon
                >导入数据</div
            >
        </div>
        <tree-list
            :dataSource="dataSource"
            ref="treeListRef"
            :customFieldNames="fieldNames"
            @getChooseSelectKey="getChooseSelectKey"
        >
            <!-- 自定义右键菜单 -->
            <template #contextMenu="{ dataRef }">
                <a-menu
                    class="context-menu"
                    :style="contextMenuStyle"
                    :selectedKeys="[]" 
                >
                    <template v-if="dataRef.level === 1">
                        <a-menu-item key="addChild" @click="handleMenuClick('addChild', dataRef)">
                            添加子类
                        </a-menu-item>
                        <a-menu-item key="addPrice" @click="handleMenuClick('addPrice', dataRef)"   @onTitleClick="openChange">
                            添加单价
                        </a-menu-item>
                    </template>
                    <template v-else>
                        <a-menu-item key="edit" @click="handleMenuClick('edit', dataRef)">
                            编辑名称
                        </a-menu-item>
                        <a-menu-item key="addChild" @click="handleMenuClick('addChild', dataRef)">
                            添加子类
                        </a-menu-item>
                        <a-menu-item key="addPrice" @click="handleMenuClick('addPrice', dataRef)">
                            添加单价
                        </a-menu-item>
                        <a-menu-item key="delete" @click="handleMenuClick('delete', dataRef)">
                            删除
                        </a-menu-item>
                    </template>
                </a-menu>
            </template>
        </tree-list>
        <div class="right-content">
            <budget-list-search-bar
                ref="budgetSearchRef"
                @handleSearch="handleSearch"
                @resetSearch="resetSearch"
            >
            </budget-list-search-bar>
            <table-list
                class="user-table"
                :loading="loading"
                :tableData="tableData"
                :tableColumn="computedCloumn"
                :page="page"
                @changePage="changePage"
                @getRowData="getRowData"
            >
            </table-list>
            <check-base-info
                :key="refreshKey"
                :initialTab="chooseData.parentData.isExistFlag ? 'list' : 'basic'"
                :tableData="basicPriceData"
                @tab-change="handleDetailTabChange"
                :showListTab="chooseData.parentData.isExistFlag == 0 ? false : true"
                :quotaData="chooseData.detail"
                :tableColumn="INV_LISTHEADER"
                v-if="isShowDetail"
                :descriptionItems="PRICE_BASE_INFO"
            >
            </check-base-info>
        </div>
        <!-- 导入数据 -->
        <import-file-modal
            :componentType="'priceManage'"
            v-model:problemList="problemList"
            v-model:importFileFlg="importFileFlg"
            v-if="importFileFlg"
            @downPath="downTempalte"
            @updateFiles="updateFiles"
        ></import-file-modal>
        <!-- 新增单价 -->
        <add-price-modal
            v-if="addPriceFlg"
            v-model:addPriceFlg="addPriceFlg"
            :selectPricetName="selectPricetName"
            :columns="LABOR_UNIT_PRICE"
            :noRequiredArr="['code']"
        ></add-price-modal>
    </div>
</template>

<script setup>
    import {
        ref,
        reactive,
        toRefs,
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
        LABOR_UNIT_PRICE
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
    // 右键菜单相关
    const contextMenuStyle = ref({
        left: '0px',
        top: '0px',
    });
    // 导航菜单
    const openChange= (e)=> {
        console.log('我就是你看看',e);
        
    }
    // 处理菜单点击
    const handleMenuClick = (key, dataRef) => {
        console.log('我就是看看', key, 'dataRef', dataRef,);
        if (key === 'addChild' || key === 'addPrice') {
            const data = [...dataSource.value];
            let nodeMap = buildNodeMap(data); // 构建映射
            let result = getParentHierarchyOptimized(nodeMap, dataRef.id);
            console.log('运算结果', result);

            selectPricetName = result.reduce((acc, current, index) => {
                const name = current.unitPriceCategoryName || '';
                if (index === 0) {
                    return name;
                }
                return `${acc}/${name}`;
            }, '');
        }
        switch (key) {
            case 'edit':
                message.info(`编辑节点: ${dataRef.title}`);
                break;
            case 'addChild':
                message.info(`添加子类到: ${dataRef.title}`);
                break;
            case 'addPrice':
                addPriceFlg.value = true;
                break;
            case 'delete':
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
    };
    // 表头组合策略配置
    const HEADER_STRATEGIES = {
        P0001: {
            modules: ['base', 'person'],
        },
        P0005: {
            modules: ['base', 'other'],
            insertions: [
                { module: 'model', position: 2 },
                { module: 'mechanical', position: 3 },
            ],
        },
        default: {
            modules: ['base', 'other'],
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
                // if(res.data){
                //   getTreeData()
                //   tableData.value = [];
                //   problemList.value = []
                //   message.success('操作成功！');
                //   importFileFlg.value = false;
                // }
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
        } catch (error) {}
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
        try {
            let res = await getBasicUnitPriceDetail(quotaCatalogId, unitPriceCode);
            if (res.code == 200 && res.data) {
                chooseData.value.detail = { ...res.data };
            } else {
            }
        } catch (error) {}
    };
    // 获取清单信息
    const getBasicPriceInfoByCodeData = async (quotaCatalogId, unitPriceCode) => {
        try {
            let res = await getBasicPriceInfoByCode(quotaCatalogId, unitPriceCode);
            if (res.code == 200 && res.data) {
                basicPriceData.value = res.data;
            } else {
                basicPriceData.value = [];
            }
        } catch (error) {}
    };
    // 下载文件
    const downTempalte = () => {
        let url = TEMPLATE_LINK.wind['price'];
        url && window.open(url);
    };
    onBeforeMount(async () => {});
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
