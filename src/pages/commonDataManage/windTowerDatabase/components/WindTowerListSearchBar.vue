<template>
    <SearchBar
        :searchKey="searchKey"
        @handleSearch="handleSearch"
        @resetSearch="resetSearch"
        class="wind-tower-search"
    >
        <a-flex :vertical="false" wrap="wrap">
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
            <!-- <select-search
            class=" search-item-box"
                @changeAreaData="changeAreaData"
                placeholder="省市区"
                v-model:selectValue="searchKey.value2"
                :options="provideData"
            ></select-search> -->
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
                v-model:selectValue="searchKey.analysisStatus"
                :options="analysisStatusOptons"
            ></select-search>
            <!-- Todo 需要确认字段 -->
            <a-input
                v-model:value="searchKey.value4"
                placeholder="数据编号、关联项目编号、测风塔号"
                class="site-input-right search-item-box"
                style="width: 240px; text-align: center"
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
    import mitt from '@/utils/eventBus';
    import { reactive, ref } from 'vue';
    const emit = defineEmits(['getModeType']);
    const areaCodeOptions = ref([{ regionCode: '1111', regionName: '北京市', subList: [] }]);
    const analysisStatusOptons = ref([
        {
            label: '已分析',
            value: '1',
        },
        {
            label: '未分析',
            value: '0',
        },
    ]);
    const searchKey = reactive({
        modeType: 'a',
        areaCode: [],
        analysisStatus: null,
        value4: null,
    });
    const defaultModeType = ref('a');
    // 搜索
    const handleSearch = () => {
        mitt.emit('handleSearch', searchKey);
    };
    // 重置
    const resetSearch = () => {
        for (const key in searchKey) {
            if (Object.hasOwnProperty.call(searchKey, key)) {
                searchKey[key] = null;
            }
        }
        searchKey.modeType = defaultModeType.value;
        mitt.emit('resetSearch', searchKey);
    };
    const isSelectOpen = ref({
        first: false,
    });
    const openDropDown = (open, type) => {
        isSelectOpen.value[type] = open;
    };
    const changeMode = (e) => {
        defaultModeType.value = e.target.value;
        emit('getModeType', e.target.value);
    };
    const changeAreaData = (val) => {
        // mitt.emit('getAreaInfo', val);
    };
    defineExpose({
        searchKey,
    });
</script>
<style lang="scss" scoped>
    .wind-tower-search {
        margin-top: 16px;
        // padding-left: 24px;
    }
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
