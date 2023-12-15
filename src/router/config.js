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
                path: 'user',
                name: 'user',
                component: () => import('@/pages/userList/index.vue'),
                redirect: '/user/list',
                meta: {
                    title: '用户管理',
                    showBreadcrumb: false,
                },
                children: [
                    {
                        path: 'list',
                        name: 'list',
                        component: () => import('@/pages/userList/list/index.vue'),
                        redirect: '/user/list/lists',
                        meta: {
                            title: '账号列表',
                            showBreadcrumb: true,
                        },
                        children: [ 
                            {
                                path: 'lists',
                                name: 'UserList',
                                component: () => import('@/pages/userList/list/UserList.vue'),
                                meta: {
                                    title: '账号列表',
                                    keepAlive: true,
                                    showBreadcrumb: false,
                                },
                            },
                            {
                                path: 'addUser',
                                name: 'addUser',
                                component: () => import('@/pages/userList/list/AddUser.vue'),
                                meta: {
                                    title: '新增用户',
                                    showBreadcrumb: true,
                                },
                            },
                            {
                                path: 'addPackage',
                                name: 'addPackage',
                                component: () => import('@/pages/userList/list/AddPackage.vue'),
                                meta: {
                                    title: '新增套餐',
                                    showBreadcrumb: true,
                                },
                            },
                            {
                                path: 'userDetail',
                                name: 'userDetail',
                                component: () => import('@/pages/userList/list/UserDetail.vue'),
                                meta: {
                                    title: '用户详情',
                                    showBreadcrumb: true,
                                },
                            }
                        ]
                    },
                   
                ]
            },
        ]
    },
    {
        path: '/login',
        name: 'login',
        component: () => import('@/pages/login/Login.vue'),
    }
];

