<template>
  <div class="encrypt-list-content">
    <div class="encrypt-tabs">
        <ul class="encrypt-tabs-ul">
            <li class="encrypt-tabs-li" @click="chooseTabs(1)" :class="activeKey==1?'active':''">全部({{ arr.length  }})</li>
            <li class="encrypt-tabs-li" @click="chooseTabs(2)" :class="activeKey==2?'active':''">未绑定({{ arr.length  }})</li>
            <li class="encrypt-tabs-li" @click="chooseTabs(3)" :class="activeKey==3?'active':''">已绑定({{ arr.length  }})</li>
            <li class="encrypt-tabs-li" @click="chooseTabs(4)" :class="activeKey==4?'active':''">已停用({{ arr.length  }})</li>
        </ul>
    </div>
    <div class="encrypt-content">
        <AllencryptList :activeKey="activeKey"></AllencryptList>
    </div>
  </div>
</template>

<script setup>
import AllencryptList from './components/AllencryptList.vue';
import { ref, reactive, onMounted, computed, watch, nextTick}  from 'vue';
const activeKey  = ref(1);
const arr = ref([1,2,3,4,5,6,7,8,9,10])
const chooseTabs = (index) => {
    activeKey.value = index
}
</script>
<style scoped lang='scss'>
@import './encryptList.scss'
</style>
