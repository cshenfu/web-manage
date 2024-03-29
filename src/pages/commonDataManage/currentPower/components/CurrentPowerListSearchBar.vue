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
                class="search-item-box"
                placeholder="省市区"
                v-model:selectValue="searchKey.rangeType"
                :options="rangeTypeOptions"
                @changeAreaData="changeAreaData"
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
            ></select-search>
            <!-- Todo需要重新确认字段 -->
            <a-input
                v-model:value="searchKey.value5"
                placeholder="数据编号、关联项目编号"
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
    import mitt from '@/utils/eventBus';

    import { USER_COMMON_DATA_STATUS,PUBLIC_COMMON_STATUS,filterAreaInfo} from '../../commonData'
    import { getProvince } from '@/api/modules/public';
    const emit = defineEmits(['getModeType']);
    const props = defineProps({
        activeKey: Number,
    });
    const rangeTypeOptions = [
        {
            label: '省数据',
            value: 1,
        },
        {
            label: '市数据',
            value: 2,
        },
        {
            label: '区数据',
            value: 3,
        },
    ];
    const areaCodeData = ref([]);
    const areaCodeOptions = ref([]);
    const searchKey = reactive({
        modeType: 'a',
        rangeType: 1,
        areaCode: [],
        status: null,
        value5: '',
    });
    watch(
        () => props.activeKey,
        (val, oldVal) => {
            if (val) {
              resetSearch()
            }
        },
    );
    const statusData = computed(() => {
        searchKey.status = null;
        return props.activeKey == 1 ? USER_COMMON_DATA_STATUS:PUBLIC_COMMON_STATUS;
    });
    const defaultModeType = ref('a');
    // 搜索
    const handleSearch = () => {
        mitt.emit('handleSearch', searchKey)
    };
    // 重置
    const resetSearch = async() => {
        for (const key in searchKey) {
            if (Object.hasOwnProperty.call(searchKey, key)) {
                searchKey[key] = null;
            }
        }
        searchKey.modeType = defaultModeType.value;
        searchKey.rangeType = 1;
        mitt.emit('resetSearch', searchKey);
    };
    const isSelectOpen = ref({
        first: false,
    });
    const openDropDown = (open, type) => {
        isSelectOpen.value[type] = open;
    };
    const changeMode = async(e) => {
        defaultModeType.value = e.target.value;
        emit('getModeType', e.target.value);
        await mitt.all.clear()
        resetSearch()
    };
    const changeAreaData = (val) => {
        areaCodeOptions.value = filterAreaInfo(val, areaCodeData.value);
        mitt.emit('getAreaInfo', val);
        searchKey.areaCode =[]
    };
    onMounted(async() => {
        try {
            const res = await getProvince();
            if(res.code === 200){
                areaCodeData.value = res.data?.subList;
                areaCodeOptions.value = filterAreaInfo(1, areaCodeData.value);
            }
        }catch (e) {
            console.log(e);
        }
        handleSearch()
    });
    defineExpose({
        searchKey,
    });
</script>
<style lang="scss" scoped>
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
