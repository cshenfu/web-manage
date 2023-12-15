<template>
  <div class="user-list-content">
    <div class="user-tabs">
        <ul class="user-tabs-ul">
            <li class="user-tabs-li" @click="chooseTabs(1)" :class="activeKey==1?'active':''">全部({{ arr.length  }})</li>
            <li class="user-tabs-li" @click="chooseTabs(2)" :class="activeKey==2?'active':''">正常({{ arr.length  }})</li>
            <li class="user-tabs-li" @click="chooseTabs(3)" :class="activeKey==3?'active':''">已冻结({{ arr.length  }})</li>
        </ul>
    </div>
    <div class="user-content">
        <all-user-list :activeKey="activeKey"></all-user-list>
        <!-- <draft-user-list  v-if="activeKey ==2"></draft-user-list>   -->
    </div>
  </div>
</template>

<script setup>
import AllUserList from './components/AllUserList.vue';
import { ref, reactive, onMounted, computed, watch, nextTick}  from 'vue';
const activeKey  = ref(1);
const arr = ref([1,2,3,4,5,6,7,8,9,10])
const chooseTabs = (index) => {
    activeKey.value = index
}
</script>
<style scoped lang='scss'>
@import '../user.scss'
</style>
