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
        ]
    },
    {
        path: '/login',
        name: 'login',
        component: () => import('@/pages/login/Login.vue'),
    }
];
