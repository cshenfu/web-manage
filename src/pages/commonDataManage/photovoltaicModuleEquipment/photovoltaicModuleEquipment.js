const EQUIPMENT_TABLE_LIST_CLOUMN= [
    {
        title: '组件编号', 
        width:120,
        dataIndex: 'deviceCode',
        selfHeader:'selfName'
    },
    {
        title: '组件型号',
        width: 180,
        dataIndex: 'deviceModel',
    },
    {
        title: '制造商',
        width: 120,
        dataIndex: 'manufacturer',
    },
    {
        title: '价格(元/kW)',
        width: 140,
        dataIndex: 'powerUnitPrice',
    },
    {
        title: '组件类别',
        width: 100,
        dataIndex: 'deviceCapacity',
    },
    {
        title: '组件结构图',
        width: 100,
        scopedSlots: 'deviceType',
    },
    {
        title: '组件特性曲线图',
        width: 120,
        scopedSlots: 'devicePowerThrustCurveId',
    },
    {
        title: '组件容量(Wp)',
        width: 160,
        dataIndex: 'powerType',
    },
    {
        title: '组件尺寸(mm)',
        width: 120,
        dataIndex: 'bladeLength',
    },
    {
        title: '电池片数量(片)',
        width: 120,
        dataIndex: 'bladeLength',
    },
    {
        title: '组件重量(kg)',
        width: 120,
        dataIndex: 'wheelDiameter',
    },
    {
        title: '首年功率衰减(%)',
        width: 120,
        dataIndex: 'hubHeight',
    },
    {
        title: '逐年衰减(%)',
        width: 130,
        dataIndex: 'cutInWindSpeed',
    },
    {
        title: '最大功率(Wp)',
        width: 130,
        dataIndex: 'ratedWindSpeed',
    },
    {
        title: '开路电压(V)',
        width: 130,
        dataIndex: 'cutoutWindSpeed',
    },
    {
        title: '短路电流(A)',
        width: 130,
        dataIndex: 'safeWindSpeed',
    },
    {
        title: '峰值功率电压(V)',
        width: 160,
        scopedSlots: 'maxLiveEnvTemperature',
    },
    {
        title: '组件效率(%)',
        width: 160,
        scopedSlots: 'maxOperateTemperature',
    },
    {
        title: '工作温度(℃)',
        width: 120,
        dataIndex: 'deviceType',
    },
    {
        title: '开路电压和短路电流公差(%)',
        width: 140,
        dataIndex: 'ratedPower',
    },
    {
        title: '最大保险丝额定电流(A)',
        width: 120,
        dataIndex: 'ratedVoltage',
    },
    {
        title: '最大系统电压(V)',
        width: 130,
        dataIndex: 'ratedFrequency',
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
        title: '安全防护等级',
        width: 120,
        scopedSlots: 'deviceTowerBarrelId',
    },
    {
        title: '标称工作温度(℃)',
        width: 120,
        scopedSlots: 'deviceTowerBottomLoadId',
    },
    {
        title: '双面因子(%)',
        width: 120,
        scopedSlots: 'deviceTowerBottomLoadId',
    },
    {
        title: '防火等级',
        width: 120,
        scopedSlots: 'deviceTowerBarrelId',
    },
    {
        title: '短路电流温度系统(%)',
        width: 120,
        scopedSlots: 'deviceTowerBarrelId',
    },
    {
        title: '开路电流温度系统(%)',
        width: 120,
        scopedSlots: 'deviceTowerBarrelId',
    },
    {
        title: '峰值功率温度系数(%)',
        width: 120,
        scopedSlots: 'deviceTowerBarrelId',
    },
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