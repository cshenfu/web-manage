<template>
  <div class="current-power">
    <div class="add-btn" @click="goPath"><iconpark-icon name="xinzeng" size="12" class="add-icon"></iconpark-icon> 新增数据</div>
    <div class="user-tabs">
        <ul class="user-tabs-ul">
            <li class="user-tabs-li" @click="chooseTabs(1)" :class="activeKey==1?'active':''">用户数据({{ arr.length  }})</li>
            <li class="user-tabs-li" @click="chooseTabs(2)" :class="activeKey==2?'active':''">公共数据({{ arr.length  }})</li>
        </ul>
    </div>
    <div class="current-power-content">
      <current-power-list-search-bar :activeKey="activeKey" @getModeType="getModeType" ref="currentPowerRef"/>
      <current-power-map  :activeKey="activeKey" v-if="modeType =='a'"></current-power-map>
      <all-power-list :activeKey="activeKey" v-if="modeType =='b'"></all-power-list>
      <!-- <component :is='showComponents[modeType]'></component> -->
    </div>
  </div>
</template>

<script setup>
import { ref, reactive,shallowReactive, onMounted, computed, watch, nextTick}  from 'vue';
import AllPowerList from './components/AllPowerList.vue';
import CurrentPowerListSearchBar from './components/CurrentPowerListSearchBar.vue';
import CurrentPowerMap from './components/CurrentPowerMap.vue';
import {useRouter} from 'vue-router';
const showComponents = shallowReactive({
  'a': CurrentPowerMap,
  'b': AllPowerList
})
const activeKey  = ref(1);
const arr = ref([1,2,3,4,5,6,7,8,9,10])
const chooseTabs = (index) => {
    activeKey.value = index
}
const modeType = ref('a')
const currentPowerRef = ref(null)
onMounted(()=> {
  modeType.value= currentPowerRef.value.searchKey.modeType
})
const getModeType = (val) => {
  modeType.value = val;
};
const router = useRouter()
const goPath = () => {
  router.push({path: '/currentPower/add'})
}

</script>
<style scoped lang='scss'>
@import '@/assets/css/tabs.scss';
@import './currentPower.scss';
.current-power-content {
  margin-top: 16px;
}
</style>