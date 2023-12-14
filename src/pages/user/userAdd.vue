<template>
    新增账户
    <button @click="Jump">回退</button>
</template>
<script setup>
import { useRouter, useRoute } from 'vue-router';
import { onMounted } from 'vue';

const router = useRouter();
const route = useRoute();
onMounted(() => {
    console.log(router);
    console.log(route);
})
const Jump = () => {
   router.push({
    path: '/userList'
   })
}
</script>