<!--  -->
<template>
    <div>
        <router-view :key="router.currentRoute.value.fullPath"></router-view>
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
    import { useRouter } from 'vue-router';
    const isCached = ['UserList'];

    const router = useRouter();
</script>

<style lang="scss" scoped></style>
