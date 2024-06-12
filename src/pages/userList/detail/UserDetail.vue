<template>
    <div class="user-list-detail">
        <Information v-if="detailInfo.companyAccount" :dataInfo="detailInfo"></Information>
        <div class="detail-content">
            <h4 class="content-title">
                <img src="../../../assets/img/user/detail-title.png" alt=""/>
                账号信息
            </h4>
            <TableList
                class="table-common table-account"
                :isShowPage="false"
                :tableData="tableDataAccount"
                :tableColumn="tableColumnAccount"
            >
                <template #isFreeze="{record}">
                    <a-tag
                        :color="isFreezeStateData[record['isFreeze']]['bg']"
                        :style="{ color: isFreezeStateData[record['isFreeze']]['color'] }"
                        >{{ isFreezeStateData[record['isFreeze']]['name'] }}</a-tag
                    >
                </template>
                <template #isStopUse="{record}">
                    <a-tag
                        :color="isStopUseStateData[record['isStopUse']]['bg']"
                        :style="{ color: isStopUseStateData[record['isStopUse']]['color'] }"
                        >{{ isStopUseStateData[record['isStopUse']]['name'] }}</a-tag
                    >
                </template>
                <template #deviceState="{record}">
                    <a-tag
                        v-if="record['deviceState']"
                        :color="deviceStateData[record['deviceState']]['bg']"
                        :style="{ color: deviceStateData[record['deviceState']]['color'] }"
                        >{{ deviceStateData[record['deviceState']]['name'] }}</a-tag
                    >
                </template>
                <template #administrator="{record}">
                    <span>{{ record['administrator'].contactName }}/{{ record['administrator'].contactPhone }}</span>
                </template>
                <template #operation="{record}">
                    <span class="handle-span" @click.stop="stopService(record)"   v-if="record.isStopUse == 0">停用服务</span>
                    <span class="handle-span" @click.stop="startService(record)"  v-if="record.isStopUse == 1">启用服务</span>
                    <span class="handle-span" @click.stop="stopAccount(record)"   v-if="record.isFreeze == 0" >冻结账号</span>
                    <span class="handle-span" @click.stop="unStopAccount(record)" v-if="record.isFreeze == 1">解冻账号</span>
                    <span class="handle-span"  @click.stop="bindDeviceFn(record)">设备绑定</span>
                    <span class="handle-span"  @click.stop="bindManager(record)">管理员设置</span>
                </template>
            </TableList>
            <h4 class="content-title">
                <span>
                    <img src="../../../assets/img/user/detail-title.png" alt="" />
                    服务信息
                </span>
                <a-button type="primary" @click="goJumpPackage()">
                    <iconpark-icon name="xinzeng"></iconpark-icon>
                    新增服务
                </a-button>
            </h4>
            <Package @cancelPackage="cancelPackage" @goJumpPackage="goJumpPackage" :itemType="1"></Package>
            <h4 class="content-title">
                <img src="../../../assets/img/user/detail-title.png" alt="" />
                关联公司
            </h4>
            <div class="nullPackage" v-if="!tableDataCompany.length">
                <img src="@/assets/img/no-result-bg.png" alt="">
                <p>暂无分公司信息</p>
            </div>
            <TableList v-else
                class="table-common table-account"
                :isShowPage="false"
                :tableData="tableDataCompany"
                :tableColumn="tableColumnCompany"
            >
                <template #type="{record}">
                    <a-tag
                        :color="companyTypeData[record['type']]['bg']"
                        :style="{ color: companyTypeData[record['type']]['color'] }"
                        >{{ companyTypeData[record['type']]['name'] }}</a-tag
                    >
                </template>
                <template #isFreeze="{record}">
                    <a-tag
                        :color="isFreezeStateData[record['isFreeze']]['bg']"
                        :style="{ color: isFreezeStateData[record['isFreeze']]['color'] }"
                        >{{ isFreezeStateData[record['isFreeze']]['name'] }}</a-tag
                    >
                </template>
                <template #isStopUse="{record}">
                    <a-tag
                        :color="isStopUseStateData[record['isStopUse']]['bg']"
                        :style="{ color: isStopUseStateData[record['isStopUse']]['color'] }"
                        >{{ isStopUseStateData[record['isStopUse']]['name'] }}</a-tag
                    >
                </template>
                <template #deviceState="{record}">
                    <a-tag
                        :color="deviceStateData[record['deviceState']]['bg']"
                        :style="{ color: deviceStateData[record['deviceState']]['color'] }"
                        >{{ deviceStateData[record['deviceState']]['name'] }}</a-tag
                    >
                </template>
                <template #manage="{record}">
                    <span>{{ record['manageName'] }}/{{ record['manageTel'] }}</span>
                </template>
                <template #business="{record}">
                    <span>{{ record['business'] }}</span>
                </template>
            </TableList>
            <h4 class="content-title">
                <img src="../../../assets/img/user/detail-title.png" alt="" />
                主要操作日志
            </h4>
            <TableList
                @changePage="tableLogChangePage"
                class="table-common table-account"
                :page="tablePageLog"
                :tableData="tableDataLog"
                :tableColumn="tableColumnLog"
            >
                <template #handleType="{record}">
                    <span>{{ handleTypeData[record['handleType']] }}</span>
                </template>
                <template #attachments="{record}">
                    <span v-for="file in record['attachments']">{{ file['fileName'] }}</span>
                </template>
            </TableList>
            <!-- 服务、账号、重置密码 -->
            <service-status-modal 
                :openTipsModal="openTipsModal"
                :tipTitle="tipTitle"
                :okText="okText"
                :contentTitle="contentTitle"
                @getModalData="getModalData">
            </service-status-modal>
            <!-- 设备绑定 -->
            <bind-device-modal v-model:openTipsManageModal='openTipsManageModal' :selectData="bindDeviceformState"></bind-device-modal>
            <!-- 设置管理员 -->
            <bind-managers-modal 
                v-model:openManageSetModal="openManageSetModal"
                :companyData ="selectCompanyData"
                @refreshList="getCompanyDetailData"
            >
            </bind-managers-modal>
            <!-- 服务 -->
            <tips-modal
                :tipType="'danger'"
                class="tip-content-modal"
                :okText="'确定取消'"
                :showForm="true"
                :openTipsModal.sync="openPackageTipsModal"
                :width="'490px'"
                @handleChangeFileModal="handleChangeModal"
            >
                <template #customTitle>{{ '取消服务提示' }}</template>
                <template #contentBody>
                    <h4 style="padding-top: 10px">确定取消该客户的当前服务吗？</h4>
                </template>
            </tips-modal>
        </div>
    </div>
</template>
<style lang="scss" scoped>
    @import './UserDetail.scss';
    .user-list-detail{
        height: calc(100vh - 110px);
        overflow: auto;
    }
</style>
<script setup>
    import { reactive, ref, onMounted } from 'vue';
    import { useRouter,useRoute } from 'vue-router';
    import Package from './components/PackageNew.vue';
    import Information from './components/Information.vue';
    import TableList from '@/components/tableList/TableList.vue';
    import TipsModal from '../list/components/TipsModal.vue';
    import ServiceStatusModal from '../list/components/ServiceStatusModal.vue';
    import {getCompanyDetail,stopCompanyStatus,stopCompanyFreeze,getCompanyPage} from '@/api/modules/user';
    import { useObsUpload } from '../../../components/obsClient/obsUpload';
    import BindDeviceModal from '../list/components/BindDeviceModal.vue';
    import BindManagersModal from '../list/components/BindManagersModal.vue';

    import {
        USER_DETAIL_ACCOUNT_CLOUMN,
        USER_DETAIL_COMPANY_CLOUMN,
        USER_DETAIL_LOG,
    } from './userDetail';
    const detailInfo = ref({});
    const router = useRouter();
    const route = useRoute();
    const openPackageTipsModal = ref(false);
    const handleChangeModal = (value) => {
        // 验证通过后提交
        console.log(value);
        openPackageTipsModal.value = false;
    };
    // 取消服务事件
    const cancelPackage = (value) => {
        openPackageTipsModal.value = true;
    };
    // 账户信息变量
    // 账户列表表头
    const tableColumnAccount = USER_DETAIL_ACCOUNT_CLOUMN;
    // 账户表格数据
    const tableDataAccount = ref([]);
    // 账号状态常量
    const isFreezeStateData = reactive({
        0: {
            name: '正常',
            bg: '#E8F7E3',
            color: '#50B72A',
        },
        1: {
            name: '已冻结',
            bg: '#FF3E3E',
            color: '#FFF',
        },
        2: {
            name: '待启用',
            bg: '#FEF1DF',
            color: '#FF8411',
        },
    });
    // 服务状态常量
    const isStopUseStateData = reactive({
        0: {
            name: '正常',
            bg: '#E8F7E3',
            color: '#50B72A',
        },
        1: {
            name: '已停用',
            bg: '#FF3E3E',
            color: '#FFF',
        },
    });
    // 设备状态常量
    const deviceStateData = reactive({
        1: {
            name: '正常',
            bg: '#E8F7E3',
            color: '#50B72A',
        },
        2: {
            name: '待绑定',
            bg: '#FF8411',
            color: '#fff',
        },
    });
    const funArray = {
        'stopService':(val)=> submitStopService(val),
        'startService':(val)=> submitStartService(val),
        'resetPassword':(val)=> submitResetPassword(val),
        'stopAccount':(val)=> submitStopAccount(val),
        'unStopAccount':(val)=> submitUnstopAccount(val),
    }
    const openTipsModal = ref(false);
    const tipTitle = ref('')
    const contentTitle = ref('')
    const okText = ref('')
    const currentClickData = ref({});
    // 停用服务
    const stopService = (file) => {
        currentClickData.value = {...file}
        currentClickData.value.type='stopService'
        okText.value = '确认停用'
        tipTitle.value = '停用提示'
        contentTitle.value = `确定停用【${file.companyName}】该账号么？停用后用户将无法使用创建报告功能`
        openTipsModal.value = !openTipsModal.value;
        console.log('停用服务',file);
    }
    // 提交停用服务数据
    const submitStopService = async(val) => {
        console.log(val,'提交停用服务数据',currentClickData.value);
        let data = {
            reason:val.formState.adjustingEarning,
            attachmentList: val.formState.annex,
            companyId: currentClickData.value.companyId,
            status: 1
        }
        try {
            let res = await stopCompanyFreeze(data)
            if(res.code == 200) {
                message.success('停用服务成功')
                getTableData(userListRef.value.searchKey)
            }
        }catch(err) {
            console.log(err);
        }
    }
    // 启用服务
    const startService = (file) => {
        currentClickData.value = {...file}
        currentClickData.value.type='startService'
        okText.value = '确认启用'
        tipTitle.value = '启用提示'
        contentTitle.value = '确定启用该客户的账号么？'
        openTipsModal.value = !openTipsModal.value;
    }
    // 提交启用服务数据
    const submitStartService = async(val) => {
        let data = {
            reason:val.formState.adjustingEarning,
            attachmentList: val.formState.annex,
            companyId: currentClickData.value.companyId,
            status: 0
        }
        try {
            let res = await stopCompanyFreeze(data)
            if(res.code == 200) {
                message.success('启用服务成功')
                getTableData(userListRef.value.searchKey)
            }
        }catch(err) {
            console.log(err);
        }
    }
        // 冻结账户
        const stopAccount = (file) => {
        currentClickData.value = {...file}
        currentClickData.value.type='stopAccount'
        okText.value = '确认冻结'
        tipTitle.value = '冻结提示'
        contentTitle.value = `确定冻结【${file.companyName}】该账号么？冻结后用户将无法登录系统`
        openTipsModal.value = !openTipsModal.value;
    }
    // 提交冻结账户
    const submitStopAccount = async(val) => {
        let data = {
            reason:val.formState.adjustingEarning,
            attachmentList: val.formState.annex,
            companyId: currentClickData.value.companyId,
            status: 1
        }
        try {
            let res = await stopCompanyStatus(data)
            if(res.code == 200) {
                message.success('账户冻结成功')
                getTableData(userListRef.value.searchKey)
            }
        }catch(err) {
            console.log(err);
        }
    }
    // 解冻账号
    const unStopAccount = (file) => {
        currentClickData.value = {...file}
        currentClickData.value.type='unStopAccount'
        okText.value = '确认解冻'
        tipTitle.value = '解冻提示'
        contentTitle.value = '确定解冻该客户的账号么？'
        openTipsModal.value = !openTipsModal.value;
    }
    // 提交解冻账号
    const submitUnstopAccount = async(val) => {
        console.log('提交解冻账号',currentClickData.value);
        let data = {
            reason:val.formState.adjustingEarning,
            attachmentList: val.formState.annex,
            companyId: currentClickData.value.companyId,
            status: 0
        }
        try {
            let res = await stopCompanyStatus(data)
            if(res.code == 200) {
                message.success('账户解冻成功')
                getTableData(userListRef.value.searchKey)
            }
        }catch(err) {
            console.log(err);
        }
    }
    // 获取弹窗的内容
    const getModalData = (val)=> {
        // 调用不同的接口
        funArray[currentClickData.value.type](val)
        openTipsModal.value = !openTipsModal.value;
        getCompanyDetailData()
        console.log('获取弹窗的',val.formState);
    }
    // 绑定设备
    const openTipsManageModal = ref(false);
    const bindDeviceformState = ref({})
    const bindDeviceFn = (file) => {
        bindDeviceformState.value= {...file}
        openTipsManageModal.value = !openTipsManageModal.value;
        console.log('设备绑定',file);
    }
    // 设置管理员
    const openManageSetModal = ref(false);
    const selectCompanyData = ref({})
    const bindManager = (file) => {
        selectCompanyData.value = {...file}
        openManageSetModal.value = !openManageSetModal.value;
    }
    // 关联公司变量
    // 关联公司表格表头
    const tableColumnCompany = USER_DETAIL_COMPANY_CLOUMN;
    // 关联公司表格数据（假数据）
    // const tableDataCompany = reactive([
    //     {
    //         name: '北京大唐科技有限公司',
    //         type: 1,
    //         account: 'ZGH382834',
    //         isFreeze: 1,
    //         bindDevice: 'D438923',
    //         deviceState: 1,
    //         business: '按年付费，风电可研-陆上，截止2024-09-10',
    //         manage: '13000000000',
    //         createTime: '2023-09-09 18:00:00',
    //     },
    //     {
    //         name: '北京大唐科技有限公司',
    //         type: 1,
    //         account: 'ZGH382834',
    //         isFreeze: 1,
    //         bindDevice: 'D438923',
    //         deviceState: 1,
    //         business: '按年付费，风电可研-陆上，截止2024-09-10',
    //         manage: '13000000000',
    //         createTime: '2023-09-09 18:00:00',
    //     },
    //     {
    //         name: '北京大唐科技有限公司',
    //         type: 1,
    //         account: 'ZGH382834',
    //         isFreeze: 1,
    //         bindDevice: 'D438923',
    //         deviceState: 1,
    //         business: '按年付费，风电可研-陆上，截止2024-09-10',
    //         manage: '13000000000',
    //         createTime: '2023-09-09 18:00:00',
    //     },
    //     {
    //         name: '北京大唐科技有限公司',
    //         type: 1,
    //         account: 'ZGH382834',
    //         isFreeze: 1,
    //         bindDevice: 'D438923',
    //         deviceState: 1,
    //         business: '按年付费，风电可研-陆上，截止2024-09-10',
    //         manage: '13000000000',
    //         createTime: '2023-09-09 18:00:00',
    //     },
    // ]);
    const tableDataCompany = ref([])
    // 公司类别常量
    const companyTypeData = reactive({
        1: {
            name: '总公司',
            bg: '#E8F7E3',
            color: '#50B72A',
        },
        2: {
            name: '二级公司',
            bg: '#E8F7E3',
            color: '#50B72A',
        },
        3: {
            name: '三级公司',
            bg: '#FEF1DF',
            color: '#FF8411', 
        },
    });

    // 操作日志表格表头（假数据）
    const tableColumnLog = USER_DETAIL_LOG;
    const tableDataLog = reactive([
        {
            handleTime: '2020-09-09 18:00:00',
            handleUser: '张开',
            handleType: 1,
            handleCont: '账号状态【正常】-->【停用】',
            remark: '这是一个备注信息',
            attachments: [
                {
                    fileName: '文件名称',
                    fileUrl: '文件链接',
                },
                {
                    fileName: '文件名称',
                    fileUrl: '文件链接',
                },
            ],
        },
        {
            handleTime: '2020-09-09 18:00:00',
            handleUser: '张开',
            handleType: 1,
            handleCont: '账号状态【正常】-->【停用】',
            remark: '这是一个备注信息',
            attachments: [
                {
                    fileName: '文件名称',
                    fileUrl: '文件链接',
                },
                {
                    fileName: '文件名称',
                    fileUrl: '文件链接',
                },
            ],
        },
        {
            handleTime: '2020-09-09 18:00:00',
            handleUser: '张开',
            handleType: 1,
            handleCont: '新增服务【按次付费，20次，2023-09-09~2024-01-01】',
            remark: '这是一个备注信息',
            attachments: [
                {
                    fileName: '文件名称',
                    fileUrl: '文件链接',
                },
                {
                    fileName: '文件名称',
                    fileUrl: '文件链接',
                },
            ],
        },
    ]);
    // 操作日志表格页码信息
    const tablePageLog = reactive({
        current: 1,
        size: 10,
        totalNum: 3,
    });
    // 操作类型常量
    const handleTypeData = reactive({
        1: '新增',
        2: '编辑',
    });
    // 操作表格切换页码信息
    const tableLogChangePage = (page, pageSize) => {
        console.log(page);
        console.log(pageSize);
    };
    // 跳转到新增服务页面
    const goJumpPackage = (value) => {
        console.log(value);
        if (value) {
            router.push({
                path: 'addPackage',
                query: {
                    id: 'xxxx',
                },
            });
        } else {
            router.push({
                path: 'addPackage',
                query: {
                    id: route.query.id
                }
            });
        }
    };
    // 获取详情
    const getCompanyDetailData = async () => {
        await getCompanyDetail(route.query.id).then(async(res) => {
            console.log(res);
            if (res.code === 200) {
                tableDataAccount.value = [];
                detailInfo.value = res.data;
                await getCompanyListData(res.data.companyCode);
                sessionStorage.setItem('companyDetail', JSON.stringify(res.data));
                // tableDataAccount.value = [{...res.data,bindDevice:'', isFreeze:1,isStopUse:1,deviceState: 2,administrator:{contactName:'11',contactPhone:'2222'}}]
            }
            console.log(detailInfo.value);
            
        }).catch(err => {});
    };
    // 根据当前信息ID获取用户列表里面数据
    const getCompanyListData = async(companyCode) => {
        try {
            let res = await getCompanyPage({
                companyCode: companyCode,
                page: 1,
                pageSize: 10
            })            
            if (res.code == 200) {
                const obj = {...res.data.list[0], ...detailInfo.value};
                tableDataAccount.value = [obj];
            }
        }catch(err){
        }
    };
    onMounted(() => {
        getCompanyDetailData();
    });
    const goPackageDetail = ()=> {
        router.push({
            path: '/packageDetail',
        });
    }
</script>
