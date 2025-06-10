<template>
    <div class="user-list-content">
      <div class="add-btn" @click="goPath"><iconpark-icon name="xinzeng" size="12" class="add-icon"></iconpark-icon> 新增用户</div>
      <div class="user-tabs">
          <ul class="user-tabs-ul">
              <li class="user-tabs-li":key="item.value" v-for="(item,index) in PACKAGE_TAB_LISTS" @click="chooseTabs(item.value)" :class="activeKey== item.value?'active':''">{{ item.label }}</li>
          </ul>
      </div>
      <div class="user-content">
          <all-package-list :activeKey="activeKey" :componentType="'meteorolog'"></all-package-list>
      </div>
    </div>
  </template>
  
  <script setup>
  import AllPackageList from './components/AllPackageList.vue';
  import { ref, reactive, onMounted, computed, watch, nextTick}  from 'vue';
  import {useRouter} from 'vue-router';
  import {PACKAGE_TAB_LISTS} from '../user'
  const activeKey  = ref(0);
  const chooseTabs = (index) => {
      activeKey.value = index
  }
  const router = useRouter()
  const goPath = () => {
    router.push({path: '/user/add'})
  }
  </script>
  <style scoped lang='scss'>
  @import '../user.scss';
  @import '@/assets/css/tabs.scss'
  </style>
  