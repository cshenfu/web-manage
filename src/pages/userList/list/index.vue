<!--  -->
<template>
 <div>
   <router-view ></router-view>
   <!-- <router-view v-slot="{ Component }">
      <transition name="fade-transform" mode="out-in">
         <keep-alive :include="isCached">
            <component :is="Component" />
         </keep-alive>
      </transition>
   </router-view> -->
 </div>
</template>

<script setup>
const isCached = ["UserList"]

</script>

<style lang='scss' scoped>

</style>
