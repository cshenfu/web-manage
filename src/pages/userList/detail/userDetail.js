const USER_DETAIL_ACCOUNT_CLOUMN = [{
        title: '用户账号',
        dataIndex: 'companyAccount'
    },
    {
        title: '账号状态',
        scopedSlots: 'isFreeze'
    }, {
        title: '服务状态',
        scopedSlots: 'isStopUse'
    }, {
        title: '设备绑定',
        dataIndex: 'deviceBind'
    }, {
        title: '设备状态',
        scopedSlots: 'deviceStatus' // Todo需要确认的字段
    }, {
        title: '管理员',
        scopedSlots: 'administrator'
    }, {
        title: '操作',
        width: 270,
        scopedSlots: 'operation'
    }
];

const USER_DETAIL_COMPANY_CLOUMN = [{
    title: '分公司名称',
    dataIndex: 'companyName'
}, 
{
    title: '公司类别',
    dataIndex: 'companyTypeName'
},
{
    title: '账号',
    dataIndex: 'companyAccount'
},
{
    title: '账号状态',
    scopedSlots: 'isFreeze'
},
{
    title: '设备绑定',
    dataIndex: 'deviceBind'
}, 
{
    title: '设备状态',
    scopedSlots: 'deviceStatus',
}, {
    title: '服务',
    scopedSlots: 'isStopUse'
}, 
{
    title:'套餐',
    scopedSlots: 'packageInfo'
},
{
    title: '管理员手机号',
    scopedSlots: 'administrator'
},
{
    title: '创建时间',
    dataIndex: 'createTime'
}];

const USER_DETAIL_LOG = [{
    title: '操作时间',
    dataIndex: 'handleTime'
}, {
    title: '操作人',
    dataIndex: 'handleUser'
}, {
    title: '操作类型',
    scopedSlots: 'handleType'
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
const OPENGING_RECORD_TABLE_LIST_CLOUMN = [{
        title: '开通日期',
        dataIndex: 'createTimeSelf',
        width: 150
    },
    {
        title: '类型',
        scopedSlots: 'payWay',
    },
    {
        title: '次数',
        dataIndex: 'payNum',
    },
    {
        title: '期限',
        scopedSlots: 'startTimeAndEndTime',
        width: 180
    },
    {
        title: '上次结余次数',
        dataIndex: 'lastNum',
    },
    {
        title: '总次数',
        dataIndex: 'totalNum',
    },
    {
        title: '金额/元',
        dataIndex: 'payPrice',
    },
    {
        title: '是否赠送',
        scopedSlots: 'isPresent',
    },
    {
        title: '备注',
        scopedSlots: 'remark',
    },
    {
        title: '附件',
        scopedSlots: 'attachment',
    },

];
const USAGE_RECORD_TABLE_LIST_CLOUMN = [{
        title: '使用日期',
        dataIndex: 'createTimeSelf',
    },
    {
        title: '项目编号',
        scopedSlots: 'projectCode',
    },
    {
        title: '使用触发条件',
        scopedSlots: 'remark',
    },
    {
        title: '消耗次数',
        dataIndex: 'changeNum',
    }

];
export {
    USER_DETAIL_ACCOUNT_CLOUMN,
    USER_DETAIL_COMPANY_CLOUMN,
    USER_DETAIL_LOG,
    OPENGING_RECORD_TABLE_LIST_CLOUMN,
    USAGE_RECORD_TABLE_LIST_CLOUMN
}