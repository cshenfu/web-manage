<template>
    <SearchBar
        class="search-group-component"
        @handleSearch="handleSearchEvent"
        @resetSearch="resetSearchEvent"
    >
        <a-flex :vertical="false" wrap="wrap" class="my-project-list-search">
            <a-radio-group
                class="search-item-box"
                @change="onChangeViewType"
                v-model:value="viewType"
                button-style="solid"
            >
                <a-radio-button :value="1">
                    <div class="mode-list">
                        <iconpark-icon
                            :size="12"
                            :name="viewType == 1 ? 'dituxuanzhong' : 'ditumoren'"
                        ></iconpark-icon>
                        <span style="margin-left: 5px">地图模式</span>
                    </div>
                </a-radio-button>
                <a-radio-button :value="2">
                    <div class="mode-list">
                        <iconpark-icon
                            :size="13"
                            :name="viewType == 2 ? 'liebiaoxuanzhong' : 'liebiaomoren'"
                        ></iconpark-icon>
                        <span style="margin-left: 5px">列表模式</span>
                    </div>
                </a-radio-button>
            </a-radio-group>
            <select-search
                :allowClear="false"
                class="search-item-box"
                v-model:selectValue="searchInfo.rangeType"
                :options="provideData"
                placeholder="省市区"
                @changeAreaData="changeAreaData"
            ></select-search>
            <a-cascader
                class="search-item-box"
                @dropdownVisibleChange="(e) => openDropDown(e, 'first')"
                change-on-select
                :fieldNames="{ label: 'regionName', value: 'regionCode', children: 'subList' }"
                v-model:value="searchInfo.geo"
                :options="areaCodeOptions"
                @change="handleSearchEvent"
                placeholder="省市区"
            />
            <select-search
                class="search-item-box"
                placeholder="数据状态"
                v-model:selectValue="searchInfo.status"
                :options="dataState[props.activeKey]"
            ></select-search>
            <!-- <select-search
                class="search-item-box"
                placeholder="数据来源"
                v-model:selectValue="searchInfo.dataOrigin"
                :options="dataState[props.activeKey]"
            ></select-search> -->
            <!-- <a-select v-model:value="searchInfo.dataOrigin" placeholder="数据来源">
            <a-select-option v-for="item in dataState[props.activeKey]" :value="item['value']">{{
                item['label']
            }}</a-select-option>
        </a-select> -->
            
            <!-- <a-select v-model:value="searchInfo.dataState" placeholder="数据状态">
            <a-select-option v-for="item in dataState[props.activeKey]" :value="item['value']">{{
                item['label']
            }}</a-select-option>
        </a-select> -->
            <!-- <select-search
                class="search-item-box"
                placeholder="数据项完整度"
                v-model:selectValue="searchInfo.dataState"
                :options="dataState[props.activeKey]"
            ></select-search> -->
            <!-- <a-select v-model:value="searchInfo.dataState" placeholder="数据项完整度">
            <a-select-option v-for="item in dataState[props.activeKey]" :value="item['value']">{{
                item['label']
            }}</a-select-option>
        </a-select> -->
            <a-input
                class="search-item-box"
                style="width: 240px"
                v-model:value="searchInfo.geologyCode"
                placeholder="数据编号"
                allowClear
            >
            </a-input>
            <a-input
                class="search-item-box"
                style="width: 240px"
                v-model:value="searchInfo.projectCode"
                placeholder="关联项目编号"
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
    import { getProvince } from '@/api/modules/public';
    import { filterAreaInfo } from '../../commonData';
    const emits = defineEmits(['viewType']);
    const props = defineProps({
        activeKey: {
            type: Number,
            default: 0,
        },
    });
    const areaCodeData = ref([]);
    const areaCodeOptions = ref([]);
    onMounted(() => {
        getProvince().then((res) => {
            if (res.code == 200) {
                areaCodeData.value = res.data.subList;
                areaCodeOptions.value = filterAreaInfo(1, res.data.subList);
                // console.log(areaCodeOptions.value);
            }
        });
    });
    const provideData = [
        // {
        //     label: '全部维度',
        //     value: '0'
        // },
        {
            label: '省维度',
            value: '1',
        },
        {
            label: '市维度',
            value: '2',
        },
        {
            label: '区维度',
            value: '3',
        },
    ];
    const isSelectOpen = ref({
        first: false,
    });
    const openDropDown = (open, type) => {
        isSelectOpen.value[type] = open;
    };
    const changeAreaData = (val) => {
        areaCodeOptions.value = filterAreaInfo(val * 1, areaCodeData.value);
        // console.log(areaCodeOptions.value);
        searchInfo.value.geo = [];
        emits('handleSearchCommon', searchInfo.value);
    };
    const dataState = reactive({
        0: [
            {
                label: '系统解析',
                value: 1,
            },
            {
                label: '已核对',
                value: 2,
            },
            {
                label: '解析错误',
                value: 3,
            },
        ],
        1: [
            {
                label: '已开放',
                value: 1,
            },
            {
                label: '已禁用',
                value: 2,
            },
        ],
    });
    const viewType = ref(2);
    // 选择地区事件
    const onChangeGeo = () => {
        console.log(searchInfo.value.geo);
    };
    const searchInfo = ref({
        rangeType: '1',
        geo: [],
        geologyCode: '',
        projectCode: ''
    });
    // 切换视图类型
    const onChangeViewType = () => {
        emits('viewType', viewType.value);
    };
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
        margin-top: 12px;
        :deep(.ant-select) {
            width: 140px;
            // margin-right: 12px;
        }
    }
</style>
