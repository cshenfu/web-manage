<template>
    <a-layout>
        <a-layout-sider
            v-model:collapsed="collapsed"
            :trigger="null"
            collapsible
            :collapsedWidth="60"
        >
            <div
                class="logo"
                :style="{
                    width: !collapsed ? 'auto' : '24px',
                    height: !collapsed ? '40px' : '24px',
                    '--imgae-position': !collapsed ? '23px' : '18px',
                    '--imgae-margiin': !collapsed ? '30px' : '20px',
                    '--image-size-width': !collapsed ? '108px' : '72px',
                    '--image-size-height': !collapsed ? '32px' : '24px',
                }"
            >
            </div>
            <a-menu
                v-model:selectedKeys="state.selectedKeys"
                @openChange="onOpenChange"
                theme="dark"
                mode="inline"
                :openKeys="state.openKeys"
            >
                <a-sub-menu :key="item.key" v-for="(item, index) in navData">
                    <template #icon>
                        <iconpark-icon :name="item.icon"></iconpark-icon>
                    </template>
                    <template #title>{{ item.title }}</template>
                    <a-menu-item
                        :key="child.key"
                        @click="goToPath(child)"
                        v-for="(child, childIndex) in item['children']"
                        >{{ child.title }}</a-menu-item
                    >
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
                        <span
                            v-for="(item, index) in headMenuData"
                            :key="item.key"
                            :class="headerIndex == item.key ? 'active' : ''"
                            @click="changeData(item)"
                        >
                            <iconpark-icon
                                class="header-icon"
                                :name="headerIndex == item.key ? item.activeIcoin : item.icon"
                            ></iconpark-icon>
                            {{ item.name }}
                        </span>
                    </div>
                    <div class="flex-horzontal top-header-user">
                        <!-- <a-avatar style="background-color:transparent;" :size="60">
                            <template #icon><iconpark-icon name="touxiang"></iconpark-icon></template>
                        </a-avatar>     -->
                        <iconpark-icon size="26" name="touxiang"></iconpark-icon>
                        <a-dropdown
                            @openChange="onShowDropdown"
                            :trigger="['click']"
                            placement="bottomRight"
                        >
                            <div class="ant-dropdown-link" @click.prevent>
                                <span class="name">{{ username }}</span>
                                <iconpark-icon
                                    :name="!isShowDropdown ? 'sanjiaoxiala' : 'sanjiaoshouqi'"
                                ></iconpark-icon>
                            </div>
                            <template #overlay>
                                <a-menu class="account-management system-wrap">
                                    <a-menu-item>
                                        <div class="item" @click.stop="logout">退出系统</div>
                                    </a-menu-item>
                                </a-menu>
                            </template>
                        </a-dropdown>
                    </div>
                </div>
            </a-layout-header>
            <!-- <a-layout-header class="layout-header sub-header"> -->
            <!-- <a-breadcrumb>
                    <a-breadcrumb-item>账号管理</a-breadcrumb-item>
                    <a-breadcrumb-item><span>账户列表</span></a-breadcrumb-item>
                </a-breadcrumb> -->
            <!-- <Breadcrumb></Breadcrumb> -->
            <!-- </a-layout-header> -->
            <a-layout-content
                :style="{
                    marginLeft: '16px',
                    minHeight: 'calc(100vh - 50px)',
                }"
            >
                <div class="second-header">
                    <Breadcrumb></Breadcrumb>
                </div>
                <router-view></router-view>
            </a-layout-content>
        </a-layout>
    </a-layout>
</template>

<script setup>
    import Breadcrumb from '@/components/breadcrumb/Index.vue';
    import { reactive, ref, watch, onMounted, onBeforeUnmount } from 'vue';
    import { useRouter, useRoute } from 'vue-router';
    import { menumData, headMenuData } from '@/assets/js/static';
    import useLoginStore from '@/pinia/modules/login';
    import { storeToRefs } from 'pinia';
    import { routes } from '@/router/config';
    import { useWindowSize } from '@vueuse/core';
    const username = ref('');
    const headerIndex = ref(headMenuData[0]['key']);
    const getRootSubmenuKeys = (data) => {
        let keys = [];
        data &&
            data.length &&
            data.forEach((item) => {
                keys.push(item.key);
            });
        return keys;
    };
    const navData = ref(menumData[headerIndex.value]);
    // 菜单默认展开参数
    const state = reactive({
        rootSubmenuKeys: getRootSubmenuKeys(navData.value),
        openKeys: [],
        selectedKeys: [],
    });
    const collapsed = ref(false);
    const router = useRouter();
    const route = useRoute();
    // 菜单跳转
    const goToPath = (val) => {
        router.push({
            path: val.url,
        });
        // state.selectedKeys[0] = [val.url];
    };
    const onOpenChange = (openKeys) => {
        const latestOpenKey = openKeys.find((key) => state.openKeys.indexOf(key) === -1);
        if (state.rootSubmenuKeys.indexOf(latestOpenKey) === -1) {
            state.openKeys = openKeys;
        } else {
            state.openKeys = latestOpenKey ? [latestOpenKey] : [];
        }
    };
    // 监听侧边栏收缩
    // watch(
    //     () => collapsed.value,
    //     () => {
    //         // state.openKeys = collapsed.value ? [] : state.rootSubmenuKeys;
    //         console.log('观察', state.openKeys);
    //     },
    // );
    // 监听路由
    watch(
        () => route.path,
        (val) => {
            changeDataRoute(val);
        },
    );
    const isShowDropdown = ref(false);
    // header下拉菜单事件
    const onShowDropdown = (value) => {
        isShowDropdown.value = value;
    };
    // 切换header导航
    const changeData = async (val) => {
        if (!val.path) return;
        navData.value = menumData[val.key];
        router.push({
            path: val.path,
        });
    };
    // 路由变化改变数据
    const changeDataRoute = async (val) => {
        let result = getRootRoutes(routes, val);
        navData.value = result ? menumData[result.meta.headerKey] : [];
        headerIndex.value = result ? result.meta.headerKey : '';
        state.rootSubmenuKeys = getRootSubmenuKeys(navData.value);
        state.openKeys = result ? [result.meta.menuKey] : [];
        state.selectedKeys[0] = result ? route.meta.activeKey : [];
        if (route.meta.activeKey) {
            sessionStorage.setItem('leftMenuActiveKey', route.meta.activeKey);
        }
        return result;
    };
    // 递归查找路由children路径
    const getRootRoutes = (routes, path) => {
        for (const route of routes) {
            if (route.path === path) {
                return route;
            }
            if (route.children) {
                const found = getRootRoutes(route.children, path);
                if (found) {
                    return found;
                }
            }
        }
    };
    const loginBgLeft = ref(0);
    const handleResize = () => {
        if (window.innerWidth < 1400) {
            loginBgLeft.value = window.innerWidth - 1400;
        }
    };
    onMounted(async () => {
        username.value = sessionStorage.getItem('username')
            ? sessionStorage.getItem('username')
            : '';
        await changeDataRoute(route.path);
        // window.addEventListener('resize', handleResize);
    });
    onBeforeUnmount(() => {
        // 移除窗口大小变化的监听器
        // window.removeEventListener('resize', handleResize);
    });
    // 退出系统
    const logout = () => {
        sessionStorage.clear();
        router.push({
            path: '/operate/login',
        });
    };
</script>

<style lang="scss" scoped>
    .icon-color {
        color: #ffffff !important;
    }
    .ant-layout {
        background-color: #f5f6fa;
        height: 100vh;
        overflow-y: hidden;
        .fix-top {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            z-index: 99;
        }
    }
    .second-header {
        height: 52px;
        display: flex;
        align-items: center;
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
        left: 24px;
        cursor: pointer;
    }
    .ant-layout-content {
        overflow: auto;
    }
    .logo {
        height: 40px;
        margin: 24px 0 18px 0;
        text-align: center;
        background: url(../assets/img/login/login-logo.png) no-repeat;
        background-size: var(--image-size-width) var(--image-size-height);
        background-position: left;
        margin-left: var(--imgae-margiin);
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
        z-index: 9;
        background: #ffffff;
        box-shadow: 0 0 15px rgba($color: #000000, $alpha: 0.2);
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
            &:hover {
                // background: #036b64;
                // color: #ffffff;
                font-weight: bold;
            }
        }
        .header-icon {
            margin-right: 9px;
        }
    }

    .header-title {
        font-weight: bold;
    }
    .ant-dropdown-link {
        margin-left: 8px;
        display: flex;
        align-items: center;
        flex: none;
        height: 30px;
        .name {
            max-width: 155px;
            padding-right: 5px;
            overflow: hidden;
            display: -webkit-box;
            -webkit-line-clamp: 1;
            -webkit-box-orient: vertical;
            text-overflow: ellipsis;
            cursor: pointer;
            padding-right: 5px;
        }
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
