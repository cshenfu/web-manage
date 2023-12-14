<template>
  <div class="add-user">
    新增用户
    <a-button @click="goBack">返回</a-button>
    <a-button @click="goBackAdd">AddPackage</a-button>
  </div>
</template>

<script setup>
import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';

import { useRoute,useRouter} from 'vue-router';
const route = useRoute();
const router = useRouter();
console.log('--新增用户--', route);
const goBack = ()=> {
  router.go(-1);
}
const goBackAdd = ()=> {
  router.push({
    path:'/user/list/addPackage',
    query: {
      id:11111
    }
  });
}
</script>
<style scoped lang='less'>
</style>