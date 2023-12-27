const USER_TABLE_LIST_CLOUMN= [
    {
        title: '适用项目', 
        width:120,
        dataIndex: 'value1',
        selfHeader:'selfName'
    },
    {
        title: '模板ID',
        dataIndex: 'value2',
    },
    {
        title: '模板名称',
        dataIndex: 'value3',
    },
    // {
    //     title: '模板分类',
    //     scopedSlots: 'value4',
    // },
    {
        title: '版本',
        scopedSlots: 'value5',
    },
    {
        title: '模板状态',
        width: 150,
        dataIndex: 'value6',
    },
    {
        title: '模板介绍',
        scopedSlots: 'value7',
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