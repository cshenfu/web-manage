<template>
    <div class="login-component">
        <div class="logo-box">
            <img src="@/assets/img/login/login-logo.png" alt="" />
            <span> 智能运营平台 </span>
        </div>
        <div class="login-content">
            <div class="title">
                <iconpark-icon name="xitongzhuangshi"></iconpark-icon>
                <span>新能源智慧运营中心</span>
                <iconpark-icon name="xitongzhuangshi"></iconpark-icon>
            </div>
            <h2></h2>
            <a-form ref="loginFormRef" :model="loginForm" :rules="rules">
                <a-form-item label="" name="username">
                    <!-- <a-input
                        v-model:value="loginForm.username"
                        maxlength="11"
                        placeholder="请输入手机号"
                        size="large"
                    /> -->
                    <a-input
                        v-model:value="loginForm.username"
                        :maxlength="20"
                        placeholder="请输入用户名"
                        size="large"
                    />
                </a-form-item>
                <a-form-item label="" name="password">
                    <a-input-password
                        v-model:value="loginForm.password"
                        placeholder="请输入密码"
                        size="large"
                    />
                </a-form-item>
                <a-form-item>
                    <a-button
                        class="submit-btn"
                        html-type="submit"
                        size="large"
                        style="width: 100%"
                        type="primary"
                        @click="customLogin()"
                        >登录
                    </a-button>
                </a-form-item>
            </a-form>
        </div>
    </div>
</template>

<script setup>
    import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
    import { login } from '@/api/modules/login';
    import { getCertificate } from '@/api/modules/public.js';

    import { useRoute, useRouter } from 'vue-router';
    import { verifyPhone, verifyPwd } from '@/utils/verify';
    import { obsClientInfo } from '@/assets/js/static.js';
    const loginFormRef = ref(null);
    /**
     * 登录信息
     */
    const loginForm = reactive({
        username: '',
        password: '',
    });
    /**
     * 验证规则
     */
    const rules = reactive({
        username: [
            // { required: true, message: '手机号不能为空', trigger: 'change' },
            { required: true, message: '用户名不能为空', trigger: 'change' },
            // { pattern: verifyPhone(), message: '手机号格式错误', trigger: 'change' },
        ],
        password: [{ required: true, message: '密码不能为空', trigger: 'change' }],
    });
    /**
     * 路由对象
     */
    const route = useRoute();
    /**
     * 路由实例
     */
    const router = useRouter();
    //console.log('1-开始创建组件-setup')
    /**
     * 数据部分
     */
    const data = reactive({});
    onBeforeMount(() => {
        //console.log('2.组件挂载页面之前执行----onBeforeMount')
    });
    onMounted(() => {
        //console.log('3.-组件挂载到页面之后执行-------onMounted')
    });
    watchEffect(() => {});
    const customLogin = () => {
        loginFormRef.value.validateFields().then(async() => {
            try {
                const data = await login({
                    isUserSide: false,
                    username: loginForm.username,
                    password: loginForm.password,
                })
                if (data && data.code == 200) {
                    sessionStorage.setItem('accessToken', data.data.accessToken)
                    sessionStorage.setItem('refreshToken', data.data.refreshToken)
                    sessionStorage.setItem('userId', data.data.userId)
                    sessionStorage.setItem('username', loginForm.username)
                    getCertificate().then(res => {
                        if (res && res.code == 200) {
                            const infos = {
                                    ak: res.data.access,
                                    sk: res.data.secret,
                                    securityToken: res.data.securityToken,
                                    endPoint: obsClientInfo.endPoint,
                                    expiresAt: res.data.expiresAt
                                };
                                // const infos = {
                                //     ak: obsClientInfo.ak,
                                //     sk: obsClientInfo.sk,
                                //     securityToken: res.data.securityToken,
                                //     endPoint: obsClientInfo.endPoint,
                                //     expiresAt: res.data.expiresAt
                                // };
                            sessionStorage.setItem('obsInfo', JSON.stringify(infos));
                        }
                    })
                    router.push({
                        path: '/',
                    });
                }
            } catch (error) {
                
            }
            
        });
    };
</script>
<style scoped lang="scss">
    @import './Login.scss';
</style>
