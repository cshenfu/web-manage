<template>
  <div class="user-list">
    用户列表
    <a-input v-model="test"></a-input>
    <a-button @click="addUser">新增按钮</a-button>
  </div>
</template>

<script setup>
import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
import {useRouter,useRoute} from 'vue-router'


const router = useRouter()
const route =useRoute()
console.log('数据',route);

const test = ref('')
const data = reactive({})
onBeforeMount(() => {
  //console.log('2.组件挂载页面之前执行----onBeforeMount')
})
onMounted(() => {
  //console.log('3.-组件挂载到页面之后执行-------onMounted')
})
watchEffect(()=>{
})
const addUser = () => {
    console.log('1.组件挂载页面之前执行----onBeforeMount');
    router.push({
        path: '/user/list/addUser',
        query: {
          id:1111
        }
    })
}
// 使用toRefs解构
// let { } = { ...toRefs(data) } 
defineExpose({
  ...toRefs(data)
})

</script>
<style scoped lang='less'>
</style>