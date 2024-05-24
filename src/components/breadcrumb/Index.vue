<template>
  <div class="breadcrumb-list">
    <a-breadcrumb>
        <template v-for="(item, index) in breadList">
            <a-breadcrumb-item
              class="bread-item"
              v-if="item.name"
              :key="index"
              @click="handleBreadcrumbClick(item)"

            >{{ item.meta.title }}</a-breadcrumb-item>
        </template>
    
  </a-breadcrumb>
  </div>
</template>

<script setup>
import { ref, reactive, toRefs, onBeforeMount, onMounted, watch, computed, onActivated } from 'vue';

import { useRouter,useRoute } from 'vue-router';

const router = useRouter();
let route = useRoute();
const breadList  = ref([]);
const queryData = ref({})
const handleBreadcrumbClick = (item) => {
  if(route.path==item.path)return
    router.push({
      path: item.path,
      query:{...queryData.value}
    });
}
let getMatched=()=>{
    let result =  route.matched.filter(item => (item.meta && item.meta.title)&& item.meta.showBreadcrumb);
    breadList.value = result;
}
onMounted(()=>{
  queryData.value = route.query;
  getMatched();
})

onActivated(()=>{
  queryData.value = route.query;
  getMatched();
})
watch(() => route, (newValue, oldValue) => { //监听路由路径是否发生变化，之后更改面包屑
    let result =  route.matched.filter(item => (item.meta && item.meta.title)&& item.meta.showBreadcrumb);
    breadList.value = [...new Set(result)];
    queryData.value = route.query;
},{deep:true,immediate:true})

</script>
<style scoped lang='scss'>
.breadcrumb-list {
  width: 300px;
}
.bread-item {
  cursor: pointer;
}
</style>