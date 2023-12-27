<template>
    <SearchBar :searchKey="searchKey" @handleSearch="handleSearch" @resetSearch="resetSearch">
        <a-flex :vertical="false" wrap="wrap" class="my-project-list-search">
            <a-radio-group v-model:value="searchKey.value11" button-style="solid" @change="changeMode">
                <a-radio-button value="a">
                    <div class="mode-list">
                        <iconpark-icon :name="searchKey.value11=='a'?'dituxuanzhong':'ditumoren'" size="13" class="mode-icon"></iconpark-icon><span>地图模式</span>
                    </div>
                </a-radio-button>
                <a-radio-button value="b">
                    <div class="mode-list">
                        <iconpark-icon :name="searchKey.value11=='b'?'liebiaoxuanzhong':'liebiaomoren'" size="13" class="mode-icon"></iconpark-icon><span>列表模式</span>
                    </div>
                </a-radio-button>
            </a-radio-group>
            <a-select
                v-model:value="searchKey.value1"
                style="width: 140px; margin-right: 10px;margin-left: 10px;"
                @change="changeAreaData"
                placeholder="省维度数据"
            >
                <a-select-option value="1">省维度数据</a-select-option>
                <a-select-option value="2">市维度数据</a-select-option>
                <a-select-option value="3">区维度</a-select-option>
            </a-select>

            <a-input
                v-model:value="searchKey.value2"
                placeholder="模板名称、模板ID"
                class="site-input-right"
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
    import { reactive } from 'vue';
    const emit = defineEmits(['handleSearch', 'resetSearch','getAreaInfo','getModeType']);
    const searchKey = reactive({
        value1: '1',
        value2: '',
        value3: 'US',
        value4: 'US',
        value5: '',
        value11: 'b',
    });
    const dateFormat = 'YYYY-MM-DD HH:mm:ss';
    // 搜索
    const handleSearch = () => {
        console.log(searchKey, 'searchKey');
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
    const changeMode = (e) => {
        emit('getModeType',e.target.value)
    }
    const changeAreaData = (val) => {
        emit('getAreaInfo', val);
    }
    defineExpose({
        searchKey,
    });
</script>
<style lang="scss" scoped>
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
