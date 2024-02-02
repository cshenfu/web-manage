<template>
  <div class="wind-power-equipment">
    <div class="btn-list">
      <div class="btn-list-item" @click="exoprtFile()"><iconpark-icon name="daochu" size="12"
          class="add-icon"></iconpark-icon>
        导出适用wt6</div>
      <div class="btn-list-item" @click="exoprtFile()"><iconpark-icon name="daochu" size="12"
          class="add-icon"></iconpark-icon> 导出</div>
      <div class="btn-list-item" @click="importFile()"><iconpark-icon name="daoru" size="12"
          class="add-icon"></iconpark-icon>
        导入数据</div>
    </div>
    <!-- 搜索 -->
    <wind-power-equipment-list-search-bar ref="equipmentListRef" @handleSearch="handleSearch"
      @resetSearch="resetSearch"></wind-power-equipment-list-search-bar>
    <!--列表  -->
    <table-list class="user-table" :loading="loading" :tableData="data" :tableColumn="EQUIPMENT_TABLE_LIST_CLOUMN"
      :page="page" @getRowData="getRowData" @changePage="changePage">
      <template #value10="record">
        <iconpark-icon :name="record.value10 == 1 ? 'you' : 'wu'"></iconpark-icon>
      </template>
      <template #value21="record">
        <span class="check-name" v-if="!record.value21">查看</span>
        <span class="check-name" v-if="record.value21">引用<br />{{ record.value22 }}</span>
      </template>
      <template #value22="record">
        <span class="check-name" v-if="!record.value22">查看</span>
        <span class="check-name" v-if="record.value22">引用<br />{{ record.value22 }}</span>
      </template>
      <template #operation="record">
        <div class="operation-btn">
          <span class="operation-btn-item" @click.stop="deleteFile(record)">删除</span>
        </div>
      </template>
    </table-list>
    <!-- 删除 -->
    <tips-modal :width="'490px'" title="删除提示" :tipType="'danger'" class="tip-content-modal" :okText="'确定删除'"
      :openTipsModal.sync="openTipsPowerModal" @handleChangeFileModal="handleChangeClose">
      <template #contentBody>
        <span class="modalTip">确定删除该设备信息么？</span>
      </template>
    </tips-modal>
    <!-- 导入数据 -->
    <import-file-modal v-model:importFileFlg="importFileFlg"></import-file-modal>
  </div>
</template>

<script setup>
import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import ImportFileModal from './components/ImportFileModal.vue';
import WindPowerEquipmentListSearchBar from './components/WindPowerEquipmentListSearchBar.vue';
import TableList from '../../../components/tableList/TableList.vue';
import TipsModal from '../../../components/tipsDialog/TipsModal.vue';
import { EQUIPMENT_TABLE_LIST_CLOUMN } from './windPowerEquipment'

const router = useRouter();
const importFileFlg = ref(false);
// 导入文件
const importFile = () => {
  importFileFlg.value = true;
};
// 导出文件
const exoprtFile = () => { };
const equipmentListRef = ref();
// 搜索
const handleSearch = (val) => {
  console.log('搜索', val, page.value);
  getTableData(val);
};
// 重置
const resetSearch = (val) => {
  page.value.current = 1;
  page.value.size = 10;
  handleSearch(val);
};
const loading = ref(false);
const page = ref({
  current: 1,
  size: 10,
  totalNum: 10000,
});
const data = [
  {
    value1: 'FDL0767899',
    value2: '毕节市织金县风电场工程',
    value3: ['FD00767899'],
    value4: '1',
    value5: '1',
    value6: '1',
    value7: '2',
    value8: '1',
    value9: '1',
    value10: '1',
    value11: '2',
    value12: '1',
    value13: '2023-11-18 09:00',
    value21: 'FJ076789',
    value22: 'FJ076789',
  },
  {
    status: 1,
    value1: 'FDL0767899',
    value2: '毕节市织金县风电场工程',
    value3: ['FD00767899', 'FD00767899'],
    value4: '2',
    value5: '2',
    value6: '1',
    value7: '2',
    value8: '1',
    value9: '1',
    value10: '1',
    value11: '2',
    value12: '1',
    value13: '2023-11-18 09:00',
  },
  {
    value1: 'FDL0767899',
    value2: '毕节市织金县风电场工程',
    value3: ['FD00767899', 'FD00767899'],
    value4: '3',
    value5: '3',
    value6: '1',
    value7: '2',
    value8: '1',
    value9: '1',
    value10: '1',
    value11: '2',
    value12: '1',
    value13: '2023-11-18 09:00',
  },
  {
    value1: 'FDL0767899',
    value2: '毕节市织金县风电场工程',
    value3: ['FD00767899', 'FD00767899'],
    value4: '4',
    value5: '4',
    value6: '1',
    value7: '2',
    value8: '1',
    value9: '1',
    value10: '1',
    value11: '2',
    value12: '1',
    value13: '2023-11-18 09:00',
  },
  {
    value1: 'FDL0767899',
    value2: '毕节市织金县风电场工程',
    value3: ['FD00767899', 'FD00767899'],
    value4: '5',
    value5: '5',
    value6: '1',
    value7: '2',
    value8: '1',
    value9: '1',
    value10: '1',
    value11: '2',
    value12: '1',
    value13: '2023-11-18 09:00',
  },
];
// 获取表格数据
const getTableData = (val) => {
  console.log('请求是数据', val);
};
// 表格
const getRowData = (row) => {
  router.push({
    path: '/windEquipment/detail',
    query: {
      id: row.value1,
    },
  });
  console.log('点击行', row);
};
// 获取页面分页
const changePage = (val) => {
  page.value.current = val.page;
  page.value.size = val.pageSize;
  getTableData(equipmentListRef.value.searchKey);
};
const openTipsPowerModal = ref(false);
// 关闭弹窗
const handleChangeClose = (val) => {
  confirmDelete();
  openTipsPowerModal.value = !openTipsPowerModal.value;
};
// 删除
const deleteFile = (val) => {
  console.log('删除', val);
  openTipsPowerModal.value = !openTipsPowerModal.value;
};
// 确认删除
const confirmDelete = () => {
  console.log('确认删除');
};
onBeforeMount(() => {
  //console.log('2.组件挂载页面之前执行----onBeforeMount')
});
onMounted(() => {
  //console.log('3.-组件挂载到页面之后执行-------onMounted')
});
watchEffect(() => { });
</script>
<style scoped lang="scss">
.wind-power-equipment {
  position: relative;
  background-color: #fff;
  padding: 24px;
  min-height: calc(100vh - 120px);

  .btn-list {
    display: flex;
    position: relative;
    position: absolute;
    top: -43px;
    right: 0px;

    .btn-list-item {
      height: 32px;
      border-radius: 4px;
      border: 1px solid #036b64;
      padding: 0 12px;
      font-size: 14px;
      font-weight: bold;
      color: #036b64;
      line-height: 32px;
      text-align: center;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 12px;
      cursor: pointer;

      .add-icon {
        margin-right: 5px;
      }
    }
  }
  .check-name{
    font-size: 12px;
    color: #036B64;
    cursor: pointer;
  }
}
</style>
