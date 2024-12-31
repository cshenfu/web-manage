<template>
    <SearchBar :searchKey="searchKey" @handleSearch="handleSearch" @resetSearch="resetSearch">
        <a-flex gap="12px" :vertical="false" wrap="wrap" class="my-project-list-search">
            <a-input
                class="site-input-right search-item-box"
                v-model:value.trim="searchKey.name"
                placeholder="代理公司名称"
                style="width: 220px;"
            >
                <!-- <template #suffix>
                    <iconpark-icon name="sousuo" size="12"></iconpark-icon>
                </template> -->
            </a-input>
            <a-input
                class="site-input-right search-item-box"
                v-model:value.trim="searchKey.account"
                placeholder="代理账号名称"
                style="width: 220px;"
            >
                <!-- <template #suffix>
                    <iconpark-icon name="sousuo" size="12"></iconpark-icon>
                </template> -->
            </a-input>
         </a-flex>
    </SearchBar>
</template>
<script setup>
    import SearchBar from '@/components/searchBar/SearchBar';
    import { reactive,ref,onMounted } from 'vue';
    const emit = defineEmits(['handleSearch', 'resetSearch']);
    const searchKey = ref({
        account: '',
        name:''
      
    });
    // 搜索
    const handleSearch = () => {
        emit('handleSearch', searchKey.value);
    };
    // 重置
    const resetSearch = () => {
        for (const key in searchKey.value) {
            if (Object.hasOwnProperty.call(searchKey.value, key)) {
                searchKey.value[key] = null;
            }
        }
        emit('resetSearch', searchKey.value);
    };
    defineExpose({
        searchKey,
    });
    onMounted(async() => {
    });
</script>
<style lang="scss" scoped>
.my-project-list-search{
    // margin-top: 12px;
}
    .search-item-box {
        margin-bottom: 16px;
        margin-right: 12px;
    }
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
