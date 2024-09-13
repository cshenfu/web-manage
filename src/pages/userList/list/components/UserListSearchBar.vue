<template>
    <SearchBar :searchKey="searchKey" @handleSearch="handleSearch" @resetSearch="resetSearch">
        <a-flex gap="12px" :vertical="false" wrap="wrap" class="my-project-list-search">
            <a-cascader
                change-on-select
                @dropdownVisibleChange="(e) => openDropDown(e, 'first')"
                v-model:value="searchKey.areaCode"
                style="width: 140px; margin-right: 10px; margin-bottom: 12px"
                placeholder="所属区域"
                allowClear
                :fieldNames="{
                    label: 'regionName',
                    value: 'regionCode',
                    children: 'subList',
                }"
                :options="areaCodeOptions"
                @change="changeAreaCode"
            >
                <template #suffixIcon>
                    <iconpark-icon name="xiala" v-if="!isSelectOpen.first"></iconpark-icon>
                    <iconpark-icon
                        name="shouqi"
                        v-if="isSelectOpen.first"
                        :class="isSelectOpen.first ? 'green' : ''"
                    ></iconpark-icon>
                </template>
            </a-cascader>
            <!-- <select-search
                class="search-item-box"
                placeholder="客户名称"
                v-model:selectValue="searchKey.companyname"
                :options="provideData"
            ></select-search> -->
            <select-search
                class="search-item-box"
                placeholder="服务状态"
                v-model:selectValue="searchKey.isStopUse"
                :options="stopUseOptions"
            ></select-search>
            <select-search
                class="search-item-box"
                placeholder="公司类别"
                v-model:selectValue="searchKey.companyLevel"
                :options="companyLevelOptions"
                @updateSearch="handleSearch"
            ></select-search>
            <select-search
                class="search-item-box"
                placeholder="服务类型"
                v-model:selectValue="searchKey.packageType"
                :options="packageTypeOptions"
            ></select-search>
            <div class="search-item search-item-box">
                <span class="search-label-self">服务截止日期</span>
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
            <!-- <a-input
                allowClear
                class="site-input-right search-item-box"
                v-model:value="searchKey.companyName"
                placeholder="客户名称"
                style="width: 220px; text-align: center"
            >
                <template #suffix>
                    <iconpark-icon name="sousuo" size="12"></iconpark-icon>
                </template>
            </a-input> -->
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
            <select-search
                class="search-item-box"
                placeholder="使用方式"
                v-model:selectValue="searchKey.useType"
                :options="useTypeOptions"
                @updateSearch="handleSearch"
            ></select-search>
            <select-search
                class="search-item-box"
                placeholder="绑定状态"
                v-model:selectValue="searchKey.deviceBind"
                :options="bindTypeOptions"
                @updateSearch="handleSearch"
            ></select-search>
            <!-- <a-input
                allowClear
                class="site-input-right search-item-box"
                v-model:value="searchKey.companyCode"
                placeholder="客户编码"
                style="width: 220px; text-align: center"
            >
                <template #suffix>
                    <iconpark-icon name="sousuo" size="12"></iconpark-icon>
                </template>
            </a-input> -->
            <!-- <a-input
                allowClear
                class="site-input-right search-item-box"
                v-model:value="searchKey.accountManagerName"
                placeholder="客户经理姓名"
                style="width: 220px; text-align: center"
            >
                <template #suffix>
                    <iconpark-icon name="sousuo" size="12"></iconpark-icon>
                </template>
            </a-input> -->
            <!-- <a-input
                allowClear
                class="site-input-right search-item-box"
                v-model:value="searchKey.accountManagerTel"
                placeholder="客户经理手机号码"
                style="width: 220px; text-align: center"
            >
                <template #suffix>
                    <iconpark-icon name="sousuo" size="12"></iconpark-icon>
                </template>
            </a-input> -->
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
            <select-search
                class="search-item-box"
                placeholder="客户类型"
                v-model:selectValue="searchKey.companyType"
                :options="companyTypeOptions"
                @updateSearch="handleSearch"
            ></select-search>
            <select-search
                mode="multiple"
                :max-tag-count="1"
                class="search-item-box"
                placeholder="服务名称"
                v-model:selectValue="searchKey.serviceName"
                :options="serviceTypeOptions"
                @updateSearch="handleSearch"
                style="width: 200px;"
            ></select-search>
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
    // 用户状态
    const stopUseOptions = STOP_USER_STATUS_OPTIONS;
    // 公司类别
    const companyLevelOptions = COMPANY_LEVEL_OPTIONS;
    // 服务类别
    const packageTypeOptions =  PACKAGE_TYPE_OPTIONS;
    // 所属区域
    const areaCodeOptions = ref([]);
    // 公司类型
    const companyTypeOptions = COMPANY_TYPE_OPTIONS
    // 使用方式
    const useTypeOptions = USE_TYPE_OPTIONS
    // 绑定状态
    const bindTypeOptions = BIND_TYPE_OPTIONS
    // 服务名称
    const serviceTypeOptions =SERVICE_TYPE_OPTIONS
    // 用户列表
    const companyNameOptonins = ref([])
    const notFoundContent  = ref('')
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
        deviceBind:null,
        companyName: null,
        companyCode: '',
        accountManagerName: '',
        accountManagerTel:'',
        serviceName: []
    });
    const dateFormat = 'YYYY-MM-DD';
    const dateFormatAll = 'YYYY-MM-DD HH:mm:ss';
    const isSelectOpen = ref({
        first: false,
    });
    const changeAreaCode = (e)=> {
        if(!e || e.length == 3) {
            handleSearch()
        }
        
    }
    const openDropDown = (open, type) => {
        isSelectOpen.value[type] = open;
    };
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
    const handleSearchCompanyName = useDebounceFn(async(val) => {
        if(!val) {
            notFoundContent.value = ''
            companyNameOptonins.value = []
            return
        }
        console.log('search',val);
        let data  = {
            // companyName:val,
            page: 1,
            pageSize: 100,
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
        try {
            const res = await getProvince();
            if(res.code === 200){
                // areaCodeData.value = res.data?.subList;
                areaCodeOptions.value =  res.data?.subList;
            }
        }catch (e) {
            console.log(e);
        }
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
