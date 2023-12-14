<template>
  <div class="breadcrumb-list">
    <a-breadcrumb>
        <template v-for="(item, index) in breadList">
            <a-breadcrumb-item 
                v-if="item.name"
                :key="index"
                :to="item.path"
            >{{ item.meta.title }}</a-breadcrumb-item>
        </template>
    
  </a-breadcrumb>
  </div>
</template>

<script setup>
import { ref, reactive, toRefs, onBeforeMount, onMounted, watch, computed } from 'vue';

import { useRouter,useRoute } from 'vue-router';

let router = useRouter();
let route = useRoute();
const breadList  = ref([]);
let getMatched=()=>{
    let result =  route.matched.filter(item => (item.meta && item.meta.title)&& item.meta.showBreadcrumb);    
    breadList.value = result;
}
onMounted(()=>{
  getMatched();
})

watch(() => route.path, (newValue, oldValue) => { //监听路由路径是否发生变化，之后更改面包屑
    let result =  route.matched.filter(item => (item.meta && item.meta.title)&& item.meta.showBreadcrumb);
    breadList.value = [...new Set(result)];
  console.log(route.matched,'====',[...new Set(result)]);
  
})

</script>
<style scoped lang='less'>
</style>