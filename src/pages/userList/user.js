const USER_TABLE_LIST_CLOUMN= [
    {
        title: '客户编码', 
        width:120,
        dataIndex: 'companyCode',
        selfHeader:'selfName'
    },
    {
        title: '客户主体名称',
        width:300,
        scopedSlots: 'companyName',
    },
    {
        title: '账号',
        width: 150,
        dataIndex: 'companyAccount',
    },
    {
        title: '区域',
        width: 200,
        dataIndex: 'areaName',
    },
    // {
    //     title: '状态',
    //     width: 140,
    //     scopedSlots: 'value4',
    // },
    {
        title: '客户类型',
        width:160,
        dataIndex: 'companyTypeName',
    },
    {
        title: '使用方式',
        width: 150,
        dataIndex: 'useTypeName',
    },
    {
        title: '公司类别',
        width:200,
        dataIndex: 'companyLevelName',
    },
    {
        title: '账号状态',
        width:100,
        scopedSlots: 'isFreeze',
    },
    {
        title: '服务状态',
        width:100,
        scopedSlots: 'isStopUse',
    },
    {
        title: '分公司数',
        width:146,
        dataIndex: 'sonCount',
    },
    {
        title: '服务信息',
        width:146,
        scopedSlots: 'packageInfo',
    },
    {
        title: '设备绑定',
        width:146,
        scopedSlots: 'deviceBind',
    },
    {
        title: '客户经理',
        width:146,
        scopedSlots: 'accountManagerName',
    },
    {
        title: '创建时间',
        width:146,
        dataIndex: 'createTime',
    },
    {
        title: '操作',
        scopedSlots: 'operation',
        width:136,
        fixed: 'right',
    },
]
const DRAFT_TABLE_LIST_CLOUMN= [
    {
        title: '项目编号', 
        dataIndex: 'value1',
        selfHeader:'selfName'
    },
    {
        title: '项目名称',
        dataIndex: 'value2',
    },
    {
        title: '项目区域',
        dataIndex: 'value3',
    },
    {
        title: '总容量/本期容量',
        scopedSlots: 'value5',
    },
   
    {
        title: '创建时间',
        dataIndex: 'value11',
    },
    {
        title: '操作',
        scopedSlots: 'operation',
    },
]
const HISTORY_TABLE_LIST_CLOUMN = [
    {
        title: '项目编号', 
        dataIndex: 'value1',
        selfHeader:'selfName'
    },
    {
        title: '项目名称',
        dataIndex: 'value2',
    },
    {
        title: '项目区域',
        dataIndex: 'value3',
    },
    {
        title: '状态',
        scopedSlots: 'value4',
    },
    {
        title: '总容量/本期容量',
        scopedSlots: 'value5',
    },
    {
        title: '总投资金额',
        dataIndex: 'value6',
    },
    {
        title: '项目资金比例',
        scopedSlots: 'value7',
    },
    {
        title: '收益率',
        scopedSlots: 'value8',
    },
    {
        title: '创建时间',
        dataIndex: 'value11',
    },
    {
        title: '操作',
        scopedSlots: 'operation',
        width:116,
        fixed: 'right',
    },
]
const STOP_USER_STATUS_OPTIONS= [
    { value: 0, label: '正常' },
    { value: 1, label: '已停用' },
]
// 账号状态
const USER_STATUS_OPTIONS= [
    { value: 0, label: '正常' },
    { value: 1, label: '已冻结' },
]
// 公司类别
const COMPANY_LEVEL_OPTIONS= [
    { value: 1, label: '总公司' },
    { value: 2, label: '二级公司' },
    { value: 3, label: '三级公司' },
    { value: 4, label: '四级公司' },
]
// 服务类型
const PACKAGE_TYPE_OPTIONS= [
    { value: 1, label: '试用套餐' },
    { value: 0, label: '按次收费' },
]
// 公司类型
const COMPANY_TYPE_OPTIONS= [
    { value: 1, label: '国企' },
    { value: 2, label: '央企' },
    { value: 3, label: '民企' },
]
// 使用方式
const USE_TYPE_OPTIONS= [
    { value: 1, label: '公有云' },
    { value: 2, label: '私有部署' },
]
// 绑定状态
const BIND_TYPE_OPTIONS= [
    { value: 1, label: '未绑定' },
    { value: 2, label: '已绑定' },
]
// 服务名称
const SERVICE_TYPE_OPTIONS = [
    { value: 1, label: '一键风电可研' },
    { value: 2, label: 'AI找风资源' },
    { value: 3, label: '风电项目建议书' },
]
// 根据传入的key与数据源，筛选出对应的数据
const filterData = (key, data) => {
    let result  = data.filter(item => item.value == key)
    return  result.length > 0 ?result[0].label : '--'
}
export{
    USER_TABLE_LIST_CLOUMN,
    DRAFT_TABLE_LIST_CLOUMN,
    HISTORY_TABLE_LIST_CLOUMN,
    STOP_USER_STATUS_OPTIONS,
    COMPANY_LEVEL_OPTIONS,
    COMPANY_TYPE_OPTIONS,
    PACKAGE_TYPE_OPTIONS,
    USE_TYPE_OPTIONS,
    USER_STATUS_OPTIONS,
    BIND_TYPE_OPTIONS,
    SERVICE_TYPE_OPTIONS,
    filterData
}