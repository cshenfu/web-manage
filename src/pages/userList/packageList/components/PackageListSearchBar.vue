<template>
    <SearchBar :searchKey="searchKey" @handleSearch="handleSearch" @resetSearch="resetSearch">
        <a-flex gap="12px" :vertical="false" wrap="wrap" class="my-project-list-search">
            <select-search
                class="search-item-box"
                placeholder="服务功能"
                v-model:selectValue="searchKey.itemType"
                :options="serviceTypeOptions"
                @updateSearch="handleSearch"
                style="width: 200px;"
            ></select-search>
            <select-search
                class="search-item-box"
                placeholder="服务类型"
                v-model:selectValue="searchKey.isTry"
                :options="packageTypeOptions"
                @updateSearch="handleSearch"
            ></select-search>
            <div class="search-item search-item-box">
                <span class="search-label-self">服务截止日期</span>
                <a-date-picker
                    :showToday="false"
                    :locale="locale"
                    inputReadOnly
                    class="custom-time-picker"
                    v-model:value="searchKey.deadline"
                    :format="dateFormat"
                    :valueFormat="dateFormat"
                >
                    <template #suffixIcon>
                        <iconpark-icon name="riqi"></iconpark-icon>
                    </template>
                </a-date-picker>
            </div>
            <select-search
                show-search
                class="search-item-box"
                placeholder="客户名称"
                v-model:selectValue="searchKey.companyName"
                :options="companyNameOptonins"
                :show-arrow="false"
                :filter-option="true"
                :not-found-content="notFoundContent"
                @search="handleSearchCompanyName"
                @updateSearch="handleSearch"
                @blur="restCompanyNameOptoninsFn"
                style="width: 220px;"
            ></select-search>
            <a-input
                allowClear
                class="site-input-right search-item-box"
                v-model:value="searchKey.companyCode"
                placeholder="客户编码"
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
    import { reactive,ref,onMounted } from 'vue';
    import {STOP_USER_STATUS_OPTIONS,COMPANY_TYPE_OPTIONS,COMPANY_LEVEL_OPTIONS,PACKAGE_TYPE_OPTIONS,USE_TYPE_OPTIONS,BIND_TYPE_OPTIONS,SERVICE_TYPE_OPTIONS} from '../../user'
    import { getProvince, } from '@/api/modules/public';
    import  {getCompanyPage} from '@/api/modules/user'
    import { useDebounceFn } from '@vueuse/core'
    const emit = defineEmits(['handleSearch', 'resetSearch']);
    // 服务类别
    const packageTypeOptions =  PACKAGE_TYPE_OPTIONS;
    // 服务名称
    const serviceTypeOptions =SERVICE_TYPE_OPTIONS
    // 用户列表
    const companyNameOptonins = ref([])
    const notFoundContent  = ref('')
    const searchKey = reactive({
        isTry: null,
        deadline:null,
        companyName: null,
        companyCode: '',
        itemType: null
    });
    const dateFormat = 'YYYY-MM-DD';
    // 搜索
    const handleSearch = () => {
        searchKey.deadline = searchKey.deadline? `${searchKey.deadline} 23:59:59`: null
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
    const handleSearchCompanyName = useDebounceFn(async(val) => {
        if(!val) {
            notFoundContent.value = ''
            companyNameOptonins.value = []
            return
        }
        let data  = {
            companyName:val,
            page: 1,
            pageSize: 10000,
        }
        try {
            let res = await getCompanyPage(data)
            if(res.data?.list.length > 0) {
                companyNameOptonins.value = res.data?.list.map(item => {
                    return {
                        label:item.companyName,
                        value:item.companyName
                    }
                })
            }else {
                companyNameOptonins.value = []
                notFoundContent.value = '未找到相关客户'

            }

        }catch(e) {
            console.log(e);
        }
            
    }, 300)
    const restCompanyNameOptoninsFn = ()=> {
        companyNameOptonins.value = []
    }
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
