export const routes = [
    {
        path: '/',
        name: 'layout',
        component: () => import('@/layout/Layout.vue'),
        redirect: '/user',
        children:[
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
                        name: 'userListAll',
                        component: () => import('@/pages/userList/list/index.vue'),
                        redirect: '/user/list/lists',
                        meta: {
                            title: '账号列表',
                            showBreadcrumb: true,
                        },
                        children: [ 
                            {
                                path: 'lists',
                                name: 'userList',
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
                                component: () => import('@/pages/userList/detail/UserDetail.vue'),
                                meta: {
                                    title: '用户详情',
                                    showBreadcrumb: true,
                                },
                            }
                        ]
                    },
                    {
                        path:'encryptList',
                        name: 'encryptList',
                        component: () => import('@/pages/encrypt/encryptList'),
                        meta: {
                            title: '加密管理',
                            showBreadcrumb: true,
                        },
                    }
                   
                ]
            },
            {
                path: 'projectContro',
                name: 'projectControIndex',
                component: () => import('@/pages/projectControl/Index.vue'),
                redirect: '/projectContro/list',
                meta: {
                    title: '项目管控',
                    showBreadcrumb: false,
                },
                children: [
                    {
                        path: 'list',
                        name: 'projectControList',
                        component: () => import('@/pages/projectControl/ProjectControlList.vue'),
                        meta: {
                            title: '项目列表',
                            showBreadcrumb: true,
                        },
                    },{
                        path: 'detail',
                        name: 'projectDetail',
                        component: () => import('@/pages/projectControl/ProjectDetail.vue'),
                        meta: {
                            title: '项目详情',
                            showBreadcrumb: true,
                        },
                    },{
                        path: 'progress',
                        name: 'projectProgress',
                        component: () => import('@/pages/projectControl/ProjectProgress.vue'),
                        meta: {
                            title: '项目进度',
                            showBreadcrumb: true,
                        },
                    }
                ]
            },
            {
                path: 'project',
                name: 'project',
                component: () => import('@/pages/dataService/projectTemplateManagement/index.vue'),
                meta: {
                    title: '模板管理',
                    showBreadcrumb: false,
                },
            },
            {
                path: 'typeList',
                name: 'typeList',
                component: () => import('@/pages/dataService/projectTemplateManagement/index.vue'),
                meta: {
                    title: '类型管理',
                    showBreadcrumb: false,
                },
            },
            {
                path: 'geologyDatabase',
                name: 'geologyDatabase',
                component: () => import('@/pages/dataService/geologyDatabase/index.vue'),
                meta: {
                    title: '地质数据库管理',
                    showBreadcrumb: false,
                },
            }
            
        ]
    },
    {
        path: '/login',
        name: 'login',
        component: () => import('@/pages/login/Login.vue'),
    }
];

