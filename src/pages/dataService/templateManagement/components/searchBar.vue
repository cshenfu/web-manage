<template>
    <SearchBar :searchKey="searchKey" @handleSearch="handleSearch" @resetSearch="resetSearch">
        <a-flex :vertical="false" wrap="wrap" class="my-project-list-search">
            <!-- <a-select
                v-model:value="searchKey.value1"
                style="width: 140px; margin-right: 10px"
                placeholder="模板分类"
            >
                <a-select-option value="jack">Jack</a-select-option>
                <a-select-option value="lucy">Lucy</a-select-option>
                <a-select-option value="disabled" disabled>Disabled</a-select-option>
                <a-select-option value="Yiminghe">yiminghe</a-select-option>
            </a-select> -->
            <a-input
                v-model:value="searchKey.value2"
                placeholder="模板名称、模板ID"
                class="site-input-right"
                style="width: 220px; text-align: center"
            >
                <template #suffix>
                    <iconpark-icon name="sousuo" size="12"></iconpark-icon>
                </template>
            </a-input>
        </a-flex>
    </SearchBar>
</template>
<script setup>
    import SearchBar from '../../../../components/searchBar/SearchBar';
    import { reactive } from 'vue';
    const emit = defineEmits(['handleSearch', 'resetSearch']);
    const searchKey = reactive({
        value1: '',
        value2: '',
        value3: 'US',
        value4: 'US',
        value5: '',
    });
    const dateFormat = 'YYYY-MM-DD HH:mm:ss';
    // 搜索
    const handleSearch = () => {
        console.log(searchKey, 'searchKey');
        emit('handleSearch', searchKey);
    };
    // 重置
    const resetSearch = () => {
        for (const key in searchKey) {
            if (Object.hasOwnProperty.call(searchKey, key)) {
                searchKey[key] = null;
            }
        }
        emit('resetSearch', searchKey);
    };
    defineExpose({
        searchKey,
    });
</script>
<style lang="scss" scoped>
    .search-item {
        display: flex;
        justify-content: space-around;
        align-items: center;
        margin-right: 12px;
        &:last-child {
            margin-right: 0;
        }
        .search-label-self {
            flex: 0 0 auto;
            margin-right: 12px;
            font-size: 12px;
            color: #363b4d;
        }
    }
</style>
