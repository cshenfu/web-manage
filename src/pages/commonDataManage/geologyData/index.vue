<template>
    <div class="geology-database-component">
        <div class="user-tabs">
            <ul class="user-tabs-ul">
                <li
                    class="user-tabs-li"
                    @click="chooseTabs(1)"
                    :class="activeKey == 1 ? 'active' : ''"
                    >用户数据</li
                >
                <li
                    class="user-tabs-li"
                    @click="chooseTabs(2)"
                    :class="activeKey == 2 ? 'active' : ''"
                    >公共数据</li
                >
            </ul>
        </div>
        <searchCommon style="margin-bottom: 20px;" ref="searchCommonRef" @viewType="getViewType"></searchCommon>
        <geologyMap v-show="viewTypes == 1"></geologyMap>
        <tableList v-show="viewTypes == 2"></tableList>
    </div>
</template>
<style scoped lang="scss">
    @import './css/index.scss';
    @import '../../../assets/css/tabs.scss';
</style>
<script setup>
    import { ref, onMounted, watch } from 'vue';
    import searchCommon from './components/searchCommon.vue';
    import tableList from './components/tableList.vue';
    import geologyMap from './geologyMap.vue';
    let activeKey = ref(1);
    let viewTypes = ref(1);
    const searchCommonRef = ref();
    const chooseTabs = (value) => {
        activeKey.value = value;
    };
    const getViewType = (value) => {
        viewTypes.value = value;
    }
    onMounted(() => {
        // console.log();
        viewTypes.value = searchCommonRef.value.viewType;
    })
</script>
