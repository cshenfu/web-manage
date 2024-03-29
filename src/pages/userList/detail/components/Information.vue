<template>
    <div class="detail-header">
        <div class="header-info">
            <div class="logo">
                <img src="../../../../assets/img/user/company-icon.png" alt="">
            </div>
            <div class="info">
                <h3>
                    <span>{{props.dataInfo.companyName ? props.dataInfo.companyName : '--'}}</span>
                    <p>
                        <iconpark-icon size="20" name="kehujingli"></iconpark-icon>
                        <span>客户经理：<i>张三/18399293949</i></span>
                    </p>
                </h3>
                <h5>
                    <a-tag color="#1CAF6B">电力公司</a-tag>
                    <a-tag color="#6E8EFC">总公司</a-tag>
                    <a-tag color="#60A1FF">公有云</a-tag>
                </h5>
                <p>
                    <span
                        >管理员：
                        <i>张三/18900000000</i>
                    </span>
                    <span
                        >公司联系人：
                        <i>张三/18900000000</i>
                        <i>张三/18900000000</i>
                    </span>
                </p>
                <p v-if="props.showMore">
                    <span
                        >平台地址：
                        <i class="special">https://www.ssss.com</i>
                    </span>
                    <span
                        >客户地址：
                        <i>北京西城区休息休息xxxx</i>
                    </span>
                </p>
                <p v-if="props.showMore">
                    <span
                        >各种简介时间都付了多少但是离开家分店三六九等斯洛伐克觉得斯洛伐克江东父老看电视剧法律的刷卡缴费多少了开发老师的空间发多少来看风景空间发生了地方科技的水立方空间大师傅来看电视剧范德萨李开复上来看到就付了多少积分的数量开发阶段离开时间都付了多少会计法第三方</span
                    >
                </p>
                <div v-if="props.showMore" class="handle-icon" @click="goJumpEdit">
                    <iconpark-icon class="edit-icon" name="baibianji"></iconpark-icon>
                </div>
            </div>
        </div>
    </div>
</template>
<style scoped lang="scss">
    @import './Information.scss';
</style>
<script setup>
    import { watch } from 'vue';
    import { useRouter } from 'vue-router';
    const props = defineProps({
        showMore: {
            type: Boolean,
            default: true
        },
        dataInfo: {
            type: Object,
            default: () => {}
        }
    })
    watch(()=> props.dataInfo, (val) => {
        console.log(val);
    }, {
        immediate: true,
        deep: true
    })
    const router = useRouter();
    // 跳转到编辑账户页面
    const goJumpEdit = () => {
        // router.push({
        //     path: 'addUser',
        //     query: {
        //         userId: 'xxxx',
        //     },
        // });
        console.log('用户信息编辑页面');
    };
</script>
