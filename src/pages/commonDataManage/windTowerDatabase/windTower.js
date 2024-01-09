const WIND_TOWER_TABLE_LIST_CLOUMN= [
    {
        title: '数据编号', 
        width:120,
        dataIndex: 'value1',
        selfHeader:'selfName'
    },
    {
        title: '测风塔号', 
        width:120,
        dataIndex: 'value4',
    },
    {
        title: '所属区域',
        width: 180,
        dataIndex: 'value2',
    },
    {
        title: '省数据',
        width: 120,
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
        title: '经纬度',
        width: 160,
        scopedSlots: 'value6',
    },
    {
        title: '海拔/m',
        width: 100,
        scopedSlots: 'value7',
    },
    {
        title: '测风周期',
        width:180,
        dataIndex: 'value8',
    },
    {
        title: '层数/最高层',
        width: 150,
        dataIndex: 'value9',
    },
    {
        title: '总数据/条',
        width: 140,
        dataIndex: 'value10',
    },
    {
        title: '是否已插补',
        width: 160,
        scopedSlots: 'value11',
    },
    {
        title: '高度层',
        width: 160,
        scopedSlots: 'value12',
    },
    {
        title: '方差风速',
        width: 120,
        scopedSlots: 'value13',
    },
    {
        title: '温度层',
        width: 120,
        scopedSlots: 'value14',
    },
    {
        title: '压强',
        width: 120,
        scopedSlots: 'value15',
    },
    {
        title: '风向',
        width: 120,
        scopedSlots: 'value16',
    },
    {
        title: '附件',
        width: 120,
        scopedSlots: 'value17',
    },
    {
        title: '更新时间',
        width: 160,
        dataIndex: 'value19',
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
    WIND_TOWER_TABLE_LIST_CLOUMN,
    USER_DETAIL_LOG
}