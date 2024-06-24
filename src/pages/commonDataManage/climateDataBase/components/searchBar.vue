<template>
    <SearchBar :searchKey="searchKey" @handleSearch="handleSearch" @resetSearch="resetSearch">
        <a-flex :vertical="false" wrap="wrap" class="my-project-list-search">
            <a-radio-group
                v-model:value="searchKey.modeType"
                button-style="solid"
                @change="changeMode"
                class="type-active search-item-box"
            >
                <a-radio-button value="a">
                    <div class="mode-list">
                        <iconpark-icon
                            :name="searchKey.modeType == 'a' ? 'dituxuanzhong' : 'ditumoren'"
                            size="13"
                            class="mode-icon"
                        ></iconpark-icon
                        ><span>地图模式</span>
                    </div>
                </a-radio-button>
                <a-radio-button value="b">
                    <div class="mode-list">
                        <iconpark-icon
                            :name="searchKey.modeType == 'b' ? 'liebiaoxuanzhong' : 'liebiaomoren'"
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
                placeholder="省市区"
                v-model:selectValue="searchKey.rangeType"
                :options="rangeTypeOptions"
                @updateSearch="changeAreaData()"
            ></select-search>
            <a-cascader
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
                @change="handleSearch()"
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

            <select-search
                class="search-item-box"
                placeholder="数据状态"
                v-model:selectValue="searchKey.status"
                :options="statusData"
                @updateSearch="handleSearch()"
            ></select-search>
            <a-input
                v-model:value="searchKey.gridCode"
                placeholder="数据编号"
                class="site-input-right search-item-box"
                style="width: 240px; text-align: center"
                allowClear
            >
                <template #suffix>
                    <iconpark-icon name="sousuo" size="12"></iconpark-icon>
                </template>
            </a-input>
            <a-input
                v-model:value="searchKey.projectCode"
                placeholder="关联项目编号"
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
    import SearchBar from '../../../../components/searchBar/SearchBar';
    import SelectSearch from '../../../../components/selectSearch/SelectSearch.vue';
    import { reactive,ref,onActivated,onBeforeUnmount,onDeactivated,onMounted,computed } from 'vue';
    import { getProvince } from '@/api/modules/public';
    import { USER_COMMON_DATA_STATUS,PUBLIC_COMMON_STATUS,filterAreaInfo,RANGE_TYPE_PROVINCE} from '../../commonData'
    import mitt from '@/utils/eventBus';
    const emit = defineEmits([ 'getModeType']);
    const searchKey = ref({
        modeType:'b',
        rangeType: 1,
        areaCode:[],
        status: null,
        projectCode: '',
        gridCode:''

    });
    const rangeTypeOptions = RANGE_TYPE_PROVINCE;
    const areaCodeData = ref([]);
    const areaCodeOptions = ref([]);
    const defaultModeType = ref('a')
    const dateFormat = 'YYYY-MM-DD HH:mm:ss';
    const statusData = computed(() => {
        searchKey.value.status = null;
        return searchKey.value.source == 2 ? USER_COMMON_DATA_STATUS:PUBLIC_COMMON_STATUS;
    });
    // 搜索
    const handleSearch = () => {
        console.log(searchKey, 'searchKey');
        mitt.emit('handleSearch', searchKey.value);
    };
    // 重置
    const resetSearch = () => {
        searchKey.value.modeType = defaultModeType.value;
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
        // console.log(areaCodeOptions.value);
        searchKey.value.areaCode =[]
        mitt.emit('handleSearch', searchKey.value)
    };
    onMounted(async()=> {
        try {
            const res = await getProvince();
            if(res.code === 200){
                areaCodeData.value = res.data?.subList;
                areaCodeOptions.value = filterAreaInfo(1, areaCodeData.value);
                // console.log(areaCodeOptions.value);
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
