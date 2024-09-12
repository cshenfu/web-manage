<template>
    <SearchBar :searchKey="searchKey" @handleSearch="handleSearch" @resetSearch="resetSearch">
        <a-flex gap="12px" :vertical="false" wrap="wrap" class="my-project-list-search">
            <div class="search-item search-item-box">
                <span class="search-label-self">创建日期</span>
                <a-date-picker
                    :showToday="false"
                    :locale="locale"
                    inputReadOnly
                    class="custom-time-picker"
                    v-model:value="searchKey.packageEndTime"
                    :format="dateFormat"
                    :valueFormat="dateFormat"
                >
                    <template #suffixIcon>
                        <iconpark-icon name="riqi"></iconpark-icon>
                    </template>
                </a-date-picker>
            </div>
            <a-input
                allowClear
                class="site-input-right search-item-box"
                v-model:value="searchKey.companyCode"
                placeholder="企业名称"
                style="width: 220px; text-align: center"
            >
                <template #suffix>
                    <iconpark-icon name="sousuo" size="12"></iconpark-icon>
                </template>
            </a-input>
            <a-input
                allowClear
                class="site-input-right search-item-box"
                v-model:value="searchKey.accountManagerName"
                placeholder="日志名称"
                style="width: 220px; text-align: center"
            >
                <template #suffix>
                    <iconpark-icon name="sousuo" size="12"></iconpark-icon>
                </template>
            </a-input>
            <a-input
                allowClear
                class="site-input-right search-item-box"
                v-model:value="searchKey.accountManagerTel"
                placeholder="用户账号"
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
    import SearchBar from '@/components/searchBar/SearchBar';
    import { reactive,ref,onMounted } from 'vue';
    const emit = defineEmits(['handleSearch', 'resetSearch']);
    // 用户列表
    const searchKey = reactive({
        areaCode: [],
        companyname: null,
        isStopUse: null,
        companyLevel: null,
        companyType: null,
        packageType: null,
        dateTime: [],
        packageEndTime:null,
        useType:null,
        companyName: null,
        companyCode: '',
        accountManagerName: '',
        accountManagerTel:''
    });
    const dateFormat = 'YYYY-MM-DD'
    // 搜索
    const handleSearch = () => {
        searchKey.packageEndTime = searchKey.packageEndTime? `${searchKey.packageEndTime} 23:59:59`: null
        emit('handleSearch', searchKey);
    };
    // 重置
    const resetSearch = () => {
        for (const key in searchKey) {
            if (Object.hasOwnProperty.call(searchKey, key)) {
                searchKey[key] = null;
            }
        }
        searchKey.dateTime = []
        emit('resetSearch', searchKey);
    };
    defineExpose({
        searchKey,
    });
    onMounted(async() => {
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
