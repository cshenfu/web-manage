const THUNDER_TABLE_LIST_CLOUMN = [
    {
        title: '数据编号',
        width: 120,
        dataIndex: 'value1',
        selfHeader: 'selfName',
    },
    {
        title: '所属区域',
        width: 150,
        dataIndex: 'value2',
    },
    
    {
        title: '市总量/覆盖量/覆盖率',
        width: 180,
        scopedSlots: 'value4',
    },
    {
        title: '区总量/覆盖量/覆盖率',
        width: 180,
        scopedSlots: 'value5',
    },
    {
        title: '数据类型',
        width: 150,
        dataIndex: 'value6',
    },
    {
        title: '雷暴日',
        width: 180,
        scopedSlots: 'value7',
    },
    {
        title: '更新时间',
        width: 180,
        scopedSlots: 'value8',
    },
    {
        title: '操作',
        scopedSlots: 'operation',
        width: 136,
        fixed: 'right',
    },
];
const CING_TABLE_LIST_CLOUMN = [
    {
        title: '数据编号',
        width: 120,
        dataIndex: 'value1',
        selfHeader: 'selfName',
    },
    {
        title: '所属区域',
        width: 150,
        dataIndex: 'value2',
    },
    {
        title: '市总量/覆盖量/覆盖率',
        width: 180,
        scopedSlots: 'value4',
    },
    {
        title: '区总量/覆盖量/覆盖率',
        width: 180,
        scopedSlots: 'value5',
    },
    {
        title: '数据类型',
        width: 150,
        dataIndex: 'value6',
    },
    {
        title: '数据文件',
        width: 150,
        scopedSlots: 'value7',
    },
    {
        title: '覆冰厚度',
        width: 150,
        scopedSlots: 'value7',
    },
    {
        title: '更新时间',
        width: 150,
        scopedSlots: 'value8',
    },
    {
        title: '操作',
        scopedSlots: 'operation',
        width: 136,
        fixed: 'right',
    },
];
const ACID_RAIN_TABLE_LIST_CLOUMN = [
    {
        title: '数据编号',
        width: 120,
        dataIndex: 'value1',
        selfHeader: 'selfName',
    },
    {
        title: '所属区域',
        width: 150,
        dataIndex: 'value2',
    },
    {
        title: '市总量/覆盖量/覆盖率',
        width: 180,
        scopedSlots: 'value4',
    },
    {
        title: '区总量/覆盖量/覆盖率',
        width: 180,
        scopedSlots: 'value5',
    },
    {
        title: '数据类型',
        width: 150,
        dataIndex: 'value6',
    },
    {
        title: '降雨pH均值',
        width: 150,
        scopedSlots: 'value7',
    },
    {
        title: '更新时间',
        width: 150,
        scopedSlots: 'value8',
    },
    {
        title: '操作',
        scopedSlots: 'operation',
        width: 136,
        fixed: 'right',
    },
];
const TEMPERATURE_RAIN_TABLE_LIST_CLOUMN = [
    {
        title: '数据编号',
        width: 120,
        dataIndex: 'value1',
        selfHeader: 'selfName',
    },
    {
        title: '所属区域',
        width: 120,
        dataIndex: 'value2',
    },
    {
        title: '市总量/覆盖量/覆盖率',
        width: 180,
        scopedSlots: 'value4',
    },
    {
        title: '区总量/覆盖量/覆盖率',
        width: 180,
        scopedSlots: 'value5',
    },
    {
        title: '数据类型',
        width: 100,
        dataIndex: 'value6',
    },
    {
        title: '冬季通风室外计算温度',
        width: 180,
        scopedSlots: 'value7',
    },
    {
        title: '冬季采暖室外计算温度',
        width: 180,
        scopedSlots: 'value7',
    },
    {
        title: '夏季通风室外计算温度',
        width: 180,
        scopedSlots: 'value7',
    },
    {
        title: '夏季空调室外计算干球温度',
        width: 210,
        scopedSlots: 'value7',
    },
    {
        title: '历年极端最高气温',
        width: 150,
        scopedSlots: 'value7',
    },
    {
        title: '极端最低气温',
        width: 150,
        scopedSlots: 'value7',
    },
    {
        title: '多年平均气温',
        width: 150,
        scopedSlots: 'value7',
    },
    {
        title: '更新时间',
        width: 150,
        scopedSlots: 'value8',
    },
    {
        title: '操作',
        scopedSlots: 'operation',
        width: 136,
        fixed: 'right',
    },
];
const WIND_PRESSURE_TABLE_LIST_CLOUMN = [
    {
        title: '数据编号',
        width: 120,
        dataIndex: 'value1',
        selfHeader: 'selfName',
    },
    {
        title: '所属区域',
        width: 120,
        dataIndex: 'value2',
    },
    {
        title: '数据类型',
        width: 120,
        dataIndex: 'value1',
    },
    {
        title: 'n=10',
        width: 120,
        dataIndex: 'value2',
    },
    {
        title: 'n=50',
        width: 120,
        dataIndex: 'value2',
    },
    {
        title: 'n=100',
        width: 120,
        dataIndex: 'value2',
    },
    {
        title: '更新时间',
        width: 120,
        dataIndex: 'value2',
    },
    {
        title: '操作',
        scopedSlots: 'operation',
        width: 136,
        fixed: 'right',
    }
]
export {
    THUNDER_TABLE_LIST_CLOUMN,
    CING_TABLE_LIST_CLOUMN,
    ACID_RAIN_TABLE_LIST_CLOUMN,
    TEMPERATURE_RAIN_TABLE_LIST_CLOUMN,
    WIND_PRESSURE_TABLE_LIST_CLOUMN
};
