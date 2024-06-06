const ENCRYPY_TABLE_LIST_CLOUMN = [{
    title: '设备编码',
    dataIndex: 'code'
}, 
{
    title: '厂商序列号',
    dataIndex: 'codeNumber'
},
{
    title: '绑定状态',
    scopedSlots: 'state'
}, 
{
    title: '绑定账号',
    dataIndex: 'account'
},
{
    title: '原因',
    scopedSlots: 'value2'
},
{
    title: '最近登录时间',
    dataIndex: 'lastTime'
}, {
    title: '创建时间',
    dataIndex: 'createTime'
}, {
    title: '操作',
    scopedSlots: 'operation'
}]

export {
    ENCRYPY_TABLE_LIST_CLOUMN
}