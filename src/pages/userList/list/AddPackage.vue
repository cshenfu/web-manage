<!--  -->
<template>
 <div class="add-package">
    新增掏槽
    <a-button @click="goBack">返回</a-button>
 </div>
</template>
<script setup>
import { ref } from 'vue'
import {useRouter, useRoute} from 'vue-router'
const router = useRouter()
const route = useRoute()
console.log('新增套餐',route.query);

const goBack = ()=> {
  router.go(-1);
}
</script>
<style lang='scss' scoped>

</style>
