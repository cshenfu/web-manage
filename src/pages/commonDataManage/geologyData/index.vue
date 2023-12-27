<template>
    <div class="geology-database-component">
        <div class="fixed-group">
            <a-button type="primary" @click="add">
                <iconpark-icon name="xinzeng"></iconpark-icon>
                新增地质数据
            </a-button>
        </div>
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
        <!-- <tableList v-show="viewTypes == 2"></tableList> -->
        <geologyList v-show="viewTypes == 2"></geologyList>
    </div>
</template>
<style scoped lang="scss">
    @import './css/index.scss';
    @import '../../../assets/css/tabs.scss';
    @import '../../../assets/css/fixedGroup.scss';
</style>
<script setup>
    import { ref, onMounted, watch } from 'vue';
    import searchCommon from './components/searchCommon.vue';
    import geologyList from './geologyList.vue';
    import geologyMap from './geologyMap.vue';
    import { useRouter} from 'vue-router';
    const router = useRouter();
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
    // 新增地质数据
    const add = () => {
        router.push({
            path: '/geology/edit'
        })
    }
</script>
