import { ossClientInfo } from '@/assets/js/static';
// 风电定额表头
const WIND_BUDGET_HEADER = [
    {
        title: '定额目录',
        dataIndex: 'quotaCatalog',
    },
    {
        title: '年份',
        dataIndex: 'year',
    },

    {
        title: '操作',
        scopedSlots: 'operation',
        width: 160,
        fixed: 'right',
    },
];
// 人员定额表头
const PERSON_PRICE_TABLE_HEADER = [
    {
        title: '备注',
        dataIndex: 'remarks',
    },
];
// 其他相同的备注
const OTHER_SOURCE_HEADER = [
    {
        title: '数据来源',
        dataIndex: 'scopeMethod',
    },
];
//  通用型号
const COMMON_PRICE_HEADER = [
    {
        title: '型号',
        dataIndex: 'model',
    },
];
// 机械类别
const MECHANICAL_PRICE_HEADER = [
    {
        title: '类别',
        dataIndex: 'category',
    },
];
// 通用表头
const GENERAL_TABLE_HEADER = [
    {
        title: '编码',
        dataIndex: 'unitPriceCode',
    },
    {
        title: '名称',
        dataIndex: 'unitPriceName',
    },
    {
        title: '单位',
        dataIndex: 'unit',
    },
    {
        title: '数量',
        dataIndex: 'quantity',
    },
    {
        title: '单价（元）',
        dataIndex: 'unitPrice',
    },
];
// 清单信息表头
const INV_LISTHEADER = [
    {
        title: '编号',
        dataIndex: 'unitPriceCode',
    },
    {
        title: '费用类型',
        dataIndex: 'priceType',
    },
    {
        title: '型号',
        dataIndex: 'model',
    },
    {
        title: '单位',
        dataIndex: 'unit',
    },
    {
        title: '单价(元)',
        dataIndex: 'quotaUnitPrice',
    },
    {
        title: '数量',
        dataIndex: 'quantity',
    },
    {
        title: '小计（元）',
        dataIndex: 'subtotal',
    },
];
// 单价基本信息
const PRICE_BASE_INFO = [
    // format: (v) => Number(v).toFixed(2)
    { label: '费用编码', field: 'unitPriceCode', span: 1 },
    { label: '费用名称', field: 'unitPriceName', span: 1 },
    { label: '计量单位', field: 'unit', span: 1 },
    { label: '型号', field: 'model', span: 1 },
    {
        label: '类别',
        field: 'category',
        span: 1,
    },
    {
        label: '数量',
        field: 'quantity',
        span: 1,
    },
    {
        label: '一类费用（元）',
        field: 'firstTotal',
        span: 1,
    },
    {
        label: '二类费用（元）',
        field: 'secondTotal',
        span: 1,
    },
    {
        label: '单价',
        field: 'unitPrice',
        span: 1,
    },
    {
        label: '备注',
        field: 'remarks',
        span: 3,
    },
    {
        label: '来源',
        field: 'scopeMethod',
        span: 3,
    },
];
// 清单信息表头
const QUOTA_LIST_HEADER = [
    {
        title: '编号',
        dataIndex: 'unitPriceCode',
    },
    {
        title: '费用类型',
        dataIndex: 'priceType',
    },
    {
        title: '型号',
        dataIndex: 'model',
    },
    {
        title: '单位',
        dataIndex: 'unit',
    },
    {
        title: '单价(元)',
        dataIndex: 'quotaUnitPrice',
    },
    {
        title: '数量',
        dataIndex: 'quantity',
    },
    {
        title: '小计（元）',
        dataIndex: 'subtotal',
    },
];
//  定额基本信息
const QUOTA_BASE_INFO = [
    { label: '定额编号', field: 'quotaCode', span: 3 },
    { label: '定额名称', field: 'quotaName', span: 3 },
    { label: '计量单位', field: 'unit', span: 3 },
    { label: '计量数量', field: 'quantity', format: (v) => Number(v).toFixed(1), span: 3 },
    {
        label: '适用范围',
        field: 'scopeMethod',
        isLongText: false, // 长文本
        placeholder: '--', // 占位符
        span: 3,
    },
    {
        label: '工作内容',
        field: 'workContent',
        isLongText: false,
        placeholder: '--',
        span: 3,
    },
    {
        label: '备注',
        field: 'remarks',
        isLongText: false,
        placeholder: '无',
        span: 3,
    },
];
// 定额详细列表
const QUOTA_DETAIL_CLOUMN = [
    {
        title: '定额编码',
        dataIndex: 'quotaCode',
    },
    {
        title: '定额名称',
        dataIndex: 'quotaName',
    },
    {
        title: '计量单位',
        dataIndex: 'unit',
    },
    {
        title: '计量数量',
        dataIndex: 'quantity',
    },
    {
        title: '操作',
        scopedSlots: 'operation',
        width: 160,
        fixed: 'right',
    },
];
// 模版链接
const TEMPLATE_LINK = {
    wind: {
        price: `https://whln-prod-public.${ossClientInfo.endPointShort}/template/%E5%9F%BA%E7%A1%80%E5%8D%95%E4%BB%B7%E5%AF%BC%E5%85%A5%E6%A8%A1%E6%9D%BF.xlsx`,
        quota: `https://whln-prod-public.${ossClientInfo.endPointShort}/template/%E5%AE%9A%E9%A2%9D%E5%AF%BC%E5%85%A5%E6%A8%A1%E6%9D%BF.xlsx`,
    },
};
/**
 * 预处理树形数据，构建id到节点的映射（优化查询性能）
 * @param {Array} treeData - 原始树形数据
 * @returns {Map} - key为节点id，value为节点对象的Map
 */
const buildNodeMap = (treeData) => {
    const nodeMap = new Map();
    // 递归遍历所有节点，存入Map
    function traverse(nodes) {
        if (!nodes || !Array.isArray(nodes)) return;
        for (const node of nodes) {
            nodeMap.set(node.id, node);
            traverse(node.children);
        }
    }
    traverse(treeData);
    return nodeMap;
};

/**
 * 根据选中的id和预处理的nodeMap，快速获取所有父级层级关系
 * @param {Map} nodeMap - 预处理的id→节点映射
 * @param {number} selectedId - 选中的节点id
 * @returns {Array} - 从根节点到选中节点的父级数组（按层级从高到低）
 */
const getParentHierarchyOptimized = (nodeMap, selectedId) => {
    const hierarchy = [];
    let currentNode = nodeMap.get(selectedId);

    if (!currentNode) return hierarchy;
    while (currentNode) {
        hierarchy.unshift({
            ...currentNode,
        });
        currentNode = currentNode.parentId !== null ? nodeMap.get(currentNode.parentId) : null;
    }

    return hierarchy;
};
// 单位
const UNIT_OPTIONS = [
    { label: 'm', value: 'm' },
    { label: 'm²', value: 'm²' },
    { label: 'm³', value: 'm³' },
    { label: '台班', value: '台班' },
    { label: '台', value: '台' },
    { label: '工日', value: '工日' },
    { label: '工时', value: '工时' },
    { label: 't', value: 't' },
    { label: 'kg', value: 'kg' },
    { label: 'kWh', value: 'kWh' },
    { label: '件', value: '件' },
    { label: '副', value: '副' },
    { label: '张', value: '张' },
    { label: '元', value: '元' },
];

// 新增人工单价
const LABOR_UNIT_PRICE = [
    {
        title: '编号',
        dataIndex: 'code',
        placeholder: '请输入编号',
        required: true,
        formTypes: 'input',
        width: 120,
    },

    {
        title: '名称',
        dataIndex: 'name',
        placeholder: '请输入名称',
        required: true,
        formTypes: 'input',
        width: 120,
    },
    {
        title: '型号',
        dataIndex: 'model',
        placeholder: '请输入型号',
        required: true,
        formTypes: 'input',
        width: 120,
    },
    {
        title: '单位',
        dataIndex: 'unit',
        placeholder: '请选择单位',
        required: true,
        formTypes: 'select',
        options: [...UNIT_OPTIONS],
        width: 120,
    },
    {
        title: '单价（元）',
        dataIndex: 'price',
        placeholder: '请输入单价',
        required: true,
        formTypes: 'input',
        width: 120,
    },

];

export {
    WIND_BUDGET_HEADER,
    PERSON_PRICE_TABLE_HEADER,
    GENERAL_TABLE_HEADER,
    OTHER_SOURCE_HEADER,
    INV_LISTHEADER,
    QUOTA_DETAIL_CLOUMN,
    MECHANICAL_PRICE_HEADER,
    PRICE_BASE_INFO,
    QUOTA_BASE_INFO,
    TEMPLATE_LINK,
    COMMON_PRICE_HEADER,
    QUOTA_LIST_HEADER,
    buildNodeMap,
    getParentHierarchyOptimized,
    LABOR_UNIT_PRICE
};
