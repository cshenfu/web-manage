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
        <searchCommon ref="searchCommonRef" @viewType="getViewType"></searchCommon>
        <tableList v-show="viewType == 2"></tableList>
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
    let activeKey = ref(1);
    let viewType = ref(1);
    const searchCommonRef = ref();
    const chooseTabs = (value) => {
        activeKey.value = value;
    };
    const getViewType = (value) => {
        viewType.value = value;
    }
    onMounted(() => {
        // console.log();
        viewType.value = searchCommonRef.value.viewType;
    })
</script>
