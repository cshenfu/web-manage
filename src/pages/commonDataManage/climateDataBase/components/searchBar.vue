<template>
    <SearchBar :searchKey="searchKey" @handleSearch="handleSearch" @resetSearch="resetSearch">
        <a-flex :vertical="false" wrap="wrap" class="my-project-list-search">
            <a-radio-group
                v-model:value="searchKey.value11"
                button-style="solid"
                @change="changeMode"
                class="type-active search-item-box"
            >
                <a-radio-button value="a">
                    <div class="mode-list">
                        <iconpark-icon
                            :name="searchKey.value11 == 'a' ? 'dituxuanzhong' : 'ditumoren'"
                            size="13"
                            class="mode-icon"
                        ></iconpark-icon
                        ><span>地图模式</span>
                    </div>
                </a-radio-button>
                <a-radio-button value="b">
                    <div class="mode-list">
                        <iconpark-icon
                            :name="searchKey.value11 == 'b' ? 'liebiaoxuanzhong' : 'liebiaomoren'"
                            size="13"
                            class="mode-icon"
                        ></iconpark-icon
                        ><span>列表模式</span>
                    </div>
                </a-radio-button>
            </a-radio-group>
            <select-search
                :allowClear="false"
                class="search-item-box"
                v-model:selectValue="searchKey.rangeType"
                :options="provideData"
                placeholder="省市区"
                @changeAreaData="changeAreaData"
            ></select-search>
            <a-cascader
                class="search-item-box"
                @dropdownVisibleChange="(e) => openDropDown(e, 'first')"
                change-on-select
                :fieldNames="{ label: 'regionName', value: 'regionCode', children: 'subList' }"
                v-model:value="searchKey.geo"
                :options="areaCodeOptions"
                placeholder="省市区"
            />

            <a-input
                v-model:value="searchKey.value2"
                placeholder="模板名称、模板ID"
                class="site-input-right search-item-box"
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
    import SelectSearch from '../../../../components/selectSearch/SelectSearch.vue';
    import { reactive,ref,onActivated,onBeforeUnmount,onDeactivated,onMounted } from 'vue';
    import { getProvince } from '@/api/modules/public';
    import { filterAreaInfo } from '../../commonData';
    import mitt from '@/utils/eventBus';
    const emit = defineEmits(['getAreaInfo', 'getModeType']);
    const provideData = [
        {
            label: '省纬度',
            value: '1',
        },
        {
            label: '市纬度',
            value: '2',
        },
        {
            label: '区纬度',
            value: '3',
        },
    ];
    const searchKey = ref({
        value1: '1',
        value2: null,
        value11: 'b',
        rangeType: '1',
        geo: [],

    });
    const areaCodeData = ref([]);
    const areaCodeOptions = ref([]);
    const defaultModeType = ref('a')
    const dateFormat = 'YYYY-MM-DD HH:mm:ss';

    // 搜索
    const handleSearch = () => {
        console.log(searchKey, 'searchKey');
        mitt.emit('handleSearch', searchKey.value);
    };
    // 重置
    const resetSearch = () => {
        searchKey.value.value11 = defaultModeType.value;
        searchKey.value.value1 = '1';
        searchKey.value.value2 = '';
        mitt.emit('resetSearch', searchKey.value);
    };
    const changeMode = (e) => {
        defaultModeType.value = e.target.value;
        emit('getModeType', e.target.value);
    };
    const isSelectOpen = ref({
        first: false,
    });
    const openDropDown = (open, type) => {
        isSelectOpen.value[type] = open;
    };
    const changeAreaData = (val) => {
        areaCodeOptions.value = filterAreaInfo(val * 1, areaCodeData.value);
        console.log(areaCodeOptions.value);
        searchKey.value.geo = [];
        // mitt.emit('handleSearchCommon', searchInfo.value);
    };
    onMounted(async()=> {
        try {
            const res = await getProvince();
            if(res.code === 200){
                areaCodeData.value = res.data?.subList;
                areaCodeOptions.value = filterAreaInfo(1, areaCodeData.value);
                console.log(areaCodeOptions.value);
            }
        }catch (e) {
            console.log(e);
        }
        handleSearch()
    })
    defineExpose({
        searchKey,
    });
</script>
<style lang="scss" scoped>
.search-item-box{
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
