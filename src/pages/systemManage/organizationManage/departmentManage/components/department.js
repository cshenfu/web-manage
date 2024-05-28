const DEPARTMENT_TABLE_LIST_CLOUMN = [{
    title: '部门名称',
    dataIndex: 'geologyCode',
    width: 120,
    selfHeader:'selfName',
    fixed: 'left'
}, {
    title: '层级',
    width: 120,
    dataIndex: 'name'
},{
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

export {
    DEPARTMENT_TABLE_LIST_CLOUMN
}