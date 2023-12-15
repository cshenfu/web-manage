<template>
    <div>
        账户列表页面
        <button @click="jumpGo()">新增账户</button>
        <a-input v-model:value="inputValue"></a-input>
        <img src="https://whln.obs.cn-north-4.myhuaweicloud.com:443/ZG-DT/result-bg.png?AccessKeyId=1YBAP3KC29Q9OAAX8WPU&Expires=1702434268&versionId=G001118C60ECBA5FFFFFF04613146B5A&x-obs-security-token=gQpjbi1ub3J0aC00hy-6iAad14jMX6KyzL7ghftMpHv8SFFZw-DmMg1YV7Zv9upLsBezAIIZtL_Cb-osGnySwJ38ud-t2V8kC1Xhs7fqWUQfn8nlatBUElUDpu5QoKiUCoo_EGyWM-2ubcL3cmnHOFzEZQkxF9eEgSGSZlL5WCxjNGrMr2RudUAd7jP70T_JUX7_nhu2tGcrAeWtLh9t5S55oPKoVbspKGvIz-UtFcRMG6kJvzgjMAm4zhmcyfjq24KJcEe7b0CU9Xj8Y2NW4Vs2gwxEuWoYt5GuVnQmZwgjlS3gQHzuCr3P6rNWRSP4jYPzsNyDaYeafUprtdp_b7olTG9jTYWM6gfM-DIIJwtR7dQhKI2EZerxc2ToNllQ84Y7CiSwWiymED9YatWrWaBEUXSw-zHDta-a4uEL9UPwyjcdXskEVbaC_uEvlms7lgRVQ0Q1mWCW1o5ezo5rXOc6qugLRvIWBRWQLXOx2WhlrfNV6qYpWB9KwvyQ5RuIhPCAd2AB6t9U1HmFTAYBkT2P2ablxJh2fyiO4oAUAFwZ2ZT8L8XAH64wyXcyWhtmb-aBTfl57H6emKOnd2Q5gBaToCUfPWxPjRxaLPM6U21S5dnukErw9gNGzwr7WTNQ-6x_gVw3g0Ncb5kmiTwgVNNzmcULc0LabmgLJ0M2z5RCPjCH-rhY1NgiIV-f-A7BkqwLQXfYl2Fv-szbWjbljIUuE_kK3EsY-BsftYqjqj0RThsV5Sh0iSXm4T9MzL3qTzfVJAqHYyd63sL0G9OvE2DuffAplwPUmpJrympdOgXfgLbnyLeWU5VXrcUFkbGL7DcK2y293wcpZZ3pJcxYExpQk6z_Tizw5q_YPts%3D&Signature=996rPGuD/tLfWLRpUxTXnr%2B4kAc%3D" alt="">
    </div>
</template>
<script setup>
import { ref } from 'vue';
import {useRouter} from 'vue-router';
const router = useRouter();
const jumpGo = () => {
    router.push({
        path: '/userList/userAdd'
    })
}
const inputValue = ref('');
router.beforeEach((to, from, next) => {
    console.log(to);
    console.log(from);
    next();
}) 
console.log(import.meta.env);
</script>