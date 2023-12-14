export const routes = [
    {
        path: '/',
        name: 'layout',
        component: () => import('@/layout/Layout.vue'),
        redirect: '/index',
        children:[
            {
                path: '/home',
                name: 'home',
                component: () => import('@/pages/home/Home.vue'),
                meta: {
                    title: '首页',
                },
            },
            {
                path: '/index',
                name: 'index',
                component: () => import('@/pages/home/Index.vue'),
                meta: {
                    title: '首页',
                },
            },
            {
                path: '/user',
                name: 'user',
                component: () => import('@/pages/user/user.vue'),
                meta: {
                    title: '账户管理',
                },
                redirect: '/userList',
                children: [{
                    path: '/userList',
                    name: 'userList',
                    component: () => import('@/pages/user/userList.vue'),
                    meta: {
                        title: '账户列表',
                    },
                },{
                    path: '/userList/userAdd',
                    name: 'userAdd',
                    component: () => import('@/pages/user/userAdd.vue'),
                    meta: {
                        title: '账户新增',
                    }
                }]
            },
        ]
    },
    {
        path: '/login',
        name: 'login',
        component: () => import('@/pages/login/Login.vue'),
    }
];
