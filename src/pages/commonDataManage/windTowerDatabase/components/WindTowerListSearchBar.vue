<template>
    <SearchBar
        :searchKey="searchKey"
        @handleSearch="handleSearch"
        @resetSearch="resetSearch"
        class="wind-tower-search"
    >
        <a-flex :vertical="false" wrap="wrap">
            <a-radio-group
                v-model:value="searchKey.value1"
                button-style="solid"
                @change="changeMode"
                class="type-active search-item-box"
            >
                <a-radio-button value="a">
                    <div class="mode-list">
                        <iconpark-icon
                            :name="searchKey.value1 == 'a' ? 'dituxuanzhong' : 'ditumoren'"
                            size="13"
                            class="mode-icon"
                        ></iconpark-icon
                        ><span>地图模式</span>
                    </div>
                </a-radio-button>
                <a-radio-button value="b">
                    <div class="mode-list">
                        <iconpark-icon
                            :name="searchKey.value1 == 'b' ? 'liebiaoxuanzhong' : 'liebiaomoren'"
                            size="13"
                            class="mode-icon"
                        ></iconpark-icon
                        ><span>列表模式</span>
                    </div>
                </a-radio-button>
            </a-radio-group>
            <select-search
            class=" search-item-box"
                @changeAreaData="changeAreaData"
                placeholder="省市区"
                v-model:selectValue="searchKey.value2"
                :options="provideData"
            ></select-search>
            <select-search
            class=" search-item-box"
                placeholder="数据状态"
                v-model:selectValue="searchKey.value3"
                :options="provideData"
            ></select-search>
            <select-search
            class=" search-item-box"
                placeholder="数据完整度"
                v-model:selectValue="searchKey.value4"
                :options="provideData"
            ></select-search>
            <a-input
                v-model:value="searchKey.value6"
                placeholder="数据编号、关联项目编号"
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
    const searchKey = reactive({
        value1: 'a',
        value2: '1',
        value3: null,
        value4: null,
        value5: '',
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
        searchKey.value1 = defaultModeType.value;
        searchKey.value2 = '2';
        mitt.emit('resetSearch', searchKey);
    };
    const changeMode = (e) => {
        defaultModeType.value = e.target.value;
        emit('getModeType', e.target.value);
    };
    const changeAreaData = (val) => {
        mitt.emit('getAreaInfo', val);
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
