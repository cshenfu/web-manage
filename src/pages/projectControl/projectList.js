const PROJECT_TABLE_LIST_CLOUMN= [
    {
        title: '项目编号', 
        width:120,
        dataIndex: 'value1',
        selfHeader:'selfName'
    },
    {
        title: '客户名称',
        width:250,
        dataIndex: 'value2',
    },
    {
        title: '项目区域',
        width: 250,
        dataIndex: 'value3',
    },
    {
        title: '项目名称',
        width: 400,
        dataIndex: 'value4',
    },
    {
        title: '计算节点',
        width: 100,
        scopedSlots: 'value5',
    },
    {
        title: '状态',
        width:160,
        scopedSlots: 'value6',
    },
    {
        title: '队列顺序',
        width: 150,
        scopedSlots: 'value7',
    },
    {
        title: '原因',
        width:200,
        scopedSlots: 'value8',
    },
    {
        title: '当前已耗时',
        width:150,
        dataIndex: 'value9',
    },
    {
        title: '累计耗时',
        width:100,
        dataIndex: 'value10',
    },
    {
        title: '场区覆盖面积',
        width:146,
        dataIndex: 'value11',
    },
    {
        title: '总容量/本期容量',
        width:146,
        scopedSlots: 'value12',
    },
    {
        title: '创建时间',
        width:146,
        dataIndex: 'value11',
    },
    {
        title: '创建时间',
        width:146,
        dataIndex: 'value11',
    },
    {
        title: '操作',
        scopedSlots: 'operation',
        width:164,
        fixed: 'right',
    },
]

export{
    PROJECT_TABLE_LIST_CLOUMN,

}