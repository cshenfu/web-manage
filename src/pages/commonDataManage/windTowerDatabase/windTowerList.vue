<template>
  <div class="wind-tower-list">
    <div class="add-btn" @click="goPath"><iconpark-icon name="xinzeng" size="12" class="add-icon"></iconpark-icon> 新增数据</div>
    <div class="user-tabs">
        <ul class="user-tabs-ul">
            <li class="user-tabs-li" @click="chooseTabs(1)" :class="activeKey==1?'active':''">用户数据({{ arr.length  }})</li>
            <li class="user-tabs-li" @click="chooseTabs(2)" :class="activeKey==2?'active':''">公共数据({{ arr.length  }})</li>
        </ul>
    </div>
    <AllWindTowerList  :activeKey="activeKey" ref="allWindTowerRef"></AllWindTowerList>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed, watch, nextTick}  from 'vue';
import AllWindTowerList from './components/AllWindTowerList.vue';
import {useRouter} from 'vue-router';
const activeKey  = ref(1);
const allWindTowerRef = ref(null);
const arr = ref([1,2,3,4,5,6,7,8,9,10])
const chooseTabs = (index) => {
    activeKey.value = index
}
const router = useRouter()
const goPath = () => {
  allWindTowerRef.value.addData()
}


</script>
<style scoped lang='scss'>
@import '@/assets/css/tabs.scss';
@import './windTower.scss';
</style>