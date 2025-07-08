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
};
