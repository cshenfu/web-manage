<template>
  <div class="wind-power-equipment">
    <div class="btn-list">
      <!-- <div class="btn-list-item" @click="exoprtFile()"><iconpark-icon name="daochu" size="12"
          class="add-icon"></iconpark-icon>
        导出适用wt6</div> -->
      <div class="btn-list-item" @click="exoprtFile()"><iconpark-icon name="daochu" size="12"
          class="add-icon"></iconpark-icon> 导出</div>
      <div class="btn-list-item" @click="importFile()"><iconpark-icon name="daoru" size="12"
          class="add-icon"></iconpark-icon>
        导入数据</div>
    </div>
    <!-- 搜索 -->
    <PhotovoltaicModuleEquipmentListSearchBar ref="equipmentListRef" @handleSearch="handleSearch"
      @resetSearch="resetSearch"></PhotovoltaicModuleEquipmentListSearchBar>
    <!--列表  -->
    <table-list class="user-table" :loading="loading" :tableData="data" :tableColumn="EQUIPMENT_TABLE_LIST_CLOUMN"
      :page="page" @getRowData="getRowData" @changePage="changePage">
      <template #value10="record">
        <iconpark-icon :name="record.value10 == 1 ? 'you' : 'wu'"></iconpark-icon>
      </template>
      <template #deviceType="{record}">
        {{ record.deviceType ? getDeviceType[record.deviceType] : '--' }}
      </template>
      <template #devicePowerThrustCurveId="{record}">
        <span class="check-name" v-if="!record.devicePowerThrustCurveId" @click.stop="goDetail(record.id, 1)">查看</span>
        <span class="check-name" v-if="record.devicePowerThrustCurveId">引用<br />{{ record.devicePowerThrustCurveId }}</span>
      </template>
      <template #deviceTowerBarrelId="{record}">
        <span class="check-name" v-if="!record.deviceTowerBarrelId" @click.stop="goDetail(record.id, 2)">查看</span>
        <span class="check-name" v-if="record.deviceTowerBarrelId">引用<br />{{ record.deviceTowerBarrelId }}</span>
      </template>
      <template #deviceTowerBottomLoadId="{record}">
        <span class="check-name" v-if="!record.deviceTowerBottomLoadId" @click.stop="goDetail(record.id, 3)">查看</span>
        <span class="check-name" v-if="record.deviceTowerBottomLoadId">引用<br />{{ record.deviceTowerBottomLoadId }}</span>
      </template>
      <template #maxLiveEnvTemperature="{record}">
        {{ record.minLiveEnvTemperature }} ~ {{ record.maxLiveEnvTemperature }}
      </template>
      <template #maxOperateTemperature="{record}">
        {{ record.minOperateTemperature }} ~ {{ record.maxOperateTemperature }}
      </template>
      <template #createTime="{record}">
        {{ record.createTime ? dayjs(record.createTime).format('YYYY-MM-DD hh:mm:ss') : '--' }}
      </template>
      <template #operation="{record}">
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
import PhotovoltaicModuleEquipmentListSearchBar from './components/PhotovoltaicInverterEquipmentListSearchBar.vue';
import TableList from '../../../components/tableList/TableList.vue';
import TipsModal from '../../../components/tipsDialog/TipsModal.vue';
import { EQUIPMENT_TABLE_LIST_CLOUMN } from './photovoltaicInverterEquipment';
import {getwindPowerList, delwindPower} from '@/api/modules/windPower.js';
import dayjs from 'dayjs';
import { message } from 'ant-design-vue';
import {removeEmptyValues} from '@/utils/removeEmptyValues.js';
import {exportData} from '@/utils/exportXlsx.js';

const router = useRouter();
const importFileFlg = ref(false);
const getDeviceType = {
  1: '直驱',
  2: '双馈',
  3: '中速永磁'
}
const currentData = ref(null);
// 导入文件
const importFile = () => {
  importFileFlg.value = true;
};
const equipmentListRef = ref();

const loading = ref(false);
const page = ref({
  current: 1,
  size: 10,
  total: 10000,
});
const data = ref([]);
// 导出文件
const exoprtFile = () => {
    exportData(data.value, {
      deviceCode: '设备编号',
      deviceModel: '风机型号/名称',
      manufacturer: '制造商',
      deviceCapacity: '类别',
      powerUnitPrice: '单价',
      deviceType: '风机类型',
      authLevel: '认证级别',
      powerType: '功率调节类型',
      devicePowerThrustCurveId: '功率曲线',
      bladeLength: '叶片长度',
      wheelDiameter: '叶轮直径',
      hubHeight: '轮毂高度',
      cutInWindSpeed: '切入风速',
      ratedWindSpeed: '额定风速',
      cutoutWindSpeed: '切出风速',
      safeWindSpeed: '安全风速',
      maxLiveEnvTemperature: '生存环境温度',
      maxOperateTemperature: '运行环境温度',
      ratedPower: '额定功率',
      ratedVoltage: '额定电压',
      ratedFrequency: '额定频率',
      deviceTowerBarrelId: '塔筒参数',
      deviceTowerBottomLoadId: '塔架底部荷载标准值',
      createTime: '创建时间'
    })
};
// 搜索
const handleSearch = (val) => {
  page.value.current = 1;
  // 搜索条件
  console.log('搜索', val, page.value);
  getTableData(val);
};
// 重置
const resetSearch = (val) => {
  console.log(val);
  page.value.current = 1;
  page.value.size = 10;
  handleSearch(val);
};
// 获取表格数据
const getTableData = (val) => {
  console.log('请求是数据', val);
  const params = removeEmptyValues({...val})
  console.log(params);
  getwindPowerList({
    pageNo: page.value.current,
    pageSize: page.value.size,
  ...params}).then(res => {
    console.log(res);
    if (res.code == 200) {
      data.value = res.data.list || [];
      page.value.total = res.data.total;
    }
  })
};
// 表格进详情
const getRowData = (row) => {
  router.push({
    path: '/inverterEquipment/detail',
    query: {
      id: row.id,
    },
  });
  console.log('点击行', row);
};
// 查看详情到指定位置
const goDetail = (id, type) => {
  console.log(id);
  sessionStorage.setItem('detailType', type);
  router.push({
    path: '/inverterEquipment/detail',
    query: {
      id: id,
    }
  });
}
// 获取页面分页
const changePage = (val) => {
  page.value.current = val.page;
  page.value.size = val.pageSize;
  getTableData(equipmentListRef.value.searchKey);
};
const openTipsPowerModal = ref(false);
// 关闭弹窗
const handleChangeClose = (val) => {
  if (val) {
    confirmDelete();
  }
  openTipsPowerModal.value = !openTipsPowerModal.value;
};
// 删除
const deleteFile = (val) => {
  console.log('删除', val);
  currentData.value = val;
  openTipsPowerModal.value = !openTipsPowerModal.value;
};
// 确认删除
const confirmDelete = () => {
  console.log('确认删除');
  delwindPower(currentData.value.id).then(res => {
    if (res.code == 200) {
      message.success('操作成功！');
    }
  })
};
onBeforeMount(() => {
  //console.log('2.组件挂载页面之前执行----onBeforeMount')
});
onMounted(() => {
  handleSearch();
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
