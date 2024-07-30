const thunderDetail= {
    infoList: [
        {
            title: '数据编号',
            fields: 'codeNo',
        },
        {
            title: '所属区域',
            fields: 'areaName',
        },
        {
            title: '数据类型',
            fields: 'dataType',
        },
        {
            title: '雷暴日',
            fields: 'thunderstormDays',
        },
        {
            title: '省数据',
            fields: 'areaLevel',
        },
       
    ],
    fileList: [
        {
            title: '数据来源',
            type: 'file',
            fields: 'value10',
        },
        {
            title: '雷暴分布图',
            type: 'img',
            fields: 'value11',
        },
    ],
}
const acidRainDetail= {
    infoList: [
        {
            title: '数据编号',
            fields: 'codeNo',
        },
        {
            title: '所属区域',
            fields: 'areaName',
        },
        {
            title: '数据类型',
            fields: 'dataType',
        },
        {
            title: '样本数',
            fields: 'precipitationSamplesNum',
        },
        {
            title: 'pH<5.6样本数',
            fields: 'ph56SamplesNum',
        },
        {
            title: '降雨pH均值',
            fields: 'minAcidRainValue',
            fieldsSecond: 'maxAcidRainValue',
        },
    ],
    fileList: [
        {
            title: '数据来源',
            type: 'file',
            fields: 'value10',
            data: [
                {
                    name: '《基于信息扩散论的贵州》',
                    url: 'xxxx',
                },
                {
                    name: '《基于信息扩散论的贵州酸雨分析》',
                    url: 'xxxx',
                },
            ],
        },
        {
            title: '酸雨分布图',
            type: 'img',
            fields: 'value11',
            data: [
                {
                    name: 'xxxxx.jpg',
                    url: 'xxxx',
                },
                {
                    name: 'yyyyxx.jpg',
                    url: 'xxxx',
                },
            ],
        },
    ],
}
// 
const temperatureDetail =  {
    infoList: [
        {
            title: '数据编号',
            fields: 'codeNo',
        },
        {
            title: '所属区域',
            fields: 'areaName',
        },
        {
            title: '数据类型',
            fields: 'dataType',
        },
        {
            title: '冬季通风室外计算温度',
            fields: 'winterIndoorTemperature',
        },
        {
            title: '冬季采暖室外计算温度',
            fields: 'winterOutdoorTemperature',
        },
        {
            title: '夏季通风室外计算温度',
            fields: 'summerOutdoorTemperature',
        },
        {
            title: '夏季空调室外计算干球温度',
            fields: 'summerIndoorTemperature',
        },
        {
            title: '历年极端最高气温',
            fields: 'highExtremeTemperature',
        },
        {
            title: '极端最低气温',
            fields: 'lowExtremeTemperature',
        },
        {
            title: '多年平均气温',
            fields: 'avgTemperature',
        },
    ],
    fileList: [
        {
            title: '数据来源',
            type: 'file',
            fields: 'remark',
        },
        {
            title: '气温分布图',
            type: 'img',
            fields: 'mapImage',
        },
    ],
}
const  windPressureDetail = {
    infoList: [
        {
            title: '数据编号',
            data: 'WHHFHDJJF',
            fields: 'value1',
        },
        {
            title: '所属区域',
            data: 'WHHFHDJJF',
            fields: 'value2',
        },
        {
            title: '数据类型',
            data: 'WHHFHDJJF',
            fields: 'value3',
        },
        {
            title: 'n=10',
            data: 'WHHFHDJJF',
            fields: 'value4',
        },
        {
            title: 'n=50',
            data: 'WHHFHDJJF',
            fields: 'value5',
        },
        {
            title: 'n=100',
            data: 'WHHFHDJJF',
            fields: 'value6',
        }
    ],
    fileList: [
        {
            title: '数据来源',
            type: 'file',
            fields: 'value10',
            data: [
                {
                    name: '《基于信息扩散论的贵州》',
                    url: 'xxxx',
                },
                {
                    name: '《基于信息扩散论的贵州酸雨分析》',
                    url: 'xxxx',
                },
            ],
        }
    ],
}
export {
    thunderDetail,
    acidRainDetail,
    temperatureDetail,
    windPressureDetail

}