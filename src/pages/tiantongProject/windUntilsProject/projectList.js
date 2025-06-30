import {getTempDownloadUrl} from '@/api/modules/public';
import Operation from 'ant-design-vue/es/transfer/operation';
import { values } from 'lodash';
// 风电项目-列表表头
const PROJECT_TABLE_LIST_CLOUMN= [
    {
        title: '计算ID', 
        width:120,
        dataIndex: 'startCalculateSort',
    },
    {
        title: '项目编号', 
        width:120,
        scopedSlots: 'projectCode',
        selfHeader:'selfName'
    },
    {
        title: '项目类型', 
        width: 120,
        dataIndex: 'itemTypeStr',
    },
    {
        title: '客户名称',
        width:160,
        dataIndex: 'companyName',
    },
    {
        title: '项目区域',
        width: 160,
        scopedSlots: 'provinceName',
    },
    {
        title: '项目名称',
        width: 260,
        dataIndex: 'projectName',
    },
    {
        title: '状态',
        width:110,
        scopedSlots: 'projectStatus',
    },
    {
        title: '原因',
        width:150,
        scopedSlots: 'reason',
    },
    {
        title: '当前已耗时',
        width:110,
        dataIndex: 'currentCostTime',
    },
    {
        title: '累计耗时',
        width:100,
        dataIndex: 'totalCostTime',
    },
    {
        title: '删除状态',
        width:100,
        scopedSlots: 'isDel',
    },
    {
        title: '创建时间',
        width:146,
        scopedSlots: 'createTime',
    },
    {
        title: '操作',
        scopedSlots: 'operation',
        width:164,
        fixed: 'right',
    }

]

// 调整类型
const ADJUST_TYPE_OPTIONS = [
    {
        label:'统一系数',
        // disabled: true,
        type: 'public',
        value: 1,
    },
    {
        label:'过程数据',
        // disabled:true,
        type: 'public',
        value: 2
    },
    {
        label:'成果数据',
        disabled:false,
        value: 3,
        type: 'auto'
    }
]
// 队列管理列表
const QUEUE_MANAGE_LIST = [
    {
        title: '环境', 
        dataIndex: 'envSelf',
    },
    {
        title: '项目编号', 
        dataIndex: 'projectCode',
    },
    {
        title: '项目ID',
        dataIndex: 'projectId',
    },
    {
        title: '当前状态',
        scopedSlots: 'status',
    },
    {
        title: '任务创建时间',
        dataIndex: 'createTimeSelf',
    },
    {
        title: '操作',
        scopedSlots: 'operation',
        width:164,
        fixed: 'right',
    }

]
// 队列管理状态
const QUEUE_MANAGE_STATUS = [
    {
        label:'已发送',
        value: 1,
        classNames: 'pending-icon'
    },
    {
        label:'排队中',
        value: 2,
        classNames: 'bind-icon'
    },
    {
        label:'已取消',
        value: 3,
        classNames: ''
    }
]
// 回显图片接口
const getTowerImg = async (path) => {
    let result =''
    let data = `objectKey=${path}`
    try {
        let res = await getTempDownloadUrl(data)
        if(res.code ===200 && res.data) {
            result = res.data
        }
    } catch (error) {
        console.log('获取图片失败',error);
    }
    return result
}
const FILE_MAP_TYPE= {
    0: {
        'word报告': ['doc', 'docx'],
        'PDF报告': ['pdf'],
    },
    3: ['xls', 'xlsx'],
    4: {
        '财务评价xlsx': ['xls', 'xlsx'],
        '财务评价doc': ['doc', 'docx'],
    },
    5: ['doc', 'docx'],
    6: ['pdf'],
};
export{
    PROJECT_TABLE_LIST_CLOUMN,
    getTowerImg,
    ADJUST_TYPE_OPTIONS,
    QUEUE_MANAGE_LIST,
    QUEUE_MANAGE_STATUS,
    FILE_MAP_TYPE
}