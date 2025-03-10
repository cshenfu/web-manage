const AGENT_TABLE_LIST_CLOUMN = [
    {
        title: '代理公司名称', 
        dataIndex: 'name',
    },
    {
        title: '代理账号', 
        dataIndex: 'account',
    },
    {
        title: '密钥', 
        dataIndex: 'secret',
    },
    {
        title: '联系人/手机号码',
        width: 200,
        scopedSlots: 'customerNameAndphoneNum',
    },
    {
        title: '企业邮箱',
        dataIndex: 'email',
    },
    {
        title: '所在部门',
        dataIndex: 'dept',
    },
    
    {
        title: '职务',
        // width: 150,
        dataIndex: 'post',
    },
    {
        title: '创建时间',
        width: 150,
        dataIndex: 'createTime',
    },
    {
        title: '操作',
        scopedSlots: 'operation',
        width:136,
        fixed: 'right',
    }
]
export {
    AGENT_TABLE_LIST_CLOUMN
}