<template>
    <ul class="package-header-ul">
        <li class="package-header-li">
            <!-- <span>平台</span> -->
            <p
                v-for="(item, pIndex) in platformTabs"
                :key="pIndex"
                :class="platformTabIndex == item.value ? 'tab-active' : ''"
                @click="choosePlatformTab(item.value, 'platform')"
                >{{ item.label }}</p
            >
        </li>
        <!-- <li class="package-header-li">
            <span>子平台</span>
            <p
                v-for="(m, index) in platformChildrenComputed"
                :key="index"
                :class="platformChildTabIndex == m.value ? 'tab-active' : ''"
                @click="choosePlatformTab(m.value, 'childPlatform')"
                >{{ m.label }}</p
            >
        </li> -->
    </ul>
    <a-tabs v-model:activeKey="platformChildTabIndex" type="card" @change="choosePlatformTabNew">
      <a-tab-pane :key="m.value" :tab="m.label" v-for="(m, index) in platformChildrenComputed">
      </a-tab-pane>
    </a-tabs>
    <!-- <ul class="my-package-tab">
        <li
            v-for="(item, index) in tabListsComputed"
            :key="index"
            :class="tabIndex == item.value ? 'tab-active' : ''"
            @click="chooseTabService(item.value)"
            >{{ item.label }}</li
        >
    </ul> -->
    <div class="user-tabs">
        <ul class="user-tabs-ul">
            <li
                class="user-tabs-li"
                :key="item.value"
                v-for="(item, index) in PACKAGE_TAB_LISTS"
                @click="chooseTabs(item.value)"
                :class="listType == item.value ? 'active' : ''"
                >{{ item.label }}</li
            >
        </ul>
    </div>
    <SearchBar :searchKey="searchKey" @handleSearch="handleSearch" @resetSearch="resetSearch">
        <a-flex gap="12px" :vertical="false" wrap="wrap" class="my-project-list-search">
            <select-search
                :allowClear="false"
                class="search-item-box"
                placeholder="服务功能"
                v-model:selectValue="searchKey.itemType"
                :options="tabListsComputed"
                @updateSearch="handleSearch"
                style="width: 200px"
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
            <select-search-company-name
                ref="selectCompanyNameRef"
                @updateSearchList="(val) => handleSearch(val)"
            >
            </select-search-company-name>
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
    import SearchBar from '@/components/searchBar/SearchBar';
    import SelectSearch from '@/components/selectSearch/SelectSearch.vue';
    import SelectSearchCompanyName from '@/components/selectSearch/SelectSearchCompayName.vue';
    import { reactive, ref, onMounted, computed } from 'vue';
    import {
        PACKAGE_TYPE_OPTIONS,
        PACKAGE_TAB_LISTS,
    } from '../../user';
        import { ALL_SERVICE_TYPE_OPTIONS} from '@/assets/js/static'
    import { getProvince } from '@/api/modules/public';
    import { getCompanyPage } from '@/api/modules/user';
    import { useDebounceFn } from '@vueuse/core';
    const activeKey = ref('1');
    const props = defineProps({
        componentType: {
            type: String,
            default: 'light',
        },
    });
    const emit = defineEmits(['handleSearch', 'resetSearch']);

    const platformTabs = ref([...ALL_SERVICE_TYPE_OPTIONS]);
    // 平台
    const platformTabIndex = ref(null);
    // 选中子平台
    const platformChildTabIndex = ref(null);
    // 动态计算子平台
    const platformChildrenComputed = computed(() => {
        if (platformTabIndex.value) {
            let arr = platformTabs.value.filter((m) => m.value === platformTabIndex.value);
            return arr[0]['children'];
        } else {
            return [];
        }
    });
    // 动态计算服务列表
    const tabListsComputed = computed(() => {
        let arr = [];
        if (platformTabIndex.value) {
            arr = platformTabs.value.filter((m) => m.value === platformTabIndex.value);

            if (platformChildTabIndex.value) {
                arr = arr[0].children.filter((n) => n.value === platformChildTabIndex.value);
            }
            return arr[0].children;
        } else {
            return arr;
        }
    });
    // 服务状态
    const listType = ref(0);
    // 服务类别
    const packageTypeOptions = PACKAGE_TYPE_OPTIONS;
    // 服务名称
    const serviceTypeOptions = null; // Todo需要更改
    // 用户列表
    const selectCompanyNameRef = ref(null);
    const searchKey = reactive({
        isTry: null,
        deadline: null,
        companyName: null,
        companyCode: '',
        itemType: 0,
    });
    const dateFormat = 'YYYY-MM-DD';
    // 搜索
    const handleSearch = (val) => {
        searchKey.deadline = searchKey.deadline ? `${searchKey.deadline} 23:59:59` : null;
        if (val) {
            searchKey[val.key] = val.value;
        }
        emit('handleSearch', {
            searchKey,
            otherObj: { listType: listType.value },
        });
    };
    // 重置
    const resetSearch = () => {
        // 指定不需要清空值的 key 列表
        const keysToKeep = ['itemType' ]; 
        for (const key in searchKey) {
            if (Object.hasOwnProperty.call(searchKey, key) && !keysToKeep.includes(key)) {
                searchKey[key] = null;
            }
        }

        selectCompanyNameRef.value.clearSearch();
        emit('resetSearch', {
            searchKey,
            otherObj: { listType: listType.value }
        });
    };

    // 平台选择
    const choosePlatformTab = (val, type) => {
        if (type === 'platform') {
            platformTabIndex.value = val;
            let firstItem = platformTabs.value.filter((m) => m.value === platformTabIndex.value);
            platformChildTabIndex.value = firstItem[0]['children'][0]['value'];
            searchKey.itemType = firstItem[0]['children'][0]['children'][0]['value'];
        } else {
            platformChildTabIndex.value = val;
            let arr = [];
            arr = platformTabs.value
                .filter((m) => m.value === platformTabIndex.value)[0]
                ['children'].filter((n) => n.value === platformChildTabIndex.value);
            searchKey.itemType = arr[0].children[0]['value'];
        }
        emit('handleSearch', {
            searchKey,
            otherObj: { listType: listType.value },
        });
    };
    const choosePlatformTabNew = (val) => {
        console.log(val);
        platformChildTabIndex.value = val;
            let arr = [];
            arr = platformTabs.value
                .filter((m) => m.value === platformTabIndex.value)[0]
                ['children'].filter((n) => n.value === platformChildTabIndex.value);
            searchKey.itemType = arr[0].children[0]['value'];
            emit('handleSearch', {
            searchKey,
            otherObj: { listType: listType.value },
        });
    }
    // 服务状态选择
    const chooseTabs = (index) => {
        listType.value = index;
        emit('handleSearch', {
            searchKey,
            otherObj: { listType: listType.value },
        });
    };
    defineExpose({
        searchKey,
        listType: listType.value,
        tabListsComputed,
    });
    onMounted(async () => {
        platformTabIndex.value = platformTabs.value[0]['value'];
        platformChildTabIndex.value = platformTabs.value[0]['children'][0]['value'];
        let arr = platformTabs.value
            .filter((m) => m.value === platformTabIndex.value)[0]
            ['children'].filter((n) => n.value === platformChildTabIndex.value);
        searchKey.itemType = arr[0].children[0]['value'];
        emit('handleSearch', {
            searchKey,
            otherObj: { listType: listType.value },
        });
    });
</script>
<style lang="scss" scoped>
    @import '@/assets/css/tabs.scss';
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
    // 平台选择
    .package-header-ul {
        // padding-left: 30px;
        margin: 0 20px 13px 0px;
        // border-bottom: 1px solid #ccc;
        .package-header-li {
            display: flex;
            align-items: center;
            // padding: 10px 0;
            font-size: 16px;
            color: #363b4d;
            margin-bottom: 20px;
            span {
                display: inline-block;
                width: 80px;
                // margin-right: 24px;
            }
            p {
                margin-right: 24px;
                cursor: pointer;
            }
        }
    }
    .my-package-tab {
        display: flex;
        margin: 0 24px 25px 0px;

        li {
            text-align: center;
            padding: 12px 0;
            cursor: pointer;
            color: #363b4d;
            font-size: 16px;
            font-weight: 500;
            margin-right: 24px;

            &:last-child {
                margin-right: 0;
            }
        }
    }
    .tab-active {
        height: 38px;
        line-height: 38px;
        padding: 0 24px !important;
        background: #036b64;
        border-radius: 4px;
        color: #fff !important;
    }
    .user-tabs-li {
        font-size: 13px !important;
    }
    :deep(.ant-tabs-tab-active .ant-tabs-tab-btn) {
        font-weight: 500;
    }
</style>
