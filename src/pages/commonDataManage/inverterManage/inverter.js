const INVERTER_TABLE_LIST_CLOUMN= [
    {
        title: '逆变器编号', 
        width:120,
        dataIndex: 'value1',
    },
    {
        title: '逆变器型号',
        width: 120,
        scopedSlots: 'value2',
    },
    {
        title: '制造商',
        width: 100,
        scopedSlots: 'value3',
    },
    {
        title: '设备类型',
        width: 100,
        scopedSlots: 'value4',
    },
    {
        title: '设备容量（kW）',
        width: 160,
        scopedSlots: 'value5',
    },
    {
        title: '设备尺寸（mm）',
        width: 160,
        dataIndex: 'value5',
    },
    {
        title: '重量（kg）',
        width: 120,
        dataIndex: 'value5',
    },
    {
        title: '相对湿度',
        width: 100,
        dataIndex: 'value5',
    },
    {
        title: '防护等级',
        width: 100,
        dataIndex: 'value5',
    },
    {
        title: '工作温度范围（℃）',
        width: 170,
        dataIndex: 'value5',
    },
    {
        title: '最高工作海拔（m）',
        width: 170,
        dataIndex: 'value5',
    },
    {
        title: '工作湿度范围（%）',
        width: 160,
        dataIndex: 'value5',
    },
    {
        title: '冷却方式',
        width: 100,
        dataIndex: 'value5',
    },
    {
        title: '拓扑',
        width: 80,
        dataIndex: 'value5',
    },
    {
        title: '输入端子',
        width: 100,
        dataIndex: 'value5',
    },
    {
        title: '输出端子',
        width: 100,
        dataIndex: 'value5',
    },
    {
        title: '最大效率（%）',
        width: 140,
        dataIndex: 'value5',
    },
    {
        title: '中国效率（%）',
        width: 140,
        dataIndex: 'value5',
    },
    {
        title: '最大输入电压（V）',
        width: 180,
        dataIndex: 'value5',
    },
    {
        title: '最小输入电压/启动电压（V）',
        width: 130,
        dataIndex: 'value5',
    },
    {
        title: 'MPPT电压范围（V）',
        width: 170,
        dataIndex: 'value5',
    },
    {
        title: '满载MPPT最大功率跟踪范围(V)',
        width: 160,
        dataIndex: 'value5',
    },
    {
        title: '最大输入电压（V）',
        width: 160,
        dataIndex: 'value5',
    },
    {
        title: '额定输入电压（V）',
        width: 160,
        dataIndex: 'value5',
    },
    {
        title: '输入端子最大允许电流（A）',
        width: 140,
        dataIndex: 'value5',
        selfHeader:'selfName'
    },
    {
        title: 'MPPT数量（个）',
        width: 160,
        dataIndex: 'value5',
    },
    {
        title: '每路MPPT最大输入组串数（个）',
        width: 150,
        dataIndex: 'value5',
    },
    {
        title: '最大输入电流（A）',
        width: 160,
        dataIndex: 'value5',
    },
    {
        title: '最大直流短路电流(A)',
        width: 120,
        dataIndex: 'value5',
    },
    {
        title: '额定输出功率（kW）',
        width: 120,
        dataIndex: 'value5',
    },
    {
        title: '最大输出功率（kW）',
        width: 120,
        dataIndex: 'value5',
    },    
    {
        title: '额定电网电压/额定输出电压（V））',
        width: 120,
        scopedSlots: 'value5',
    },
    {
        title: '功率因数',
        width: 120,
        dataIndex: 'value5',
    },
    {
        title: '额定电网频率/输出电压频率（Hz）',
        width: 120,
        scopedSlots: 'value5',
    },
    {
        title: '额定输出电流(A)',
        width: 120,
        dataIndex: 'value5',
    },
    {
        title: '最大输出电流(A)',
        width: 120,
        dataIndex: 'value5',
    },
    {
        title: '总电流波形畸变率（%）',
        width: 120,
        dataIndex: 'value5',
    },
    {
        title: '最大输出功率（kW）',
        width: 120,
        dataIndex: 'value5',
    },
    {
        title: '电网频率范围（Hz）',
        width: 120,
        dataIndex: 'value5',
    },
    {
        title: '直流分量（%）',
        width: 120,
        dataIndex: 'value5',
    },
    {
        title: '功率因数可调范围',
        width: 120,
        dataIndex: 'value5',
    },
    {
        title: '馈电相数/输出端相数',
        width: 120,
        scopedSlots: 'value5',
    },
    {
        title: '创建时间',
        width: 120,
        dataIndex: 'value5',
    },
    {
        title: '操作',
        scopedSlots: 'operation',
        width:90,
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
// 功率详情表格列
const POWER_DETAIL_TABLE_LIST_CLOUMN = [
    {
        title: '最大效率（%）',
        dataIndex: 'bladeLength',
    },
    {
        title: '中国效率（%）',
        // width: 160,
        dataIndex: 'wheelDiameter',
    },
]
// 输入参数表格列
const INPUT_PARAMETER_TABLE_LIST_CLOUMN = [
    {
        title: '最小输入电压/启动电压（V）',
        // width: 160,
        dataIndex: 'bladeLength',
    },
    {
        title: 'MPPT电压范围（MPPT最大功率点跟踪范围）（V）',
        // width: 160,
        dataIndex: 'wheelDiameter',
    },
    {
        title: '满载MPPT最大功率点跟踪范围（V）',
        // width: 160,
        dataIndex: 'hubHeight',
    },
    {
        title: '最大输入电压（V）',
        // width: 160,
        dataIndex: 'cutInWindSpeed',
    },
    {
        title: '额定输入电压（V）',
        // width: 160,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: '输入端子最大允许电流（A）',
        // width: 160,
        dataIndex: 'cutoutWindSpeed',
    },
    {
        title: 'MPPT数量',
        // width: 160,
        dataIndex: 'safeWindSpeed',
    },
    {
        title: '每路MPPT最大输入组串数（输入路数）',
        // width: 160,
        dataIndex: 'safeWindSpeed',
    },
    {
        title: '最大输入电流（A）',
        // width: 160,
        dataIndex: 'safeWindSpeed',
    },
    {
        title: '最大直流短路电流（A）',
        // width: 160,
        dataIndex: 'safeWindSpeed',
    }
]
// 输出参数表格列
const OUTPUT_PARAMETER_TABLE_LIST_CLOUMN = [
    {
        title: '额定输出功率（kW）',
        dataIndex: 'deviceModel',
    },
    {
        title: '最大输出功率（kW）',
        dataIndex: 'ratedPower',
    },
    {
        title: '额定电网电压（V）',
        dataIndex: 'ratedVoltage',
    },
    {
        title: '功率因数（%）',
        dataIndex: 'ratedFrequency',
    },
    {
        title: '额定电网频率/输出电压频率（Hz）',
        dataIndex: 'ratedFrequency',
    },
    {
        title: '额定输出电流（A）',
        dataIndex: 'ratedFrequency',
    },
    {
        title: '最大输出电流（A）',
        dataIndex: 'ratedFrequency',
    },
    {
        title: '最大输出实载功率（kW）',
        dataIndex: 'ratedFrequency',
    },
    {
        title: '电网电压范围（V）',
        dataIndex: 'ratedFrequency',
    },
    {
        title: '电网频率范围（Hz）',
        dataIndex: 'ratedFrequency',
    },
    {
        title: '直流分量（%）',
        dataIndex: 'ratedFrequency',
    },
    {
        title: '功率因数可调范围',
        dataIndex: 'ratedFrequency',
    },
    {
        title: '馈电相数/输出端相数',
        dataIndex: 'ratedFrequency',
    },
    {
        title: '总电流波形畸变率（%）',
        dataIndex: 'ratedFrequency',
    }
]
const GENERAL_TABLE_LIST_CLOUMN = [
    {
        title: '设备尺寸（mm）',
        dataIndex: 'ratedFrequency',
    },
    {
        title: '重量（kg）',
        dataIndex: 'maxOperateTemperature',
    },
    {
        title: '工作温度范围（℃）',
        dataIndex: 'maxOperateTemperature',
    },
    {
        title: '防护等级',
        dataIndex: 'maxOperateTemperature',
    },
    {
        title: '最高工作海拔（m）',
        dataIndex: 'maxOperateTemperature',
    },
    {
        title: '工作湿度范围（%）',
        dataIndex: 'maxOperateTemperature',
    },
    {
        title: '冷却方式',
        dataIndex: 'maxOperateTemperature',
    },
    {
        title: '相对湿度',
        dataIndex: 'maxOperateTemperature',
    },
    {
        title: '拓扑',
        dataIndex: 'maxOperateTemperature',
    },
    {
        title: '输入端子',
        dataIndex: 'maxOperateTemperature',
    },
    {
        title: '输出端子',
        dataIndex: 'maxOperateTemperature',
    },
]
// 设备类型
const EQUIPMENT_TYPE_OPTIONS= [
    {
        label:'单面',
        value: 1
    },

    {
        label:'双面',
        value: 2
    },
]
export {
    INVERTER_TABLE_LIST_CLOUMN,
    POWER_DETAIL_TABLE_LIST_CLOUMN,
    INPUT_PARAMETER_TABLE_LIST_CLOUMN,
    OUTPUT_PARAMETER_TABLE_LIST_CLOUMN,
    GENERAL_TABLE_LIST_CLOUMN,
    PROJECT_DETAIL_LOG,
    EQUIPMENT_TYPE_OPTIONS
}