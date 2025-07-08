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
            @getChooseSelectKey="getChooseSelectKey"
            :customFieldNames="fieldNames"
        >
            <template #contextMenu="{ dataRef }">
                <a-menu class="context-menu" :style="contextMenuStyle">
                    <template v-if="dataRef.level === 1">
                        <a-menu-item key="addChild" @click="handleMenuClick('addChild', dataRef)">
                            添加子类
                        </a-menu-item>
                    </template>
                    <template v-else>
                        <a-menu-item key="edit" @click="handleMenuClick('edit', dataRef)">
                            编辑名称
                        </a-menu-item>
                        <a-menu-item key="addChild" @click="handleMenuClick('addChild', dataRef)">
                            添加子类
                        </a-menu-item>
                        <a-menu-item key="addFixed" @click="handleMenuClick('addFixed', dataRef)">
                            添加定额
                        </a-menu-item>
                        <a-menu-item
                            key="delete"
                            danger
                            @click="handleMenuClick('delete', dataRef)"
                        >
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
                :tableColumn="QUOTA_DETAIL_CLOUMN"
                :page="page"
                @changePage="changePage"
            >
                <template #operation="{ record }">
                    <div class="operation-btn">
                        <span class="operation-btn-item" @click.stop="check(record)">查看</span>
                    </div>
                </template>
            </table-list>
            <check-base-info
                :key="refreshKey"
                :initialTab="chooseData.parentData.isExistFlag ? 'list' : 'basic'"
                :tableData="basicPriceData"
                @tab-change="handleDetailTabChange"
                :showListTab="chooseData.parentData.isExistFlag == 0 ? false : true"
                :quotaData="chooseData.detail"
                :tableColumn="QUOTA_LIST_HEADER"
                v-if="isShowDetail"
                :descriptionItems="QUOTA_BASE_INFO"
            >
            </check-base-info>
        </div>
        <!-- 导入数据 -->
        <import-file-modal
            :componentType="'detailList'"
            v-model:problemList="problemList"
            v-model:importFileFlg="importFileFlg"
            v-if="importFileFlg"
            @downPath="downTempalte"
            @updateFiles="updateFiles"
        >
        </import-file-modal>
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
        QUOTA_DETAIL_CLOUMN,
        QUOTA_BASE_INFO,
        QUOTA_LIST_HEADER,
        TEMPLATE_LINK,
    } from '../budget';
    import BudgetListSearchBar from '../components/BudgetListSearchBar.vue';
    import ImportFileModal from '../components/ImportFileModal.vue';
    import CheckBaseInfo from '../components/CheckBaseInfo.vue';
    import {
        getQuotaCategoryTree,
        getQuotaList,
        getQuotaDetail,
        getQuotaPriceByCode,
        importQuota,
    } from '@/api/modules/sourceData/budgetManagement';
    const route = useRoute();
    const touter = useRouter();
    const fieldNames = {
        children: 'children',
        title: 'categoryName',
        key: 'id',
    };
    const dataSource = ref([]);
    //   展示文件
    const isShowDetail = ref(false);
    const treeListRef = ref(null);
    const loading = ref(false);
    const tableData = ref([]);
    const budgetSearchRef = ref(null);
    const chooseData = ref({}); // 选中的数据
    const basicPriceData = ref([]); //订单信息数据
    const leftSelect = ref({}); // 左侧选中的数
    const refreshKey = ref(0); // 假刷新
    const page = ref({
        pageNo: 1,
        pageSize: 10,
        total: 0,
    });
    // 右键菜单相关
    const contextMenuStyle = ref({
        left: '0px',
        top: '0px',
    });
    // 处理菜单点击
    const handleMenuClick = (key, dataRef) => {
        console.log('我就是看看', key, 'dataRef', dataRef);

        switch (key) {
            case 'edit':
                message.info(`编辑节点: ${dataRef.title}`);
                break;
            case 'addChild':
                message.info(`添加子类到: ${dataRef.title}`);
                break;
            case 'addFixed':
                message.info(`添加定额到: ${dataRef.title}`);
                break;
            case 'delete':
                message.info(`删除节点: ${dataRef.title}`);
                break;
        }
    };
    const getChooseSelectKey = (val) => {
        console.log('获取选中的值', val);
        leftSelect.value = { ...val };
        isShowDetail.value = false;
        getTableData(budgetSearchRef.value.searchKey);
    };
    // 获取左侧树的数据
    const getTreeData = async () => {
        try {
            let quotaCatalogId = route.query.id;
            const res = await getQuotaCategoryTree(quotaCatalogId);
            if (res.code == 200 && res.data?.length > 0) {
                dataSource.value = res.data;
            } else {
                dataSource.value = [];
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
        getQuotaList({
            quotaCatalogId: Number(route.query.id),
            id: leftSelect.value?.node ? leftSelect.value.node.id : leftSelect.value.id,
            quotaCode: val.code,
            quotaName: val.name,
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
    const check = (row) => {
        isShowDetail.value = true;
        refreshKey.value++;
        chooseData.value.parentData = row;
        let flag = row.isExistFlag == 1 ? 'list' : 'basic';
        handleDetailTabChange(flag);
    };
    // 清单、基本信息tab切换
    const handleDetailTabChange = async (val) => {
        console.log('进来了额', val);

        let quotaCatalogId = route.query.id;
        let quotaCode = chooseData.value.parentData.quotaCode;
        if (val == 'list') {
            await getBasicQuotafoByCodeData(quotaCatalogId, quotaCode);
        } else {
            await getBasicUnitQuotaDetailData(quotaCatalogId, quotaCode);
        }
    };
    // 获取基本信息
    const getBasicUnitQuotaDetailData = async (quotaCatalogId, quotaCode) => {
        try {
            let res = await getQuotaDetail(quotaCatalogId, quotaCode);
            if (res.code == 200 && res.data) {
                chooseData.value.detail = { ...res.data };
            } else {
            }
        } catch (error) {}
    };
    // 获取清单信息
    const getBasicQuotafoByCodeData = async (quotaCatalogId, quotaCode) => {
        try {
            let res = await getQuotaPriceByCode(quotaCatalogId, quotaCode);
            if (res.code == 200 && res.data) {
                basicPriceData.value = res.data;
            } else {
                basicPriceData.value = [];
            }
        } catch (error) {}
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
            let res = await importQuota(data);
            // if(res.data){
            //   getTreeData()
            //   tableData.value = [];
            //   problemList.value = []
            //   message.success('操作成功！');
            //   importFileFlg.value = false;
            // }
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
        } catch (error) {}
    };
    const downTempalte = () => {
        let url = TEMPLATE_LINK.wind['quota'];
        url && window.open(url);
    };
    onBeforeMount(async () => {
        await getTreeData();
    });
    onMounted(() => {});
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
            margin-left: 10px;
        }
    }
</style>
