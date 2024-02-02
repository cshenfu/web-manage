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
                class="search-item-box"
                @changeAreaData="changeAreaData"
                placeholder="省维度数据"
                v-model:selectValue="searchKey.value1"
                :options="provideData"
            ></select-search>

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
    import { reactive,ref,onActivated,onBeforeUnmount,onDeactivated } from 'vue';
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
    const searchKey = reactive({
        value1: '1',
        value2: null,
        value11: 'a',
    });
    const defaultModeType = ref('a')
    const dateFormat = 'YYYY-MM-DD HH:mm:ss';

    // 搜索
    const handleSearch = () => {
        console.log(searchKey, 'searchKey');
        mitt.emit('handleSearch', searchKey);
    };
    // 重置
    const resetSearch = () => {
        searchKey.value11 = defaultModeType.value;
        searchKey.value1 = '1';
        searchKey.value2 = '';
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
