<template>
    <SearchBar :searchKey="searchKey" @handleSearch="handleSearch" @resetSearch="resetSearch">
        <a-flex gap="12px" :vertical="false" wrap="wrap" class="my-project-list-search">
            <select-search
                class="search-item-box"
                placeholder="客户名称"
                v-model:selectValue="searchKey.value1"
                :options="provideData"
            ></select-search>
            <select-search
                class="search-item-box"
                placeholder="服务状态"
                v-model:selectValue="searchKey.value2"
                :options="provideData"
            ></select-search>
            <select-search
                class="search-item-box"
                placeholder="公司类别"
                v-model:selectValue="searchKey.value3"
                :options="provideData"
            ></select-search>
            <select-search
                class="search-item-box"
                placeholder="套餐类型"
                v-model:selectValue="searchKey.value4"
                :options="provideData"
            ></select-search>
            <div class="search-item search-item-box">
                <span class="search-label-self">创建时间</span>
                <a-date-picker
                    :locale="locale"
                    inputReadOnly
                    class="custom-time-picker"
                    v-model:value="searchKey.value5"
                    :format="dateFormat"
                    :valueFormat="dateFormat"
                    show-time
                >
                    <template #suffixIcon>
                        <iconpark-icon name="riqi"></iconpark-icon>
                    </template>
                </a-date-picker>
            </div>
            <a-input
                allowClear
                class="site-input-right search-item-box"
                v-model:value="searchKey.value6"
                placeholder="客户名称、客户编码、客户经理"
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
    import locale from 'ant-design-vue/es/date-picker/locale/zh_CN';
    import SearchBar from '../../../../components/searchBar/SearchBar';
    import SelectSearch from '../../../../components/selectSearch/SelectSearch.vue';
    import { reactive } from 'vue';
    const emit = defineEmits(['handleSearch', 'resetSearch']);
    const provideData = [
        {
            label: '客户名称',
            value: 'CHN',
        },
        {
            label: '客户名称2',
            value: 'CHN2',
        },
        {
            label: '客户名称3',
            value: 'CHN3',
        },
    ];
    const searchKey = reactive({
        value1: 'CHN',
        value2: null,
        value3: null,
        value4: null,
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
