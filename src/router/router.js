import { createRouter, createWebHistory } from 'vue-router';
import { routes } from '@/router/config';

const routers = createRouter({
    history: createWebHistory('/'),
    routes,
});

// 免登录白名单
const WHITE_LIST = [
    '/operate/login',
    // '/autoMapResult',   // 如需免登录预览，解开注释
    // '/pdfPreview',
];

// token 与登录页写入的 key 保持一致
const getToken = () => sessionStorage.getItem('accessToken') || '';

routers.beforeEach((to, from, next) => {
    const token = getToken();

    // 1. 已登录还去登录页 → 回首页
    if (token && to.path === '/operate/login') {
        return next('/user');
    }

    // 2. 白名单直接放行
    if (WHITE_LIST.includes(to.path)) {
        return next();
    }

    // 3. 未登录 → 去登录页，带上原目标
    if (!token) {
        return next({
            path: '/operate/login',
            query: { redirect: to.fullPath },
        });
    }

    // 4. 你原有的 activeKey 逻辑（已登录时执行）
    if (to.path === '/user/addPackage') {
        if (from.meta.activeKey) {
            to.meta.activeKey = from.meta.activeKey;
        } else {
            to.meta.activeKey = sessionStorage.getItem('leftMenuActiveKey');
        }
    }

    next();
});

export default routers;