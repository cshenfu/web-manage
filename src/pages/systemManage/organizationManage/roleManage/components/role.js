const ROLE_TABLE_LIST_CLOUMN = [{
    title: '角色名称',
    dataIndex: 'name',
    width: 120,
    selfHeader:'selfName',
    fixed: 'left'
}, {
    title: '更新时间',
    width: 150,
    scopedSlots: 'updateTime'
}, {
    title: '更新人',
    width: 120,
    scopedSlots: 'isHaveTopographicFile'
}, {
    title: '操作',
    width: 120,
    scopedSlots: 'operation',
    fixed: 'right'
}]

const RELEVANCE_TABLE_LIST_CLOUMN = [
    {
        title: '姓名',
        dataIndex: 'name',
    },{
        title: '手机号',
        dataIndex: 'phone',
    },{
        title: '所属部门',
        dataIndex: 'name',
    },{
        title: '角色',
        scopedSlots: 'role',
    },{
        title: '操作',
        width: 120,
        scopedSlots: 'operation',
        fixed: 'right'
    }
]

export {
    ROLE_TABLE_LIST_CLOUMN,
    RELEVANCE_TABLE_LIST_CLOUMN
}