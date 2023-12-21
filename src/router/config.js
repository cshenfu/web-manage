export const routes = [
    {
        path: '/',
        name: 'layout',
        component: () => import('@/layout/Layout.vue'),
        redirect: '/user',
        children:[
            {
                path: '/user',
                name: 'userListAll',
                component: () => import('@/pages/userList/list/index.vue'),
                redirect: '/user/list',
                meta: {
                    title: '账号列表',
                    showBreadcrumb: true,
                },
                children: [ 
                    {
                        path: '/user/list',
                        name: 'userList',
                        component: () => import('@/pages/userList/list/UserList.vue'),
                        meta: {
                            title: '账号列表',
                            keepAlive: true,
                            showBreadcrumb: false,
                            headerKey: 'operationCenterData',
                            menuKey: 'user',
                            activeKey: 'userList',
                        },
                    },
                    {
                        path: '/user/addUser',
                        name: 'addUser',
                        component: () => import('@/pages/userList/list/AddUser.vue'),
                        meta: {
                            title: '新增用户',
                            showBreadcrumb: true,
                            headerKey: 'operationCenterData',
                            menuKey: 'user',
                            activeKey: 'userList',
                        },
                    },
                    {
                        path: '/user/addPackage',
                        name: 'addPackage',
                        component: () => import('@/pages/userList/list/AddPackage.vue'),
                        meta: {
                            title: '新增套餐',
                            showBreadcrumb: true,
                            headerKey: 'operationCenterData',
                            menuKey: 'user',
                            activeKey: 'userList',
                        },
                    },
                    {
                        path: '/user/userDetail',
                        name: 'userDetail',
                        component: () => import('@/pages/userList/detail/UserDetail.vue'),
                        meta: {
                            title: '用户详情',
                            showBreadcrumb: true,
                            headerKey: 'operationCenterData',
                            menuKey: 'user',
                            activeKey: 'userList',
                        },
                    }
                ]
            },
            {
                path:'/user/encryptList',
                name: 'encryptList',
                component: () => import('@/pages/encrypt/encryptList'),
                meta: {
                    title: '加密管理',
                    showBreadcrumb: true,
                    headerKey: 'operationCenterData',
                    menuKey: 'user',
                    activeKey: 'encryptList',
                },
            },
            {
                path: 'projectContro',
                name: 'projectControIndex',
                component: () => import('@/pages/projectControl/Index.vue'),
                redirect: '/projectContro/list',
                meta: {
                    title: '项目列表',
                    showBreadcrumb: true,
                },
                children: [
                    {
                        path: '/projectContro/list',
                        name: 'projectControList',
                        component: () => import('@/pages/projectControl/ProjectControlList.vue'),
                        meta: {
                            title: '项目列表',
                            showBreadcrumb: false,
                            headerKey: 'operationCenterData',
                            menuKey: 'project',
                            activeKey: 'projectList',
                        },
                    },
                    {
                        path: '/projectContro/detail',
                        name: 'projectControlDetail',
                        component: () => import('@/pages/projectControl/ProjectControlDetail.vue'),
                        meta: {
                            title: '项目详情',
                            showBreadcrumb: true,
                            headerKey: 'operationCenterData',
                            menuKey: 'project',
                            activeKey: 'projectList',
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
                path: '/project',
                name: 'project',
                component: () => import('@/pages/dataService/projectTemplateManagement/index.vue'),
                meta: {
                    title: '模板管理',
                    showBreadcrumb: false,
                    headerKey: 'dataServiceData',
                    menuKey: 'projectTemplateManage',
                    activeKey: 'projectTemplate',

                },
            },
            {
                path: '/typeList',
                name: 'typeList',
                component: () => import('@/pages/dataService/projectTemplateManagement/index.vue'),
                meta: {
                    title: '类型管理',
                    showBreadcrumb: false,
                    headerKey: 'dataServiceData',
                    menuKey: 'projectTemplateManage',
                    activeKey: 'typeManage',
                },
            },
            {
                path: '/currentPower',
                name: 'currentPower',
                component: () => import('@/pages/commonDataManage/currentPower/CurrentPower.vue'),
                meta: {
                    title: '电网现状数据库',
                    showBreadcrumb: true,
                    headerKey: 'dataServiceData',
                    menuKey: 'commonDataManage',
                    activeKey: 'gridCurrentData',
                },
            },
            {
                path: 'geologyDatabase',
                name: 'geologyDatabase',
                redirect: '/geologyDatabase/list',
                children: [
                    {
                        path: '/geologyDatabase/list',
                        name: 'geologyDatabaseList',
                        component: () => import('@/pages/dataService/geologyDatabase/index.vue'),
                        meta: {
                            title: '地质数据库管理',
                            showBreadcrumb: false,
                            headerKey: 'dataServiceData',
                            menuKey: 'geology',
                            activeKey: 'geologyDatabaseList',
                        },
                    },{
                        path: '/geologyDatabase/edit',
                        name: 'geologyDatabaseEdit',
                        component: () => import('@/pages/dataService/geologyDatabase/geologyEdit.vue'),
                        meta: {
                            title: '地质数据库管理新增',
                            showBreadcrumb: false,
                            headerKey: 'dataServiceData',
                            menuKey: 'geology',
                            activeKey: 'geologyDatabaseEdit',
                        },
                    },{
                        path: '/geologyDatabase/detail',
                        name: 'geologyDatabaseDetail',
                        component: () => import('@/pages/dataService/geologyDatabase/geologyDetail.vue'),
                        meta: {
                            title: '地质数据库管理详情',
                            showBreadcrumb: false,
                            headerKey: 'dataServiceData',
                            menuKey: 'geology',
                            activeKey: 'geologyDatabaseDetail',
                        },
                    },
                ]
            }
            
        ]
    },
    {
        path: '/login',
        name: 'login',
        component: () => import('@/pages/login/Login.vue'),
    }
];

