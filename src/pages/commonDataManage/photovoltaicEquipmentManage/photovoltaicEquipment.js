const PHOTOVOLTAIC_TABLE_LIST_CLOUMN= [
    {
        title: '组件编号', 
        width:120,
        dataIndex: 'value1',
    },
    {
        title: '组件型号',
        width: 120,
        scopedSlots: 'value2',
    },
    {
        title: '制造商',
        width: 100,
        scopedSlots: 'value3',
    },
    {
        title: '价格(元/kW)',
        width: 120,
        dataIndex: 'value4',
    },
    {
        title: '组件类型',
        width: 100,
        dataIndex: 'value4',
    },
    {
        title: '组件结构图',
        width: 120,
        scopedSlots: 'value5',
    },
    {
        title: '组件特性曲线图',
        width: 140,
        scopedSlots: 'value5',
    },
    {
        title: '组件容量 (Wp)',
        width: 100,
        dataIndex: 'value5',
    },
    {
        title: '组件尺寸（mm）',
        width: 100,
        dataIndex: 'value5',
    },
    {
        title: '电池片数量(片)',
        width: 120,
        dataIndex: 'value5',
    },
    {
        title: '组件重量(kg)',
        width: 100,
        dataIndex: 'value5',
    },
    {
        title: '首年功率衰减（%）',
        width: 120,
        dataIndex: 'value5',
    },
    {
        title: '逐年衰减（%）',
        width: 100,
        dataIndex: 'value5',
    },
    {
        title: '最大功率（Wp）',
        width: 100,
        dataIndex: 'value5',
    },
    {
        title: '开路电压 (V)',
        width: 100,
        dataIndex: 'value5',
    },
    {
        title: '短路电流 (A)',
        width: 100,
        dataIndex: 'value5',
    },
    {
        title: '峰值功率电压（V）',
        width: 120,
        dataIndex: 'value5',
    },
    {
        title: '组件效率（%）',
        width: 100,
        dataIndex: 'value5',
    },
    {
        title: '工作温度（℃）',
        width: 100,
        dataIndex: 'value5',
    },
    {
        title: '开路电压和短路电流公差（%）',
        width: 190,
        dataIndex: 'value5',
    },
    {
        title: '最大保险丝额定电流（A）',
        width: 170,
        dataIndex: 'value5',
    },
    {
        title: '最大系统电压（V）',
        width: 120,
        dataIndex: 'value5',
    },
    {
        title: '安全防护等级',
        width: 120,
        dataIndex: 'value5',
    },
    {
        title: '标称工作温度（℃） ',
        width: 120,
        dataIndex: 'value5',
    },
    {
        title: '双面因子（%）',
        width: 100,
        dataIndex: 'value5',
    },
    {
        title: '防火等级',
        width: 100,
        dataIndex: 'value5',
    },
    {
        title: '短路电流温度系数（%）',
        width: 150,
        dataIndex: 'value5',
    },
    {
        title: '开路电压温度系数（%）',
        width: 150,
        dataIndex: 'value5',
    },
    {
        title: '峰值功率温度系数（%）',
        width: 160,
        dataIndex: 'value5',
    },
    {
        title: '创建时间',
        width: 120,
        dataIndex: 'value5',
    },
    {
        title: '操作',
        scopedSlots: 'operation',
        width: 120,
        fixed: 'right',
    },
]
const PROJECT_DETAIL_LOG = [{
    title: '操作时间',
    dataIndex: 'handleTime'
}, {
    title: '操作人',
    dataIndex: 'handleUser'
}, {
    title: '操作类型',
    dataIndex: 'handleType'
}, {
    title: '操作内容',
    dataIndex: 'handleCont'
}, {
    title: '备注',
    dataIndex: 'remark'
}, {
    title: '附件',
    scopedSlots: 'attachments'
}]
// 常规参数
const GENERAL_TABLE_LIST_CLOUMN =  [
    {
        title: '组件尺寸（mm）',
        dataIndex: 'ratedFrequency',
    },
    {
        title: '电池片数量',
        dataIndex: 'maxOperateTemperature',
    },
    {
        title: '重量（kg）',
        dataIndex: 'maxOperateTemperature',
    },

]
const PERFORMANCE_PARAMETER_TABLE_LIST_CLOUMN =[
    {
        title: '最大功率 (Wp)',
        dataIndex: 'ratedFrequency',
    },
    {
        title: '额定功率电压 (V)',
        dataIndex: 'ratedFrequency',
    },
    {
        title: '额定功率电流 (A)',
        dataIndex: 'ratedFrequency',
    },
    {
        title: '开路电压 (V)',
        dataIndex: 'ratedFrequency',
    },
    {
        title: '短路电流 (A)',
        dataIndex: 'ratedFrequency',
    },
    {
        title: '组件效率（%）',
        dataIndex: 'ratedFrequency',
    },
    {
        title: '首年衰减率（%）',
        dataIndex: 'ratedFrequency',
    },
    {
        title: '逐年衰减（%）',
        dataIndex: 'ratedFrequency',
    },
]
const TEMPERATURE_COEFFICIENT_TABLE_LIST_CLOUMN = [
    {
        title: '短路电流温度系数（%）',
        dataIndex: 'ratedFrequency',
    },
    {
        title: '开路电压温度系数（%）',
        dataIndex: 'maxOperateTemperature',
    },
    {
        title: '峰值功率温度系数（%）',
        dataIndex: 'maxOperateTemperature',
    },
]
// 工作参数 
const WORKING_CONDITION_TABLE_LIST_CLOUMN = [
    {
        title: '工作温度（℃）',
        dataIndex: 'maxOperateTemperature',
    },
    {
        title: '开路电压和短路电流公差(%)',
        dataIndex: 'maxOperateTemperature',
    },
    {
        title: '最大保险丝额定电流(A)',
        dataIndex: 'maxOperateTemperature',
    },
    {
        title: '安全防护等级',
        dataIndex: 'maxOperateTemperature',
    },
    {
        title: '最大系统电压（V）',
        dataIndex: 'maxOperateTemperature',
    },
    {
        title: '标称工作温度（℃）',
        dataIndex: 'maxOperateTemperature',
    },
    {
        title: '双面因子（%）',
        dataIndex: 'maxOperateTemperature',
    },
    {
        title: '组件防火等级',
        dataIndex: 'maxOperateTemperature',
    },
]
export {
    PHOTOVOLTAIC_TABLE_LIST_CLOUMN,
    PERFORMANCE_PARAMETER_TABLE_LIST_CLOUMN,
    GENERAL_TABLE_LIST_CLOUMN,
    TEMPERATURE_COEFFICIENT_TABLE_LIST_CLOUMN,
    WORKING_CONDITION_TABLE_LIST_CLOUMN,
    PROJECT_DETAIL_LOG
}