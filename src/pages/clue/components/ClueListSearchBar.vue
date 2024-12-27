<template>
    <SearchBar :searchKey="searchKey" @handleSearch="handleSearch" @resetSearch="resetSearch">
        <a-flex gap="12px" :vertical="false" wrap="wrap" class="my-project-list-search">
            <select-search
                class="search-item-box"
                placeholder="来源渠道"
                v-model:selectValue="searchKey.infoSource"
                :options="INFO_SOURCE_DATA"
                @updateSearch="handleSearch"
            ></select-search>
            <select-search
                class="search-item-box"
                placeholder="线索类型"
                v-model:selectValue="searchKey.infoType"
                :options="ITEM_STATUS"
                @updateSearch="handleSearch"
            ></select-search>
            <a-input
                allowClear
                class="site-input-right search-item-box"
                v-model:value="searchKey.customerName"
                placeholder="姓名"
                style="width: 220px; text-align: center"
            >
                <template #suffix>
                    <iconpark-icon name="sousuo" size="12"></iconpark-icon>
                </template>
            </a-input>
            <a-input
                allowClear
                class="site-input-right search-item-box"
                v-model:value="searchKey.companyName"
                placeholder="公司名称"
                style="width: 220px; text-align: center"
            >
                <template #suffix>
                    <iconpark-icon name="sousuo" size="12"></iconpark-icon>
                </template>
            </a-input>
            <select-search-agent-name 
                ref="selectAgentNameRef"
                @updateSearchList="(val)=>handleSearch(val)"
            >
            </select-search-agent-name>
            <div class="search-item search-item-box">
                <span class="search-label-self">创建时间</span>
                <a-range-picker
                    :locale="locale"
                    inputReadOnly
                    class="custom-time-picker"
                    v-model:value="searchKey.dateTime"
                    :format="dateFormatAll"
                    :valueFormat="dateFormatAll"
                    show-time
                >
                    <template #suffixIcon>
                        <iconpark-icon name="riqi"></iconpark-icon>
                    </template>
                </a-range-picker>
            </div>
         </a-flex>
    </SearchBar>
</template>
<script setup>
    import SearchBar from '@/components/searchBar/SearchBar';
    import SelectSearch from '@/components/selectSearch/SelectSearch.vue';
    import SelectSearchAgentName from '@/components/selectSearch/SelectSearchAgentName.vue';
    import { reactive,ref,onMounted } from 'vue';
    import locale from 'ant-design-vue/es/date-picker/locale/zh_CN';
    import{    INFO_SOURCE_DATA,ITEM_STATUS} from '../clue'

    const emit = defineEmits(['handleSearch', 'resetSearch']);
    // 来源渠道
    const companyLevelOptions = []
    // 状态
    const useTypeOptions = []
    const selectAgentNameRef = ref(null)
    const searchKey = reactive({
        infoSource:null,
        infoType:null,
        customerName: '',
        companyName:'',
        dateTime:[],
        agentId:null
      
    });
    const dateFormatAll = 'YYYY-MM-DD HH:mm:ss';
    // 搜索
    const handleSearch = (val) => {
        if(val) {
            searchKey[val.key] = val.value
        }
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
        selectAgentNameRef.value.clearSearch()
        emit('resetSearch', searchKey);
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
