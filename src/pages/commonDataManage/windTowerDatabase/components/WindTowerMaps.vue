<template>
    <div class="wind-tower-map-components">
        <txMap class="txMap" :height="800"></txMap>
    </div>
</template>
<script setup>
import txMap from '../../../../components/txMap/txMap.vue';
import { ref, onMounted, onActivated, onBeforeUnmount, onDeactivated } from 'vue';
import mitt from '@/utils/eventBus';
const props = defineProps({
    activeKey: {
        type: Number,
        default: 1,
    },
})
const searchKey = ref({});

onMounted(()=> {

    initMitt()
})
onActivated(()=> {
    initMitt()
})
onBeforeUnmount(() => {
    deletMitt()
}),
onDeactivated(()=> {
    deletMitt()
})
const initMitt =()=> {
    mitt.on('handleSearch',(val)=>{
        searchKey.value = val
        getTableData(val);
    });
    mitt.on('resetSearch', (val) => {
        searchKey.value = val
        getTableData(val);
    });
}
const deletMitt =()=> {
    mitt.off('handleSearch');
    mitt.off('resetSearch');
}
// 获取地图数据
const getTableData = (val) => {
    console.log('地图数据请求', val);
};
</script>
<style lang="scss" scoped>
.wind-tower-map-components{
    margin-top: 16px;
}
</style>