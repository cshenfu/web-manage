const LAND_AREA_CLOUMN = [
    {
        title: '项目', 
        dataIndex: 'projectName',
    },
    {
        title: '占地面积（㎡）', 
        dataIndex: 'area',
    },
    {
        title: '调整占地面积（㎡）', 
        scopedSlots: 'adjustArea',
    },
    {
        title: '占地面积（亩）', 
        dataIndex: 'area',
    },
    {
        title: '调整占地面积（亩）', 
        scopedSlots: 'adjustArea',
    },
    {
        title: '备注', 
        dataIndex: 'remark',
    },
    {
        title: '调整备注', 
        scopedSlots: 'adjustRemark',
    },
]

export {
    LAND_AREA_CLOUMN
}