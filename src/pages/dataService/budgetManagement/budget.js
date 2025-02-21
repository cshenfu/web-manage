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
export {
    WIND_BUDGET_HEADER,
    PERSON_PRICE_TABLE_HEADER,
    GENERAL_TABLE_HEADER,
    OTHER_SOURCE_HEADER
}