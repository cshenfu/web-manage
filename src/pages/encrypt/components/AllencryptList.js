const ENCRYPY_TABLE_LIST_CLOUMN = [{
    title: '设备编码',
    dataIndex: 'keyCode'
}, 
{
    title: '厂商序列号',
    dataIndex: 'ukeyId'
},
{
    title: '绑定状态',
    scopedSlots: 'type'
}, 
{
    title: '绑定账号',
    dataIndex: 'companyCode'
},
{
    title: '原因',
    dataIndex: 'reason'
},
{
    title: '最近登录时间',
    scopedSlots: 'lastLoginTime'
}, {
    title: '创建时间',
    scopedSlots: 'createTime'
}, {
    title: '操作',
    scopedSlots: 'operation'
}]

export {
    ENCRYPY_TABLE_LIST_CLOUMN
}