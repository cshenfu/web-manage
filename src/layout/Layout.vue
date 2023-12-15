<template>
    <a-layout>
        <a-layout-sider v-model:collapsed="collapsed" :trigger="null" collapsible>
            <div class="logo" style="height: 40px"> </div>
            <a-menu v-model:selectedKeys="state.selectedKeys" @openChange="onOpenChange" theme="dark" mode="inline" :openKeys="state.openKeys">
                <a-sub-menu :key="item.key"  v-for="(item,index) in navData">
                    <template #icon>
                        <iconpark-icon :name="item.icon"></iconpark-icon>
                    </template>
                    <template #title>{{ item.title }}</template>
                    <a-menu-item :key="child.key" @click="goToPath(child)" v-for="(child,childIndex) in item['children']">{{ child.title }}</a-menu-item>
                </a-sub-menu>
            </a-menu>
            <div class="menu-fold">
                <iconpark-icon
                    v-if="collapsed"
                    @click="() => (collapsed = !collapsed)"
                    name="bianzu5"
                ></iconpark-icon>
                <iconpark-icon
                    v-else
                    name="caidanshouqi"
                    @click="() => (collapsed = !collapsed)"
                ></iconpark-icon>
            </div>
        </a-layout-sider>
        <a-layout>
            <a-layout-header class="layout-header top-header">
                <div class="flex-content flex-horzontal">
                    <span class="header-title">智能运营平台</span>
                    <div class="flex-horzontal flex-menu">
                        <span  v-for="(item,index) in headMenuData" :key="item.key" :class="headerIndex ==item.key?'active':''" @click="changeData(item)">
                            <iconpark-icon class="header-icon" :name="headerIndex ==item.key?item.activeIcoin :item.icon"></iconpark-icon>
                            {{ item.name }}
                        </span>
                    </div>
                    <div class="flex-horzontal top-header-user"> 
                        <!-- <a-avatar style="background-color:transparent;" :size="60">
                            <template #icon><iconpark-icon name="touxiang"></iconpark-icon></template>
                        </a-avatar>     -->
                        <iconpark-icon size="26" name="touxiang"></iconpark-icon>
                        <a-dropdown placement="bottomRight">
                            <div class="ant-dropdown-link" @click.prevent>
                                <span class="name">大水牛...</span>
                                <iconpark-icon name="sanjiaoxiala"></iconpark-icon>
                            </div>
                            <template #overlay>
                                <a-menu class="account-management system-wrap">
                                    <a-menu-item>
                                        <div class="item">退出系统</div>
                                    </a-menu-item>
                                </a-menu>
                            </template>
                        </a-dropdown>
                    </div>

                </div>
            </a-layout-header>
            <a-layout-header class="layout-header sub-header">
                <!-- <a-breadcrumb>
                    <a-breadcrumb-item>账号管理</a-breadcrumb-item>
                    <a-breadcrumb-item><span>账户列表</span></a-breadcrumb-item>
                </a-breadcrumb> -->
                <Breadcrumb></Breadcrumb>
            </a-layout-header>
            <a-layout-content
                :style="{
                    marginLeft: '16px',
                    padding: '24px 0 0 24px',
                    background: '#fff',
                    minHeight: 'calc(100vh - 100px)',
                }"
            >
                <router-view></router-view>
            </a-layout-content>
        </a-layout>
    </a-layout>
</template>

<script setup>
    import { MenuUnfoldOutlined, MenuFoldOutlined, MailOutlined } from '@ant-design/icons-vue';
    import Breadcrumb from '@/components/breadcrumb/index.vue';
    import { reactive, ref,watch ,onMounted} from 'vue';
    import { useRouter,useRoute } from 'vue-router';
    import { menumData,headMenuData} from '@/assets/js/static';
    import useLoginStore from '@/pinia/modules/login';
    import {storeToRefs} from 'pinia';
    const headerIndex = ref(headMenuData[0]['key']);
    const getRootSubmenuKeys = (data) => {
        let keys = [];
        data.forEach((item) => {
            keys.push(item.key);
            });
        return keys;
    }
    const navData = ref(menumData[headerIndex.value]);
    // 菜单默认展开参数
    const state = reactive({
        rootSubmenuKeys:getRootSubmenuKeys(navData.value),
        openKeys: [navData.value[0]['key']],
        selectedKeys:[navData.value[0]['children'][0]['key']],
    })
    const collapsed = ref(false);
    const router = useRouter();
    const route = useRoute();
    // 菜单跳转
    const goToPath = (val)=> {
        router.push({
            path: val.url
        })
        state.selectedKeys[0] = [val.key];
    }
    const onOpenChange = openKeys => {
        const latestOpenKey = openKeys.find(key => state.openKeys.indexOf(key) === -1);
        if (state.rootSubmenuKeys.indexOf(latestOpenKey) === -1) {
            state.openKeys = openKeys;
        } else {
            state.openKeys = latestOpenKey ? [latestOpenKey] : [];
        }        
    };
    // 监听侧边栏收缩
    watch(() => collapsed.value, () => {
        state.openKeys = collapsed.value ? [] : state.rootSubmenuKeys;
    });
    // 监听路由
    watch(() => route.path, (val) => {
        changeDataRoute(val)
        getRootSubmenuData()
    });
    // 切换header导航
    const changeData = async(val)=> {
        if(!val.path) return;
        navData.value = menumData[val.key]
        router.push({
            path: val.path
        })
    }
    // 初始化默认展开菜单
    const getRootSubmenuData = () => {
        navData.value.forEach((item)=>{
            item.children.forEach((child)=>{
                if(child.url === route.path){
                    state.openKeys =[item.key]
                    state.selectedKeys[0] = child.key;
                }
            })
        })
    }
    // 路由变化改变数据
    const changeDataRoute = async(val)=> {
        let result =''
        let { operationCenterData,dataServiceData,systemSettingsData} =menumData
        let allData  = [...operationCenterData, ...dataServiceData, ...systemSettingsData]
        allData.forEach((item)=>{
            item.children.forEach((child)=>{
                if(child.url === val){
                    result = child.headerKey
                }
            })
        })
        navData.value = menumData[result]
        headerIndex.value = result
        state.rootSubmenuKeys = getRootSubmenuKeys(navData.value)
        return result
    }
    onMounted( async () => {
        await changeDataRoute(route.path)
        getRootSubmenuData()
    })
</script>

<style lang="scss" scoped>
    .ant-layout {
        background-color: #f5f6fa;
        .fix-top {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            z-index: 99;
        }
    }

    .ant-layout-content {
        background-color: transparent;
    }

    .custom-dark-layout-content {
        height: calc(100% - 47px);
        background-color: transparent;
    }

    .custom-dark-layout-header {
        box-shadow: 0 0 35px #737373;
    }

    .ant-layout-sider {
        background: #202e54;
        background-image: url(../assets/img/layout/menu-bg.png);
        background-repeat: no-repeat;
        background-size: 200px 185px;
        background-position: bottom left;
        position: relative;
    }
    .menu-fold {
        position: absolute;
        bottom: 22px;
        left: 30px;
        cursor: pointer;
    }
    .ant-layout-content {
        overflow: auto;
    }
    .logo {
        height: 36px;
        margin: 24px 0;
        text-align: center;
        background: url(../assets/img/login/login-logo.png) no-repeat;
        background-size: 108px 36px;
        background-position: 23px 0px;
        overflow: hidden;
        transition: width ease 0.2s;
    }
    .layout-header {
        display: flex;
        align-items: center;
        height: 50px;
        padding: 0 16px;
    }
    .top-header {
        background: #ffffff;
    }
    .sub-header {
        background: transparent;
    }
    .flex-content {
        width: 100%;
    }
    .flex-horzontal {
        display: flex;
        align-items: center;
        justify-content: space-between;
    }
    .flex-menu {
        display: flex;
        align-items: center;
        span {
            cursor: pointer;
            padding: 0 12px;
            border-radius: 8px;
            margin: 0 10px;
            height: 36px;
            line-height: 36px;
            display: flex;
            align-items: center;
            &.active {
                color: #ffffff;
                background: #036b64;
            }
        }
        .header-icon {
            margin-right: 9px;
        }
    }
    .header-title {
        font-weight: bold;
    }
    .ant-dropdown-link{
        margin-left: 8px;
        display: flex;
        align-items: center;
        flex: none;
        height: 30px;
    }
    :deep(.ant-menu-dark) {
        background: transparent;
    }
    :deep(.ant-menu-dark.ant-menu-inline .ant-menu-sub.ant-menu-inline) {
        background: #182445;
    }
    :deep(.ant-menu-dark .ant-menu-item-selected) {
        background: linear-gradient(90deg, #036b64 0%, #3fafa8 100%);
        border-radius: 4px;
    }
    :deep(.ant-menu-inline .ant-menu-item) {
        width: auto;
        margin: 0 16px;
        padding-left: 35px !important;
    }
    :deep(.ant-menu-dark:not(.ant-menu-horizontal) .ant-menu-submenu-title:active) {
        background: transparent;
    }
    :deep(.ant-breadcrumb li) {
        font-size: 12px;
    }
    :deep(.ant-breadcrumb li:last-child) {
        color: #036b64;
        font-weight: 500;
    }
    // 菜单收起子菜单样式重置
    :deep(.ant-menu-dark.ant-menu-submenu > .ant-menu) {
        background-color: #ffffff;
    }
</style>
