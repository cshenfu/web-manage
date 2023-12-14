<template>
    <a-layout>
        <a-layout-sider v-model:collapsed="collapsed" :trigger="null" collapsible>
            <div class="logo" style="height: 40px"> </div>
            <a-menu v-model:selectedKeys="selectedKeys" theme="dark" mode="inline">
                <a-sub-menu key="sub1" @titleClick="titleClick">
                    <template #icon>
                        <MailOutlined />
                    </template>
                    <template #title>账号管理</template>
                    <a-menu-item key="1a" @click="goToPath('/user')">账号列表</a-menu-item>
                    <a-menu-item key="2a">加密管理</a-menu-item>
                </a-sub-menu>
                <a-sub-menu key="sub2" @titleClick="titleClick">
                    <template #icon>
                        <MailOutlined />
                    </template>
                    <template #title>项目管控</template>
                    <a-menu-item key="1b">项目列表</a-menu-item>
                    <a-menu-item key="2b">项目</a-menu-item>
                    <a-menu-item key="3b">Option 3</a-menu-item>
                    <a-menu-item key="4b">Option 4</a-menu-item>
                </a-sub-menu>
                <a-sub-menu key="sub3" @titleClick="titleClick">
                    <template #icon>
                        <MailOutlined />
                    </template>
                    <template #title>数据报表</template>
                    <a-menu-item key="1c">客户项目同级</a-menu-item>
                    <a-menu-item key="2c">Option 2</a-menu-item>
                    <a-menu-item key="3c">Option 3</a-menu-item>
                    <a-menu-item key="4c">Option 4</a-menu-item>
                </a-sub-menu>
            </a-menu>
            <menu-unfold-outlined
                v-if="collapsed"
                class="trigger"
                @click="() => (collapsed = !collapsed)"
            />
            <menu-fold-outlined v-else class="trigger" @click="() => (collapsed = !collapsed)" />
        </a-layout-sider>
        <a-layout>
            <a-layout-header class="layout-header top-header">
                <div class="flex-content flex-horzontal">
                    <span class="header-title">智能运营平台</span>
                    <div class="flex-horzontal flex-menu">
                        <span class="active">运营中心</span>
                        <span>数据服务</span>
                        <span>系统设置</span>
                    </div>
                    <div> 用户信息部分 </div>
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
    import { reactive, ref } from 'vue';
    import { useRouter } from 'vue-router';
    const selectedKeys = reactive(['1a']);
    const collapsed = ref(false);
    const titleClick = (val) => {
        console.log(val);
    };
    const router = useRouter();
    const goToPath =(val)=> {
        router.push({
            path: val
        })
    }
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
    }
    .ant-layout-content {
        overflow: auto;
    }
    .logo {
        height: 36px;
        margin: 24px auto;
        text-align: center;
        background: url(../assets/img/login/login-logo.png) no-repeat;
        background-size: 108px 36px;
        background-position: 30px 0px;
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
            margin: 0 15px;
            height: 36px;
            line-height: 36px;
            &.active {
                color: #ffffff;
                background: #036b64;
            }
        }
    }
    .header-title {
        font-weight: bold;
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
    :deep(.ant-breadcrumb li) {
        font-size: 12px;
    }
    :deep(.ant-breadcrumb li:last-child) {
        color: #036b64;
        font-weight: 500;
    }
</style>
