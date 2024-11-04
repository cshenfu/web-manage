<template>
    <div class="project-control-list">
        <div class="user-tabs">
            <ul class="user-tabs-ul">
                <li
                    class="user-tabs-li"
                    @click="chooseTabs(null)"
                    :class="activeKey == null ? 'active' : ''"
                    >全部</li
                >
                <li
                    class="user-tabs-li"
                    @click="chooseTabs(8)"
                    :class="activeKey == 8 ? 'active' : ''"
                    >文件待解析</li
                >
                <li
                    class="user-tabs-li"
                    @click="chooseTabs(3)"
                    :class="activeKey == 3 ? 'active' : ''"
                    >排队中</li
                >
                <li
                    class="user-tabs-li"
                    @click="chooseTabs(4)"
                    :class="activeKey == 4 ? 'active' : ''"
                    >计算中</li
                >
                <li
                    class="user-tabs-li"
                    @click="chooseTabs(5)"
                    :class="activeKey == 5 ? 'active' : ''"
                    >异常暂停</li
                >
                <li
                    class="user-tabs-li"
                    @click="chooseTabs(6)"
                    :class="activeKey == 6 ? 'active' : ''"
                    >已终止</li
                >
                <li
                    class="user-tabs-li"
                    @click="chooseTabs(7)"
                    :class="activeKey == 7 ? 'active' : ''"
                    >完成待审核</li
                >
                <li
                    class="user-tabs-li"
                    @click="chooseTabs(9)"
                    :class="activeKey == 9 ? 'active' : ''"
                    >计算完成</li
                >
            </ul>
        </div>
        <AllProjectList :activeKey="activeKey"></AllProjectList>
    </div>
</template>

<script setup>
    import { ref, reactive, onMounted, computed, watch, nextTick } from 'vue';
    import AllProjectList from '../components/AllProjectList.vue';
    const activeKey = ref(null);
    const arr = ref([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    const chooseTabs = (index) => {
        activeKey.value = index;
    };
</script>
<style scoped lang="scss">
    @import '../projectControl.scss';
    @import '@/assets/css/tabs.scss';
</style>
