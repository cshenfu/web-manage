const EQUIPMENT_TABLE_LIST_CLOUMN= [
    {
        title: '逆变器编号', 
        width:120,
        dataIndex: 'deviceCode',
        selfHeader:'selfName'
    },
    {
        title: '逆变器型号',
        width: 180,
        dataIndex: 'deviceModel',
    },
    {
        title: '制造商',
        width: 120,
        dataIndex: 'manufacturer',
    },
    {
        title: '设备类别',
        width: 100,
        dataIndex: 'deviceCapacity',
    },
    {
        title: '设备容量(kW)',
        width: 100,
        dataIndex: 'deviceCapacity',
    },
    {
        title: '价格(元/kW)',
        width: 140,
        dataIndex: 'powerUnitPrice',
    },
    {
        title: '设备尺寸(mm)',
        width: 120,
        dataIndex: 'bladeLength',
    },
    {
        title: '重量(kg)',
        width: 120,
        dataIndex: 'wheelDiameter',
    },
    {
        title: '相对湿度',
        width: 120,
        dataIndex: 'wheelDiameter',
    },
    {
        title: '防护等级',
        width: 120,
        scopedSlots: 'deviceTowerBarrelId',
    },
    {
        title: '工作温度范围(℃)',
        width: 120,
        dataIndex: 'deviceType',
    },
    {
        title: '最高工作海拔(m)',
        width: 120,
        dataIndex: 'deviceType',
    },
    {
        title: '工作湿度范围(%)',
        width: 120,
        dataIndex: 'deviceType',
    },
    {
        title: '冷却方式',
        width: 120,
        dataIndex: 'deviceType',
    },
    {
        title: '拓扑',
        width: 120,
        dataIndex: 'deviceType',
    },
    {
        title: '输入端子',
        width: 120,
        dataIndex: 'deviceType',
    },
    {
        title: '输出端子',
        width: 120,
        dataIndex: 'deviceType',
    },
    {
        title: '最大效率(%)',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: '中国效率(%)',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: '最大输入电压(V)',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: '最小输入电压/启动电压(V)',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: 'MPPT电压范围(V)',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: '满载MPPT最大功率跟踪范围(V)',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: '额定输入电压(V)',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: '输入端子最大允许电流(A)',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: 'MPPT数量(个)',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: '每路MPPT最大输入组串数(个)',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: '最大输入电流(A)',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: '最大直流短路电流(A)',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: '额定输出功率(kW)',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: '最大输出功率(kW)',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: '额定电网电压/额定输出电压(V)',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: '额定输出功率(%)',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: '额定输出功率(%)',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: '功率因数',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: '额定电网频率/输出电压频率(Hz)',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: '额定输出电流(A)',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: '最大输出电流(A)',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: '总电流波形畸变率(%)',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: '最大输出功率(kW)',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: '电网电压范围(V)',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: '电网频率范围(Hz)',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: '直流分量(%)',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: '功率因数可调范围',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: '馈电相数/输出端相数',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },

    
    // {
    //     title: '叶片+轮毂(kg)',
    //     width: 160,
    //     dataIndex: 'value12',
    // },
    // {
    //     title: '机舱重量(kg)',
    //     width: 120,
    //     dataIndex: 'value12',
    // },
    {
        title: '创建时间',
        width: 160,
        scopedSlots: 'createTime',
    },
    {
        title: '操作',
        scopedSlots: 'operation',
        width:100,
        fixed: 'right',
    },
]
const IMPELLER_INFORMATION_TABLE_LIST_CLOUMN = [
    {
        title: '叶片长度(m)',
        // width: 160,
        dataIndex: 'bladeLength',
    },
    {
        title: '叶轮直径(m)',
        // width: 160,
        dataIndex: 'wheelDiameter',
    },
    {
        title: '轮毂高度(m)',
        // width: 160,
        dataIndex: 'hubHeight',
    },
    {
        title: '切入风速(m/s)',
        // width: 160,
        dataIndex: 'cutInWindSpeed',
    },
    {
        title: '额定风速(m/s)',
        // width: 160,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: '切出风速(m/s)',
        // width: 160,
        dataIndex: 'cutoutWindSpeed',
    },
    {
        title: '安全风速(m/s)',
        // width: 160,
        dataIndex: 'safeWindSpeed',
    }
]
const GENERATOR_INFORMATION_TABLE_LIST_CLOUMN = [
    // {
    //     title: '发电机型式',
    //     dataIndex: 'deviceModel',
    // },
    {
        title: '额定功率(kW)',
        dataIndex: 'ratedPower',
    },
    {
        title: '额定电压(V)',
        dataIndex: 'ratedVoltage',
    },
    {
        title: '额定频率(Hz)',
        dataIndex: 'ratedFrequency',
    }
]
const TEMPERATURE_TABLE_LIST_CLOUMN = [
    {
        title: '生存环境温度(°C)',
        scopedSlots: 'maxLiveEnvTemperature',
        width: 160,
    },
    {
        title: '运行环境温度(°C)',
        scopedSlots: 'maxOperateTemperature',
    },
]
const WEIGHT_INFORMATION_TABLE_LIST_CLOUMN = [
    {
        title: '叶片+轮毂(kg)',
        dataIndex: 'value1',
    },
    {
        title: '机舱重量(kg)',
        dataIndex: 'value1',
    },
]
const TOWER_INFORMATION_TABLE_LIST_CLOUMN = [
    {
        title: '部件',
        scopedSlots: 'barrelSeq',
    },
    {
        title: '重量(kg)',
        dataIndex: 'weight',
    },
    {
        title: '轮机/塔筒高度(m)',
        dataIndex: 'barrelHeight',
    },
    {
        title: '中心位置(m)',
        dataIndex: 'centerPosition',
    },
    {
        title: '重心处外径(m)',
        dataIndex: 'outsideDiameter',
    },
    {
        title: '重心处内径(m)',
        dataIndex: 'insideDiameter',
    },
    {
        title: '弹性模量E(N/m2)',
        dataIndex: 'elasticModulus',
    }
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

export {
    EQUIPMENT_TABLE_LIST_CLOUMN,
    IMPELLER_INFORMATION_TABLE_LIST_CLOUMN,
    GENERATOR_INFORMATION_TABLE_LIST_CLOUMN,
    TEMPERATURE_TABLE_LIST_CLOUMN,
    WEIGHT_INFORMATION_TABLE_LIST_CLOUMN,
    TOWER_INFORMATION_TABLE_LIST_CLOUMN,
    PROJECT_DETAIL_LOG
}