const POWER_TABLE_LIST_CLOUMN= [
    {
        title: '数据编号', 
        width:120,
        dataIndex: 'powerGridCode',
    },
    {
        title: '所属区域',
        width: 180,
        scopedSlots: 'areaData',
    },
    {
        title: '省数据',
        width: 180,
        dataIndex: 'value111', // Todo 需要确认一下字段
    },
    {
        title: '关联项目编号',
        width: 140,
        scopedSlots: 'projectCodes',
    },
    {
        title: '数据状态',
        width: 100,
        scopedSlots: 'statusName',
    },
    {
        title: '拐点坐标',
        width: 100,
        scopedSlots: 'isLocations',
    },
    {
        title: '电网现状',
        width: 100,
        scopedSlots: 'isCurrentPowerGrid	',
    },
    {
        title: '电源现状',
        width:100,
        scopedSlots: 'isCurrentPowerSupply',
    },
    {
        title: '用电量及负荷发展水平',
        width: 200,
        scopedSlots: 'isElectricityConsumptionDevLevel',
    },
    {
        title: '与周边电网联系',
        width: 140,
        scopedSlots: 'isPowerGridSurroundRela',
    },
    {
        title: '500kV电网存在问题',
        width: 160,
        scopedSlots: 'isV500PowerGridProblem',
    },
    {
        title: '附件',
        width: 120,
        scopedSlots: 'filePath',
    },
    {
        title: '更新时间',
        width: 160,
        dataIndex: 'value13',
    },
    {
        title: '操作',
        scopedSlots: 'operation',
        width:160,
        fixed: 'right',
    },
]
const USER_DETAIL_LOG = [{
    title: '操作时间',
    dataIndex: 'handleTime'
}, {
    title: '操作人',
    dataIndex: 'handleUser'
}, {
    title: '操作类型',
    scopedSlots: 'handleType'
}, {
    title: '操作内容',
    dataIndex: 'handleCont'
}, {
    title: '备注',
    dataIndex: 'remark'
}, {
    title: '附件',
    scopedSlots: 'attachments'
}]
// 用户数据状态
const USER_STATUS =  [
    {
        label: '系统解析',
        value: 1,
        className: 'pending-icon'
    },
    {
        label: '已核对',
        value: 2,
        className:'finish-icon'
    },
    {
        label: '解析失败',
        value: 3,
        className:'bind-icon'
    },
];
// 公共数据状态
const PUBLIC_STATUS =  [
    {
        label: '已开放',
        value: 1,
        className: 'pending-icon'
    },
    {
        label: '已禁用',
        value: 2,
        className:'finish-icon'
    }
];
export{
    POWER_TABLE_LIST_CLOUMN,
    USER_DETAIL_LOG,
    USER_STATUS,
    PUBLIC_STATUS
}