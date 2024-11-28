<template>
  <div>
    <router-view v-slot="{ Component }">
      <keep-alive :include="['ProjectControlList','LightProjectControlList']">
        <component :is="Component" />
      </keep-alive>
    </router-view>

  </div>
</template>

<script lang='ts'>
import { reactive,toRefs,onBeforeMount,onMounted} from 'vue'
interface DataProps {}
export default {}

</script>
<style scoped>
</style>