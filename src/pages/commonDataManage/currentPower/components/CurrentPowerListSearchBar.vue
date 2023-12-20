<template>
    <SearchBar :searchKey="searchKey" @handleSearch="handleSearch" @resetSearch="resetSearch">
        <a-flex :vertical="false" wrap="wrap" class="my-project-list-search">
            <a-radio-group v-model:value="searchKey.value1" button-style="solid" @change="changeMode">
                <a-radio-button value="a">
                    <div class="mode-list">
                        <iconpark-icon :name="searchKey.value1=='a'?'dituxuanzhong':'ditumoren'" size="13" class="mode-icon"></iconpark-icon><span>地图模式</span>
                    </div>
                </a-radio-button>
                <a-radio-button value="b">
                    <div class="mode-list">
                        <iconpark-icon :name="searchKey.value1=='b'?'liebiaoxuanzhong':'liebiaomoren'" size="13" class="mode-icon"></iconpark-icon><span>列表模式</span>
                    </div>
                </a-radio-button>
            </a-radio-group>
            <a-select
                v-model:value="searchKey.value2"
                style="width: 140px; margin:0 10px"
                placeholder="省市区"
            >
                <a-select-option value="jack">Jack</a-select-option>
                <a-select-option value="lucy">Lucy</a-select-option>
                <a-select-option value="disabled" disabled>Disabled</a-select-option>
                <a-select-option value="Yiminghe">yiminghe</a-select-option>
            </a-select>
            <a-select
                v-model:value="searchKey.value3"
                style="width: 140px"
                placeholder="数据状态"
            >
                <a-select-option value="jack">Jack</a-select-option>
                <a-select-option value="lucy">Lucy</a-select-option>
                <a-select-option value="disabled" disabled>Disabled</a-select-option>
                <a-select-option value="Yiminghe">yiminghe</a-select-option>
            </a-select>
            <a-select
                v-model:value="searchKey.value4"
                style="width: 140px; margin:0 10px"
                placeholder="数据完整度"
            >
                <a-select-option value="jack">Jack</a-select-option>
                <a-select-option value="lucy">Lucy</a-select-option>
                <a-select-option value="disabled" disabled>Disabled</a-select-option>
                <a-select-option value="Yiminghe">yiminghe</a-select-option>
            </a-select>
            <a-input
                v-model:value="searchKey.value6"
                placeholder="数据编号、关联项目编号"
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
import SearchBar from '../../../../components/searchBar/SearchBar'
import { reactive } from 'vue'
const emit = defineEmits(['handleSearch','resetSearch','getModeType'])
const searchKey = reactive({
    value1:'a',
    value2: 'US',
    value3: 'US',
    value4: 'US',
    value5: '',
});
// 搜索
const handleSearch = () => {
    console.log(searchKey, 'searchKey');
    emit('handleSearch',searchKey)
}
// 重置
const resetSearch = () => {
  for (const key in searchKey) {
      if (Object.hasOwnProperty.call(searchKey, key)) {

          searchKey[key] = null;
      }
  }
  emit('resetSearch',searchKey)
}
const changeMode = (e) => {
    emit('getModeType',e.target.value)
}
defineExpose({
    searchKey,
})
</script>
<style lang="scss" scoped>
  .search-item {
      display: flex;
      justify-content: space-around;
      align-items:center;
      margin-right: 12px;
      &:last-child {
          margin-right: 0;
      }
      .search-label-self {
          flex: 0 0 auto;
          margin-right: 12px;
          font-size: 12px;
          color: #363B4D;
      }
  }
</style>