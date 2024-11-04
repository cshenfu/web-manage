<template>

     <div class="user-tabs">
        <div class="add-btn" @click="goPath"><iconpark-icon name="xinzeng" size="12" class="add-icon"></iconpark-icon> 新增数据</div>
    </div>
    <SearchBar :searchKey="searchKey" @handleSearch="handleSearch" @resetSearch="resetSearch">
        <a-flex :vertical="false" wrap="wrap" class="my-project-list-search">
            <select-search
                class="search-item-box"
                placeholder="制造商"
                v-model:selectValue="searchKey.status"
                :options="statusData"
                @updateSearch="handleSearch"
            ></select-search>
            <select-search
                class="search-item-box"
                placeholder="设备类型"
                v-model:selectValue="searchKey.type"
                :options="statusData"
                @updateSearch="handleSearch"
            ></select-search>
            <select-search
                class="search-item-box"
                placeholder="设备容量"
                v-model:selectValue="searchKey.capacity"
                :options="statusData"
                @updateSearch="handleSearch"
            ></select-search>
            <a-input
                v-model:value="searchKey.gridCode"
                placeholder="设备型号"
                class="site-input-right search-item-box"
                style="width: 240px; text-align: center"
                allowClear
            >
                <template #suffix>
                    <iconpark-icon name="sousuo" size="12"></iconpark-icon>
                </template>
            </a-input>
            <a-input
                v-model:value="searchKey.code"
                placeholder="设备编号"
                class="site-input-right search-item-box"
                style="width: 240px; text-align: center"
                allowClear
            >
                <template #suffix>
                    <iconpark-icon name="sousuo" size="12"></iconpark-icon>
                </template>
            </a-input>
        </a-flex>
    </SearchBar>
</template>
<script setup>
    import SearchBar from '@/components/searchBar/SearchBar';
    import SelectSearch from '@/components/selectSearch/SelectSearch.vue';
    import { computed, reactive, ref,onMounted,watch} from 'vue';
    import {useRouter} from 'vue-router';
    const emit = defineEmits(['handleSearch']);
    const router = useRouter()
    const searchKey = ref({
        type:null,
        capacity: null,
        gridCode:'',
        code:''
    });
    const statusData = ref([]);
    const goPath = () => {
        router.push({
            // path: '/currentPower/add',
        })
    }
    // 搜索
    const handleSearch = () => {
        emit('handleSearch', searchKey.value)
    };
    // 重置
    const resetSearch = async() => {
        for (const key in searchKey.value) {
            if (Object.hasOwnProperty.call(searchKey.value, key)) {
                searchKey.value[key] = null;
            }
        }
        emit('handleSearch', searchKey.value);
    };
    onMounted(async() => {
        handleSearch()
    });
</script>
<style lang="scss" scoped>
.user-tabs {
    margin-bottom: 12px
}
    .search-item-box {
        margin-right: 12px;
        margin-bottom: 16px;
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
