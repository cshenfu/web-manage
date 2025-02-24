// 风电定额表头
const WIND_BUDGET_HEADER = [
    {
        title: '定额目录',
        dataIndex: 'type',
    },
    {
        title: '年份', 
        dataIndex: 'code',
    },

    {
        title: '操作',
        scopedSlots: 'operation',
        width:160,
        fixed: 'right',
    },
]
// 人员定额表头
const PERSON_PRICE_TABLE_HEADER = [
    {
        title: '备注',
        dataIndex: 'code',
    },
]
// 其他相同的备注
const OTHER_SOURCE_HEADER= [
    {
        title: '数据来源',
        dataIndex: 'code',
    },
]
// 通用表头
const GENERAL_TABLE_HEADER = [
    {
        title: '编码',
        dataIndex: 'code',
    },
    {
        title: '名称',
        dataIndex: 'name',
    },
    {
        title: '单位',
        dataIndex: 'unit',
    },
    {
        title: '数量',
        dataIndex: 'num',
    },
    {
        title: '单价（元）',
        dataIndex: 'price',
    },
]
// 清单信息表头
const INV_LISTHEADER  = [
    {
        title: '编号',
        dataIndex: 'code',
    },
    {
        title: '型号',
        dataIndex: 'code',
    },
    {
        title: '单位',
        dataIndex: 'unit',
    },
    {
        title: '单价(元)',
        dataIndex: 'unit',
    },
    {
        title: '数量',
        dataIndex: 'num',
    },
    {
        title: '小计（元）',
        dataIndex: 'unit',
    },
]
// 定额详细列表
const QUOTA_DETAIL_CLOUMN = [
    {
        title: '定额编码',
        dataIndex: 'unit',
    },
    {
        title: '定额名称',
        dataIndex: 'unit',
    },
    {
        title: '计量单位',
        dataIndex: 'num',
    },
    {
        title: '计量数量',
        dataIndex: 'unit',
    },
    {
        title: '操作',
        scopedSlots: 'operation',
        width:160,
        fixed: 'right',
    },
]
export {
    WIND_BUDGET_HEADER,
    PERSON_PRICE_TABLE_HEADER,
    GENERAL_TABLE_HEADER,
    OTHER_SOURCE_HEADER,
    INV_LISTHEADER,
    QUOTA_DETAIL_CLOUMN
}