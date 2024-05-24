const USER_DETAIL_ACCOUNT_CLOUMN = [
    {
        title: '用户账号',
        dataIndex: 'companyAccount'
    },
    {
        title: '账号状态',
        scopedSlots: 'isFreeze'
    },{
        title: '服务状态',
        scopedSlots: 'isStopUse'
    },{
        title: '设备绑定',
        dataIndex: 'bindDevice'
    },{
        title: '设备状态',
        scopedSlots: 'deviceState' // Todo需要确认的字段
    },{
        title: '管理员',
        scopedSlots: 'administrator'
    }, {
        title: '操作',
        scopedSlots: 'operation'
    }
];

const USER_DETAIL_COMPANY_CLOUMN = [
    {
        title: '分公司名称',
        dataIndex: 'name'
    }, {
        title: '公司类别',
        scopedSlots: 'type'
    }, {
        title: '账号',
        dataIndex: 'account'
    }, {
        title: '账号状态',
        scopedSlots: 'accountState'
    }, {
        title: '设备绑定',
        dataIndex: 'bindDevice'
    }, {
        title: '设备状态',
        scopedSlots: 'deviceState',
    }, {
        title: '服务',
        scopedSlots: 'business'
    }, {
        title: '管理员手机号',
        dataIndex: 'manage'
    }, {
        title: '创建时间',
        dataIndex: 'createTime'
    }
];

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

export {USER_DETAIL_ACCOUNT_CLOUMN, USER_DETAIL_COMPANY_CLOUMN, USER_DETAIL_LOG}