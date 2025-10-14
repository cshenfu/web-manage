// 道路量表
const ENGINEERING_CLOUMN = [
{
    title: '项目', 
    width:120,
    dataIndex: 'projectName',
},
{
    title: '单位', 
    width:120,
    dataIndex: 'unit',
},
{
    title: '数量', 
    width:120,
    dataIndex: 'quality',
},
{
    title: '调整数量', 
    width:120,
    scopedSlots: 'adjustNum',
},
{
    title: '备注', 
    width:120,
    dataIndex: 'remark',
},
{
    title: '调整备注', 
    width:120,
    scopedSlots: 'adjustRemark',
}]


export {
    ENGINEERING_CLOUMN
}