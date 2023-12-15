<template>
    <a-menu v-model:selectedKeys="selectedKeys" theme="dark" mode="inline">
        <a-sub-menu :key="menu['title']" v-for="menu in menuData[menuType]">
            <template #icon>
                <iconpark-icon :name="menu['icon']"></iconpark-icon>
            </template>
            <template #title>{{menu['title']}}</template>
            <a-menu-item v-for="subMenu in menu['children']" :key="subMenu['title']" @click="goToPath(subMenu['url'])">{{subMenu['title']}}</a-menu-item>
            <!-- <a-menu-item key="2a">加密管理</a-menu-item> -->
        </a-sub-menu>
        <img src="https://henry-test1.obs.cn-east-3.myhuaweicloud.com/one-step/point-file/login-logo.png" alt="">
    </a-menu>
</template>
<script setup>
    import { reactive, ref } from 'vue';
    import { MenuUnfoldOutlined, MenuFoldOutlined, MailOutlined } from '@ant-design/icons-vue';
    const selectedKeys = reactive(['1a']);
    const menuType = ref('operateCenter');
    const menuData = reactive({
        operateCenter: [
            {
                title: '账号管理',
                icon: 'zhanghaoguanli',
                children: [
                    {
                        title: '账号列表',
                        url: '',
                    },
                    {
                        title: '加密管理',
                        url: '',
                    },
                ],
            },
            {
                title: '项目管控',
                icon: 'zhanghaoguanli',
                children: [
                    {
                        title: '项目列表',
                        url: '',
                    },
                ],
            },
            {
                title: '数据报表',
                icon: 'shujubaobiao',
                children: [
                    {
                        title: '客户项目统计',
                        url: '',
                    },
                ],
            },
        ],
        dataService: [{
            title: '项目模板管理',
            icon: 'xiangmumobanguanli',
            children: [{
                title: '项目模板',
                url: ''
            }, {
                title: '类型管理',
                url: ''
            },{
                title: '参数管理',
                url: ''
            }, {
                title: '标签管理',
                url: ''
            }]
        },{
            title: '数据接入管理',
            icon: 'xiangmumobanguanli',
            children: [{
                title: '数据接入列表',
                url: ''
            }]
        },{
            title: '通用数据管理',
            icon: 'xiangmumobanguanli',
            children: [{
                title: '风电设备库',
                url: ''
            }, {
                title: '测风塔数据库',
                url: ''
            },{
                title: '中尺度数据库',
                url: ''
            }, {
                title: '标签管理',
                url: ''
            }]
        }]
    });
</script>
