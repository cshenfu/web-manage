<template>
  <div>
    <a-spin tip="加载中，请稍等..." />
  </div>
</template>

<script setup>
import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';

const data = reactive({})
onBeforeMount(() => {
})
onMounted(() => {
    console.log('加载',);
    
})

</script>
<style scoped lang='scss'>
</style>