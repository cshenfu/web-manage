<template>
    <div class="detail-header">
        <div class="header-info">
            <div class="logo"> LOGO </div>
            <div class="info">
                <h3>
                    <span>北京五环临时登记方式的看法</span>
                    <p>
                        <iconpark-icon name="kehujingli"></iconpark-icon>
                        <span>客户经理：<i>张三/18399293949</i></span>
                    </p>
                </h3>
                <h5>
                    <a-tag color="#1CAF6B">电力公司</a-tag>
                    <a-tag color="#6E8EFC">总公司</a-tag>
                    <a-tag color="#60A1FF">公有云</a-tag>
                </h5>
                <p>
                    <span
                        >管理员：
                        <i>张三/18900000000</i>
                    </span>
                    <span
                        >公司联系人：
                        <i>张三/18900000000</i>
                        <i>张三/18900000000</i>
                    </span>
                </p>
                <p>
                    <span
                        >平台地址：
                        <i class="special">https://www.ssss.com</i>
                    </span>
                    <span
                        >客户地址：
                        <i>北京西城区休息休息xxxx</i>
                    </span>
                </p>
                <p>
                    <span
                        >各种简介时间都付了多少但是离开家分店三六九等斯洛伐克觉得斯洛伐克江东父老看电视剧法律的刷卡缴费多少了开发老师的空间发多少来看风景空间发生了地方科技的水立方空间大师傅来看电视剧范德萨李开复上来看到就付了多少积分的数量开发阶段离开时间都付了多少会计法第三方</span
                    >
                </p>
                <div class="handle-icon" @click="goJumpEdit">
                    <iconpark-icon class="edit-icon" name="bianji"></iconpark-icon>
                </div>
            </div>
            <!-- <div class="contact"> </div> -->
        </div>
    </div>
    <div class="detail-content">
        <h4 class="content-title">
            <img src="../../../assets/img/user/detail-title.png" alt="" />
            账号信息
        </h4>
        <TableList
            class="table-common table-account"
            :isShowPage="false"
            :tableData="tableDataAccount"
            :tableColumn="tableColumnAccount"
        >
            <template #accountState="record">
                <a-tag
                    :color="accountStateData[record['accountState']]['bg']"
                    :style="{ color: accountStateData[record['accountState']]['color'] }"
                    >{{ accountStateData[record['accountState']]['name'] }}</a-tag
                >
            </template>
            <template #serverState="record">
                <a-tag
                    :color="serverStateData[record['serverState']]['bg']"
                    :style="{ color: serverStateData[record['serverState']]['color'] }"
                    >{{ serverStateData[record['serverState']]['name'] }}</a-tag
                >
            </template>
            <template #deviceState="record">
                <a-tag
                    :color="deviceStateData[record['deviceState']]['bg']"
                    :style="{ color: deviceStateData[record['deviceState']]['color'] }"
                    >{{ deviceStateData[record['deviceState']]['name'] }}</a-tag
                >
            </template>
            <template #manage="record">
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
        <div class="content-desc">
            <template v-for="(card, cardIndex) in data" :key="cardIndex">
                <div class="content-card" v-show="!showMoreKey || (showMoreKey && cardIndex < 4)">
                    <h4>
                        <span
                            >创建时间：<i>{{ card['createTime'] }}</i></span
                        >
                        <div
                            class="card-state"
                            :style="{
                                color: stateData[card['state']]['color'],
                                background: stateData[card['state']]['bg'],
                            }"
                        >
                            <iconpark-icon
                                :size="22"
                                :name="stateData[card['state']]['icon']"
                            ></iconpark-icon>
                            {{ stateData[card['state']]['text'] }}
                        </div>
                    </h4>
                    <p>
                        <span
                            >套餐类型：<i>{{ typeData[card['type']] }}</i></span
                        >
                    </p>
                    <p>
                        <span
                            >订购功能：<i>{{ typeNameData[card['typeName']] }}</i></span
                        >
                    </p>
                    <p>
                        <span
                            >套餐期限：<i>{{ card['rangeDate'] }}</i></span
                        >
                    </p>
                    <p>
                        <span
                            >剩余额度：<i>{{ card['limit'] }}</i></span
                        >
                    </p>
                    <div
                        class="handle-group-button"
                        v-show="card['state'] == 1 || card['state'] == 2"
                    >
                        <a-button v-show="card['state'] == 2">取消套餐</a-button>
                        <a-button class="submit" @click="goJumpPackage(card)">套餐续约</a-button>
                    </div>
                </div>
            </template>
        </div>
        <div class="show-more" v-show="showMoreKey" @click="showMoreKey = false"
            >查看更多套餐（{{ data.length - 4 }}）
            <iconpark-icon :size="11" name="shuangjiantouxiala"></iconpark-icon
        ></div>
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
            <template #type="record">
                <a-tag
                    :color="companyTypeData[record['type']]['bg']"
                    :style="{ color: companyTypeData[record['type']]['color'] }"
                    >{{ companyTypeData[record['type']]['name'] }}</a-tag
                >
            </template>
            <template #accountState="record">
                <a-tag
                    :color="accountStateData[record['accountState']]['bg']"
                    :style="{ color: accountStateData[record['accountState']]['color'] }"
                    >{{ accountStateData[record['accountState']]['name'] }}</a-tag
                >
            </template>
            <template #serverState="record">
                <a-tag
                    :color="serverStateData[record['serverState']]['bg']"
                    :style="{ color: serverStateData[record['serverState']]['color'] }"
                    >{{ serverStateData[record['serverState']]['name'] }}</a-tag
                >
            </template>
            <template #deviceState="record">
                <a-tag
                    :color="deviceStateData[record['deviceState']]['bg']"
                    :style="{ color: deviceStateData[record['deviceState']]['color'] }"
                    >{{ deviceStateData[record['deviceState']]['name'] }}</a-tag
                >
            </template>
            <template #manage="record">
                <span>{{ record['manageName'] }}/{{ record['manageTel'] }}</span>
            </template>
            <template #business="record">
                <span>{{ record['business'] }}</span>
            </template>
            <template #operation="record">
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
            <template #handleType="record">
                <span>{{ handleTypeData[record['handleType']] }}</span>
            </template>
            <template #attachments="record">
                <span v-for="file in record['attachments']">{{ file['fileName'] }}</span>
            </template>
        </TableList>
    </div>
</template>
<style lang="scss" scoped>
    @import './UserDetail.scss';
</style>
<script setup>
    import { reactive, ref, onMounted } from 'vue';
    import { useRouter } from 'vue-router';
    import TableList from '@/components/tableList/TableList.vue';
    import {
        USER_DETAIL_ACCOUNT_CLOUMN,
        USER_DETAIL_COMPANY_CLOUMN,
        USER_DETAIL_LOG,
    } from './UserDatail';
    const router = useRouter();
    // 账户信息变量
    // 账户列表表头
    const tableColumnAccount = USER_DETAIL_ACCOUNT_CLOUMN;
    // 账户表格数据
    const tableDataAccount = reactive([
        {
            account: 'MC38299553',
            accountState: 1,
            serverState: 1,
            bindDevice: 'D294392',
            deviceState: 1,
            manageName: '张三',
            manageTel: '13000000000',
        },
    ]);
    // 账号状态常量
    const accountStateData = reactive({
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
    const serverStateData = reactive({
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
            accountState: 1,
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
            accountState: 1,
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
            accountState: 1,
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
            accountState: 1,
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

    // 用户套餐数据
    const data = reactive([
        {
            createTime: '2023-09-10',
            type: 1, // 1 按年付费 2 按半年付 3 按季付费 4 按次付费 5 试用一个月
            typeName: 1,
            rangeDate: '2023-09-10~2024-09-10',
            limit: '1年',
            state: 1, // 1 已生效 2 待生效 3 已取消 4 已结束
        },
        {
            createTime: '2023-09-10',
            type: 2, // 1 按年付费 2 按半年付 3 按季付费 4 按次付费 5 试用一个月
            typeName: 2,
            rangeDate: '2023-09-10~2024-09-10',
            limit: '1年',
            state: 2, // 1 已生效 2 待生效 3 已取消 4 已结束
        },
        {
            createTime: '2023-09-10',
            type: 3, // 1 按年付费 2 按半年付 3 按季付费 4 按次付费 5 试用一个月
            typeName: 3,
            rangeDate: '2023-09-10~2024-09-10',
            limit: '1年',
            state: 3, // 1 已生效 2 待生效 3 已取消 4 已结束
        },
        {
            createTime: '2023-09-10',
            type: 4, // 1 按年付费 2 按半年付 3 按季付费 4 按次付费 5 试用一个月
            typeName: 1,
            rangeDate: '2023-09-10~2024-09-10',
            limit: '1年',
            state: 4, // 1 已生效 2 待生效 3 已取消 4 已结束
        },
        {
            createTime: '2023-09-10',
            type: 4, // 1 按年付费 2 按半年付 3 按季付费 4 按次付费 5 试用一个月
            typeName: 1,
            rangeDate: '2023-09-10~2024-09-10',
            limit: '1年',
            state: 4, // 1 已生效 2 待生效 3 已取消 4 已结束
        },
    ]);
    // 控制套餐是否显示更多
    let showMoreKey = ref(false);
    const typeData = reactive({
        1: '按年付费',
        2: '按半年付',
        3: '按季付费',
        4: '按次付费',
        5: '试用一个月',
    });
    const typeNameData = reactive({
        1: '风电可研-陆上',
        2: '光伏可研-陆上',
        3: '风电可研-陆上，光伏可研-陆上',
    });
    const stateData = reactive({
        1: {
            icon: 'yishengxiao',
            text: '已生效',
            color: '#50B72A',
            bg: '#E8F7E3',
        },
        2: {
            icon: 'daishengxiao',
            text: '待生效',
            color: '#FF8411',
            bg: '#FEF1DF',
        },
        3: {
            icon: 'yiquxiao',
            text: '已取消',
            color: '#363B4D',
            bg: '#EEEFF2',
        },
        4: {
            icon: 'yijieshu',
            text: '已结束',
            color: '#7C8294',
            bg: '#EEEFF2',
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
    // 跳转到编辑账户页面
    const goJumpEdit = () => {
        router.push({
            path: 'addUser',
            query: {
                userId: 'xxxx',
            },
        });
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

    onMounted(() => {
        showMoreKey.value = data.length > 4;
    });
</script>
