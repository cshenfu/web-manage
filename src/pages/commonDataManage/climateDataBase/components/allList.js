const USER_TABLE_LIST_CLOUMN= [
    {
        title: '数据编号', 
        width:120,
        dataIndex: 'value1',
        selfHeader:'selfName'
    },
    {
        title: '区域',
        dataIndex: 'value2',
    },
    {
        title: '省数据',
        dataIndex: 'value3',
    },
    {
        title: '市总量/覆盖量/覆盖率',
        scopedSlots: 'value4',
    },
    {
        title: '区总量/覆盖量/覆盖率',
        scopedSlots: 'value5',
    },
    {
        title: '数据类型',
        width: 150,
        dataIndex: 'value6',
    },
    {
        title: '雷暴日',
        scopedSlots: 'value7',
    },
    {
        title: '更新时间',
        scopedSlots: 'value8',
    },
    {
        title: '操作',
        scopedSlots: 'operation',
        width:136,
        fixed: 'right',
    },
]
export{
    USER_TABLE_LIST_CLOUMN
}