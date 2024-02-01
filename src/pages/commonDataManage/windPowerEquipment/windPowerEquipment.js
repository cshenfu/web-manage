const EQUIPMENT_TABLE_LIST_CLOUMN= [
    {
        title: '设备编号', 
        width:120,
        dataIndex: 'value1',
        selfHeader:'selfName'
    },
    {
        title: '风机型号/名称',
        width: 180,
        dataIndex: 'value2',
    },
    {
        title: '制造商',
        width: 140,
        dataIndex: 'value3',
    },
    {
        title: '类别(MW)',
        width: 100,
        dataIndex: 'value5',
    },
    {
        title: '单价(元/kW)',
        width: 140,
        dataIndex: 'value6',
    },
    {
        title: '风机类型',
        width: 100,
        dataIndex: 'value7',
    },
    {
        title: '认证级别',
        width:100,
        dataIndex: 'value8',
    },
    {
        title: '功率调节类型',
        width: 200,
        dataIndex: 'value9',
    },
    {
        title: '功率曲线',
        width: 140,
        scopedSlots: 'value10',
    },
    {
        title: '叶片长度(m)',
        width: 160,
        dataIndex: 'value11',
    },
    {
        title: '叶轮直径(m)',
        width: 120,
        dataIndex: 'value12',
    },
    {
        title: '轮毂高度(m)',
        width: 120,
        dataIndex: 'value12',
    },
    {
        title: '切入风速(m/s)',
        width: 130,
        dataIndex: 'value12',
    },
    {
        title: '额定风速(m/s)',
        width: 130,
        dataIndex: 'value12',
    },
    {
        title: '切出风速(m/s)',
        width: 130,
        dataIndex: 'value12',
    },
    {
        title: '安全风速(m/s)',
        width: 130,
        dataIndex: 'value12',
    },
    {
        title: '生存环境温度(°C)',
        width: 160,
        dataIndex: 'value12',
    },
    {
        title: '运行环境温度(°C)',
        width: 160,
        dataIndex: 'value12',
    },
    {
        title: '发电机型式',
        width: 120,
        dataIndex: 'value12',
    },
    {
        title: '额定功率(kW)',
        width: 140,
        dataIndex: 'value12',
    },
    {
        title: '额定电压(V)',
        width: 120,
        dataIndex: 'value12',
    },
    {
        title: '额定频率(Hz)',
        width: 130,
        dataIndex: 'value12',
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
        title: '塔筒参数',
        width: 160,
        scopedSlots: 'value21',
    },
    {
        title: '塔架底部荷载标准值',
        width: 180,
        scopedSlots: 'value22',
    },
  
    {
        title: '更新时间',
        width: 160,
        dataIndex: 'value13',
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
        dataIndex: 'value1',
    },
    {
        title: '叶轮直径(m)',
        // width: 160,
        dataIndex: 'value1',
    },
    {
        title: '轮毂高度(m)',
        // width: 160,
        dataIndex: 'value1',
    },
    {
        title: '切入风速(m/s)',
        // width: 160,
        dataIndex: 'value1',
    },
    {
        title: '额定风速(m/s)',
        // width: 160,
        dataIndex: 'value1',
    },
    {
        title: '切出风速(m/s)',
        // width: 160,
        dataIndex: 'value1',
    },
    {
        title: '安全风速(m/s)',
        // width: 160,
        dataIndex: 'value1',
    }
]
const GENERATOR_INFORMATION_TABLE_LIST_CLOUMN = [
    {
        title: '发电机型式',
        dataIndex: 'value1',
    },
    {
        title: '额定功率(kW)',
        dataIndex: 'value1',
    },
    {
        title: '额定电压(V)',
        dataIndex: 'value1',
    },
    {
        title: '额定频率(Hz)',
        dataIndex: 'value1',
    }
]
const TEMPERATURE_TABLE_LIST_CLOUMN = [
    {
        title: '生存环境温度(°C)',
        dataIndex: 'value1',
    },
    {
        title: '运行环境温度(°C)',
        dataIndex: 'value1',
    },    {
        title: '相对湿度',
        dataIndex: 'value1',
    }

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
        dataIndex: 'value1',
    },
    {
        title: '重量',
        dataIndex: 'value1',
    },
    {
        title: '轮机/塔筒高度(m)',
        dataIndex: 'value1',
    },
    {
        title: '中心位置(m)',
        dataIndex: 'value1',
    },
    {
        title: '重心处外径(mm)',
        dataIndex: 'value1',
    },
    {
        title: '重心处内径(mm)',
        dataIndex: 'value1',
    },
    {
        title: '弹性模量E(N/m2)',
        dataIndex: 'value1',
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