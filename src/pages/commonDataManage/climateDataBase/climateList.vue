<template>
    <div class="climate-list-content">
        <div class="fixed-group">
            <a-button type="primary" ghost>
                <iconpark-icon name="daoru"></iconpark-icon>
                导入数据
            </a-button>
            <a-button type="primary" style="margin-left: 16px">
                <iconpark-icon name="xinzeng"></iconpark-icon>
                新增数据
            </a-button>
        </div>
        <div class="user-tabs">
            <ul class="user-tabs-ul">
                <li
                    class="user-tabs-li"
                    @click="chooseTabs(1)"
                    :class="activeKey == 1 ? 'active' : ''"
                    >雷暴</li
                >
                <li
                    class="user-tabs-li"
                    @click="chooseTabs(2)"
                    :class="activeKey == 2 ? 'active' : ''"
                    >覆冰</li
                >
                <li
                    class="user-tabs-li"
                    @click="chooseTabs(3)"
                    :class="activeKey == 3 ? 'active' : ''"
                    >酸雨</li
                >
                <li
                    class="user-tabs-li"
                    @click="chooseTabs(4)"
                    :class="activeKey == 4 ? 'active' : ''"
                    >温度</li
                >
            </ul>
        </div>
        <div class="user-content">
            <List :activeKey="activeKey"></List>
        </div>
    </div>
</template>

<script setup>
    import List from './components/allList.vue';
    import { ref, reactive, onMounted, computed, watch, nextTick } from 'vue';
    import { useRouter } from 'vue-router';
    const activeKey = ref(1);
    const arr = ref([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    const chooseTabs = (index) => {
        activeKey.value = index;
    };
    const router = useRouter();
</script>
<style scoped lang="scss">
    @import '@/assets/css/fixedGroup.scss';
    @import '@/assets/css/tabs.scss';
    .climate-list-content {
        padding: 24px;
        background: #ffffff;
    }
</style>
