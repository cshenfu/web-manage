<template>
    <div class="user-list-detail">
        <Information :dataInfo="detailInfo"></Information>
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
                        :color="deviceStateData[record['deviceState']]['bg']"
                        :style="{ color: deviceStateData[record['deviceState']]['color'] }"
                        >{{ deviceStateData[record['deviceState']]['name'] }}</a-tag
                    >
                </template>
                <template #manage="{record}">
                    <span>{{ record['manageName'] }}/{{ record['manageTel'] }}</span>
                </template>
                <template #operation="record">
                    <span class="handle-span">停用服务</span>
                    <span class="handle-span">冻结账号</span>
                    <span class="handle-span">设备绑定</span>
                    <span class="handle-span">管理员设置</span>
                </template>
            </TableList>
            <h4 class="content-title">
                <span>
                    <img src="../../../assets/img/user/detail-title.png" alt="" />
                    套餐信息
                </span>
                <a-button type="primary" @click="goJumpPackage()">
                    <iconpark-icon name="xinzeng"></iconpark-icon>
                    新增套餐
                </a-button>
            </h4>
            <Package @cancelPackage="cancelPackage" @goJumpPackage="goJumpPackage" :detailInfo="detailInfo"></Package>
            <h4 class="content-title">
                <img src="../../../assets/img/user/detail-title.png" alt="" />
                关联公司
            </h4>
            <TableList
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
                <template #operation="{record}">
                    <span class="handle-span">停用服务</span>
                    <span class="handle-span">冻结账号</span>
                    <span class="handle-span">设备绑定</span>
                    <span class="handle-span">管理员设置</span>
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
            <tips-modal
                :tipType="'danger'"
                class="tip-content-modal"
                :okText="'确定取消'"
                :showForm="true"
                :openTipsModal.sync="openTipsModal"
                :width="'490px'"
                @handleChangeFileModal="handleChangeModal"
            >
                <template #customTitle>{{ '取消套餐提示' }}</template>
                <template #contentBody>
                    <h4 style="padding-top: 10px">确定取消该客户的当前套餐吗？</h4>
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
    import Package from './components/Package.vue';
    import Information from './components/Information.vue';
    import TableList from '@/components/tableList/TableList.vue';
    import TipsModal from '../list/components/TipsModal.vue';
    import {getCompanyDetail} from '@/api/modules/user';
    import { useObsUpload } from '../../../components/obsClient/obsUpload';
    let obsUpload = useObsUpload();
    import {
        USER_DETAIL_ACCOUNT_CLOUMN,
        USER_DETAIL_COMPANY_CLOUMN,
        USER_DETAIL_LOG,
    } from './UserDatail';
    const detailInfo = ref({});
    const router = useRouter();
    const route = useRoute();
    const openTipsModal = ref(false);
    const handleChangeModal = (value) => {
        // 验证通过后提交
        console.log(value);
        openTipsModal.value = false;
    };
    // 取消套餐事件
    const cancelPackage = (value) => {
        openTipsModal.value = true;
    };
    // 账户信息变量
    // 账户列表表头
    const tableColumnAccount = USER_DETAIL_ACCOUNT_CLOUMN;
    // 账户表格数据
    const tableDataAccount = reactive([
        {
            account: 'MC38299553',
            isFreeze: 1,
            isStopUse: 1,
            bindDevice: 'D294392',
            deviceState: 1,
            manageName: '张三',
            manageTel: '13000000000',
        },
    ]);
    // 账号状态常量
    const isFreezeStateData = reactive({
        1: {
            name: '正常',
            bg: '#E8F7E3',
            color: '#50B72A',
        },
        2: {
            name: '已冻结',
            bg: '#E8F7E3',
            color: '#50B72A',
        },
        3: {
            name: '待启用',
            bg: '#FEF1DF',
            color: '#FF8411',
        },
    });
    // 服务状态常量
    const isStopUseStateData = reactive({
        1: {
            name: '正常',
            bg: '#E8F7E3',
            color: '#50B72A',
        },
        2: {
            name: '已停用',
            bg: '#E8F7E3',
            color: '#50B72A',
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
            name: '带绑定',
            bg: '#E8F7E3',
            color: '#50B72A',
        },
    });

    // 关联公司变量
    // 关联公司表格表头
    const tableColumnCompany = USER_DETAIL_COMPANY_CLOUMN;
    // 关联公司表格数据
    const tableDataCompany = reactive([
        {
            name: '北京大唐科技有限公司',
            type: 1,
            account: 'ZGH382834',
            isFreeze: 1,
            bindDevice: 'D438923',
            deviceState: 1,
            business: '按年付费，风电可研-陆上，截止2024-09-10',
            manage: '13000000000',
            createTime: '2023-09-09 18:00:00',
        },
        {
            name: '北京大唐科技有限公司',
            type: 1,
            account: 'ZGH382834',
            isFreeze: 1,
            bindDevice: 'D438923',
            deviceState: 1,
            business: '按年付费，风电可研-陆上，截止2024-09-10',
            manage: '13000000000',
            createTime: '2023-09-09 18:00:00',
        },
        {
            name: '北京大唐科技有限公司',
            type: 1,
            account: 'ZGH382834',
            isFreeze: 1,
            bindDevice: 'D438923',
            deviceState: 1,
            business: '按年付费，风电可研-陆上，截止2024-09-10',
            manage: '13000000000',
            createTime: '2023-09-09 18:00:00',
        },
        {
            name: '北京大唐科技有限公司',
            type: 1,
            account: 'ZGH382834',
            isFreeze: 1,
            bindDevice: 'D438923',
            deviceState: 1,
            business: '按年付费，风电可研-陆上，截止2024-09-10',
            manage: '13000000000',
            createTime: '2023-09-09 18:00:00',
        },
    ]);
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

    // 操作日志表格表头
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
            handleCont: '新增套餐【按次付费，20次，2023-09-09~2024-01-01】',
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
    // 跳转到新增套餐页面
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
            });
        }
    };
    // 获取详情
    const getCompanyDetailData = async () => {
        await getCompanyDetail(route.query.id).then(res => {
            console.log(res);
            if (res.code === 200) {
                detailInfo.value = res.data;
                getLogoUrl(res.data.logo);
            }
            
        }).catch(err => {});
    };
    // 获取公司logo
    const getLogoUrl = async(url) => {
        await obsUpload.getFileUrl(url).then((res) => {
            detailInfo.value.logoUrl = res;
        });
    };
    onMounted(() => {
        getCompanyDetailData()
    });
</script>
