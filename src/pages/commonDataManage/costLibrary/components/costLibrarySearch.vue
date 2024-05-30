<template>
    <SearchBar
        class="search-group-component"
        @handleSearch="handleSearchEvent"
        @resetSearch="resetSearchEvent"
    >
        <a-flex :vertical="false" wrap="wrap" class="my-project-list-search">
            <select-search
                class="search-item-box"
                placeholder="类型"
                v-model:selectValue="searchInfo.status"
                :options="[]"
            ></select-search>
            <a-input
                class="search-item-box"
                style="width: 240px"
                v-model="searchInfo.geologyCode"
                placeholder="名称"
                allowClear
            >
            </a-input>
        </a-flex>
    </SearchBar>
</template>
<script setup>
    import { reactive, ref, onMounted } from 'vue';
    import SearchBar from '@/components/searchBar/SearchBar.vue';
    import SelectSearch from '@/components/selectSearch/SelectSearch.vue';
    const emits = defineEmits(['viewType']);
    const props = defineProps({
        activeKey: {
            type: Number,
            default: 0,
        },
    });
    const areaCodeData = ref([]);
    const areaCodeOptions = ref([]);
    onMounted(() => {});
    const isSelectOpen = ref({
        first: false,
    });
    const viewType = ref(2);
    const searchInfo = ref({
        rangeType: '1',
        geo: [],
    });
    // 搜索
    const handleSearchEvent = (infos) => {
        console.log(searchInfo.value);
        emits('handleSearchCommon', searchInfo.value);
    };
    // 重置
    const resetSearchEvent = (infos) => {
        console.log(infos);
        searchInfo.value = {
            rangeType: '1',
            geo: [],
        };
        emits('resetSearchCommon');
    };
    defineExpose({
        viewType,
    });
</script>
<style scoped lang="scss">
    .search-item-box {
        margin-bottom: 16px;
        margin-right: 12px;
    }
    .align-center {
        iconpark-icon {
            margin-right: 5px;
        }
    }
    .search-group-component {
        :deep(.ant-select) {
            width: 140px;
            // margin-right: 12px;
        }
    }
</style>
