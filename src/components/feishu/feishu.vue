<template>
    <div id="feishu"></div>
</template>
<script setup>
    import WebOfficeSDK from '../../assets/js/web-office-sdk-v1.1.19.es';
    import { onMounted } from 'vue';
    onMounted(() => {
        const jssdk = WebOfficeSDK.config({
            mount: document.querySelector('#feishu'),
            mode: 'nomal'
        });
    });
</script>
<style scoped lang="scss">
    #feishu {
        width: 800px;
        height: 300px;
        overflow: auto;
    }
</style>
