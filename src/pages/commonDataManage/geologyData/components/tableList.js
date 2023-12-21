const GEOLOGY_TABLE_LIST_CLOUMN = [{
    title: '数据编号',
    dataIndex: 'codeNumber',
    width: 120,
    selfHeader:'selfName'
}, {
    title: '所属区域',
    width: 120,
    dataIndex: 'address'
}, {
    title: '关联项目编号',
    dataIndex: 'progressNumber'
}, {
    title: '数据状态',
    scopedSlots: 'dataState'
}, {
    title: '拐点坐标',
    scopedSlots: 'point'
}, {
    title: '地形图文件',
    scopedSlots: 'mapFile'
}, {
    title: '粗糙度文件',
    scopedSlots: 'roughFile'
}, {
    title: '岩土层厚度/承载力特征值',
    scopedSlots: 'value1'
}, {
    title: '区域地质信息',
    scopedSlots: 'value2'
}, {
    title: '场区地质条件与评价',
    scopedSlots: 'value3'
}, {
    title: '地震参数信息',
    scopedSlots: 'value4'
}, {
    title: '区域水文情况',
    scopedSlots: 'value5'
}, {
    title: '结论与建议',
    scopedSlots: 'value6'
}, {
    title: '附件',
    scopedSlots: 'value7'
}, {
    title: '更新时间',
    dataIndex: 'updateTime'
}, {
    title: '操作',
    width: 120,
    scopedSlots: 'operation',
    fixed: 'right'
}]

export {
    GEOLOGY_TABLE_LIST_CLOUMN
}