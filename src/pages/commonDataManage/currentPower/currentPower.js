const POWER_TABLE_LIST_CLOUMN= [
    {
        title: '数据编号', 
        width:120,
        dataIndex: 'value1',
        selfHeader:'selfName'
    },
    {
        title: '所属区域',
        width: 180,
        dataIndex: 'value2',
    },
    {
        title: '省数据',
        width: 180,
        dataIndex: 'value111',
    },
    {
        title: '关联项目编号',
        width: 140,
        scopedSlots: 'value3',
    },
    {
        title: '数据状态',
        width: 100,
        scopedSlots: 'value5',
    },
    {
        title: '拐点坐标',
        width: 100,
        scopedSlots: 'value6',
    },
    {
        title: '电网现状',
        width: 100,
        scopedSlots: 'value7',
    },
    {
        title: '电源现状',
        width:100,
        scopedSlots: 'value8',
    },
    {
        title: '用电量及负荷发展水平',
        width: 200,
        scopedSlots: 'value9',
    },
    {
        title: '与周边电网联系',
        width: 140,
        scopedSlots: 'value10',
    },
    {
        title: '500kV电网存在问题',
        width: 160,
        scopedSlots: 'value11',
    },
    {
        title: '附件',
        width: 120,
        scopedSlots: 'value12',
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
export{
    POWER_TABLE_LIST_CLOUMN,
    USER_DETAIL_LOG
}