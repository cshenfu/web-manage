import { values } from "lodash"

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
        title: '代理名称',
        width:146,
        dataIndex: 'agentName',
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
    {
        label: '一键风电可研（集中式）',
        value: 1,
    },
    {
        label: '一键风电可研（分散式）',
        value: 4,
    },
    {
        label: '一键风电可研（基地项目）',
        value: 5,
    },
    { value: 2, label: 'AI找风资源' },
    { value: 3, label: '项目建议书' },
    
]
// 光御服务名称
const LIGHT_SERVICE_TYPE_OPTIONS = [
    { value: 10, label: '一键光伏可研' },
]
// 气象精灵
const GAUGE_SERVICE_TYPE_OPTIONS = [
    { value: 100, label: 'ERA5数据下载' },
    { value: 101, label: '气象精灵数据下载' },
]
// 所有的套餐服务
const ALL_SERVICE_TYPE_OPTIONS = [
    {
        label:'天机平台',
        value: 'tianJiPlatform',
        children:[
            {
                label:'风范AI',
                value:'wind',
                children: [
                    { value: 1, label: '一键风电可研（集中式）' },
                    { value: 4, label: '一键风电可研（分散式）' },
                    { value: 5, label: '一键风电可研（基地项目）' },
                    { value: 2, label: 'AI找风资源' },
                    { value: 3, label: '项目建议书' },
                ]
            },
            {
                label: '光御AI',
                value:'light',
                children: [
                    { value: 10, label: '一键光伏可研' },
                    { value: 11, label: '项目建议书' },
                ]
            }
        ]
    },
    {
        label:'天同平台',
        value:'tiantongPlatform',
        children:[
            {
                label: '风电工具',
                value:'windUntils',
                children: [
                    { value: 101, label: '测风塔分析' },

                ]
            },
            {
                label: '气象精灵',
                value:'weather',
                children: [
                    { value: 120, label: 'ERA5数据下载' },
                    { value: 121, label: '气象精灵数据下载' },

                ]
            }
        ]
    }


]
// 根据传入的key与数据源，筛选出对应的数据
const filterData = (key, data) => {
    let result  = data.filter(item => item.value == key)
    return  result.length > 0 ?result[0].label : '--'
}
// 服务列表tabs
const PACKAGE_TAB_LISTS = [
    {
        label: '全部',
        value: 0,
    },
    {
        label: '生效中',
        value:  1,
    }, 
    {
        label: '30天临到期',
        value: 2,
    }, 
    {
        label: '15天临到期',
        value: 3,
    }, 
    {
        label: '已到期',
        value: 4,
    },
    {
        label: '已结束',
        value: 5,
    },
]
const PACKAGE_TABLE_LIST_CLOUMN= [
    {
        title: '客户编码', 
        dataIndex: 'companyCode',
        selfHeader:'selfName'
    },
    {
        title: '客户主体名称',
        width:300,
        scopedSlots: 'companyName',
    },
    {
        title: '服务功能',
        dataIndex: 'itemTypeName',
    },
    {
        title: '服务类型',
        dataIndex: 'isTryName',
    },
    {
        title: '服务期限',
        scopedSlots: 'packageTerm',
    },
    {
        title: '总次数/剩余次数',
        scopedSlots: 'packageCount',
    },
    {
        title: '创建时间',
        dataIndex: 'createTime',
    },
    {
        title: '操作',
        scopedSlots: 'operation',
        width:136,
        fixed: 'right',
    },
]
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
    PACKAGE_TAB_LISTS,
    PACKAGE_TABLE_LIST_CLOUMN,
    filterData,
    LIGHT_SERVICE_TYPE_OPTIONS,
    GAUGE_SERVICE_TYPE_OPTIONS,
    ALL_SERVICE_TYPE_OPTIONS
}