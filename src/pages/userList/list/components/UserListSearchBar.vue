<template>
    <SearchBar :searchKey="searchKey" @handleSearch="handleSearch" @resetSearch="resetSearch">
        <a-flex :vertical="false" wrap="wrap" class="my-project-list-search">
            <a-select
                v-model:value="searchKey.value1"
                style="width: 140px; margin-right: 10px"
                placeholder="所属省份"
            >
            <a-select-option value="jack">Jack</a-select-option>
            <a-select-option value="lucy">Lucy</a-select-option>
            <a-select-option value="disabled" disabled>Disabled</a-select-option>
            <a-select-option value="Yiminghe">yiminghe</a-select-option>
        </a-select>
        <a-select
            v-model:value="searchKey.value2"
            style="width: 140px;margin-right: 10px"
            placeholder="服务状态"
        >
            <a-select-option value="jack">Jack</a-select-option>
            <a-select-option value="lucy">Lucy</a-select-option>
            <a-select-option value="disabled" disabled>Disabled</a-select-option>
            <a-select-option value="Yiminghe">yiminghe</a-select-option>
        </a-select>
        <a-select
            v-model:value="searchKey.value3"
            style="width: 140px;margin-right: 10px"
            placeholder="公司类别"
        >
            <a-select-option value="jack">Jack</a-select-option>
            <a-select-option value="lucy">Lucy</a-select-option>
            <a-select-option value="disabled" disabled>Disabled</a-select-option>
            <a-select-option value="Yiminghe">yiminghe</a-select-option>
        </a-select>
        <a-select
            v-model:value="searchKey.value4"
            style="width: 140px;margin-right: 10px"
            placeholder="套餐类型"
        >
            <a-select-option value="jack">Jack</a-select-option>
            <a-select-option value="lucy">Lucy</a-select-option>
            <a-select-option value="disabled" disabled>Disabled</a-select-option>
            <a-select-option value="Yiminghe">yiminghe</a-select-option>
        </a-select>
        <div class="search-item">
            <span class="search-label-self">创建时间</span>
            <a-date-picker inputReadOnly class="custom-time-picker" v-model:value="searchKey.value5" :format="dateFormat" :valueFormat="dateFormat" show-time />
        </div>
       
        <a-input
            v-model:value="searchKey.value6"
            placeholder="客户名称、客户编码、客户经理"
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
const emit = defineEmits(['handleSearch','resetSearch'])
const searchKey = reactive({
    value1: 'CHN',
    value2: 'US',
    value3: 'US',
    value4: 'US',
    value5: '',
});
const dateFormat = 'YYYY-MM-DD HH:mm:ss';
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