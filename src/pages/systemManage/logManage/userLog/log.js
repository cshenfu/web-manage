const USER_LOG_TABLE_LIST_CLOUMN= [
    {
        title: '时间', 
        width:120,
        dataIndex: 'createTime',
    },
    {
        title: '日志类型',
        width:300,
        scopedSlots: 'companyName',
    },
    {
        title: '企业名称',
        width: 150,
        dataIndex: 'companyAccount',
    },
    {
        title: '用户账号',
        width: 200,
        dataIndex: 'areaName',
    },
    {
        title: '状态',
        width: 140,
        scopedSlots: 'value4',
    },
    {
        title: '客操作内容类型',
        width:160,
        dataIndex: 'companyTypeName',
    },
]


export{
    USER_LOG_TABLE_LIST_CLOUMN,
}