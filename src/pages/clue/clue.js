import { sortedIndex } from "lodash";

const CLUE_TABLE_LIST_CLOUMN = [
    {
        title: '企业性质',
        dataIndex: 'enterpriseNatureDesc',
    },
    {
        title: '线索类型', 
        dataIndex: 'infoTypeDesc',
    },
    {
        title: '来源渠道', 
        dataIndex: 'infoSourceDesc',
    },
    {
        title: '代理信息', 
        dataIndex: 'agentName',
    },
    {
        title: '公司名称', 
        scopedSlots: 'companyName',
    },
    {
        title: '状态',
        width: 120,
        scopedSlots: 'infoStatusDesc',
    },
    {
        title: '联系人/手机号码',
        width: 200,
        scopedSlots: 'customerNameAndphoneNum',
    },
    {
        title: '企业邮箱',
        // width: 150,
        dataIndex: 'companyMail',
    },
    {
        title: '所在部门',
        // width: 150,
        dataIndex: 'customerDept',
    },
    {
        title: '职务',
        // width: 150,
        dataIndex: 'customerPost',
    },
    {
        title: '营业执照',
        // width: 150,
        scopedSlots: 'businessLicensePath',
    },
    {
        title: '企业简介',
        // width: 150,
        scopedSlots: 'companyProfile',
    },
    {
        title: '创建时间',
        width: 150,
        dataIndex: 'createTime',
    },
    {
        title: '操作',
        scopedSlots: 'operation',
        width:136,
        fixed: 'right',
    }
]
const CLUE_FOLLOW_TABLE_LIST_CLOUMN = [
    {
        title: '跟进时间', 
        dataIndex: 'createTime',
    },
    {
        title: '跟进人', 
        dataIndex: 'fellowName',
    },
    {
        title: '状态', 
        scopedSlots: 'fellowStatusStr',
    },
    {
        title: '备注', 
        scopedSlots: 'remark',
    },
    {
        title: '附件', 
        scopedSlots: 'filePath',
    },
]
const TRIAL_PRODUCT_OPTIONS= [
    {
        label:'风范AI平台',
        value: 0
    },
    {
        label:'光御AI平台',
        value: 1
    },
    {
        label:'测风塔分析',
        value: 2
    },
    {
        label:'技经概算',
        value: 4
    },
    {
        label:'财务评价',
        value: 5
    }
]
const  INFO_SOURCE_DATA= [
    { label: '行业会议', value: 1 },
    { label: '熟人介绍', value: 2 },
    { label: '微信公众号', value: 3 },
    { label: '抖音', value: 4 },
    { label: '官网', value: 5 },
  ];
  const NATURE_DATA = [
    { label: '国企', value: 1 },
    { label: '央企', value: 2 },
    { label: '民企', value: 3 },
    { label: '个人', value: 4 },
  ];
  const INFO_STATUS = [
    { label: '待跟进', value: 1 },
    { label: '资料不全', value: 4 },
    { label: '试用待跟进', value: 2 },
    { label: '已成单', value: 6 },
    { label: '未来待跟进', value: 5 },
    { label: '无效', value: 3 },
  ];
  const ITEM_STATUS = [
    { label: '风范AI平台', value: 0 },
    { label: '光御AI平台', value: 1 },
    {
        label:'测风塔分析',
        value: 2
    },
    {
        label:'气象精灵',
        value: 3
    },
    {
        label:'技经概算',
        value: 4
    },
    {
        label:'财务评价',
        value: 5
    }

  ];
export {
    CLUE_TABLE_LIST_CLOUMN,
    INFO_SOURCE_DATA,
    NATURE_DATA,
    INFO_STATUS,
    CLUE_FOLLOW_TABLE_LIST_CLOUMN,
    TRIAL_PRODUCT_OPTIONS,
    ITEM_STATUS
}