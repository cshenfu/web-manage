const STAFF_TABLE_LIST_CLOUMN = [{
    title: '用户名',
    dataIndex: 'geologyCode',
    width: 120,
    selfHeader:'selfName',
    fixed: 'left'
}, {
    title: '姓名',
    width: 120,
    dataIndex: 'name'
}, {
    title: '手机号',
    width: 120,
    dataIndex: 'phone'
}, {
    title: '所属部门',
    width: 120,
    scopedSlots: 'status'
},{
    title: '角色',
    width: 120,
    scopedSlots: 'isHaveLocationFile'
}, {
    title: '创建时间',
    width: 150,
    scopedSlots: 'updateTime'
}, {
    title: '创建人',
    width: 120,
    scopedSlots: 'isHaveTopographicFile'
}, {
    title: '操作',
    width: 120,
    scopedSlots: 'operation',
    fixed: 'right'
}]

export {
    STAFF_TABLE_LIST_CLOUMN
}