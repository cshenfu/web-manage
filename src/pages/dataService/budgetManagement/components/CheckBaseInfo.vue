<template>
  <div class="quota-detail">
    <div class="header">
        <div class="title">
          <span class="code">{{ quotaData.code }}</span>
          <span class="name">{{ quotaData.name }}</span>
        </div>
        <a-tabs v-model:activeKey="activeTab">
          <a-tab-pane key="list" tab="清单信息" />
          <a-tab-pane key="basic" tab="基本信息" />
        </a-tabs>
      </div>
      <!--清单信息  -->
      <table-list
        v-if="activeTab =='list'"
        class="user-table"
        :loading="loading"
        :tableData="tableData"
        :tableColumn="INV_LISTHEADER"
        :isShowPage ="false"
      >
      </table-list>
      <!-- 基本信息表格 -->
      <a-descriptions bordered  :column="1" size="small" class="info-table" v-if="activeTab =='basic'">
        <a-descriptions-item label="定额编号">
          {{ quotaData.code }}
        </a-descriptions-item>
        <a-descriptions-item label="定额名称">
          {{ quotaData.name }}
        </a-descriptions-item>
        <a-descriptions-item label="计量单位">
          {{ quotaData.unit }}
        </a-descriptions-item>
        <a-descriptions-item label="计量数量">
          {{ quotaData.quantity }}
        </a-descriptions-item>
        <a-descriptions-item label="适用范围">
          <div class="long-text">{{ quotaData.scope }}</div>
        </a-descriptions-item>
        <a-descriptions-item label="工作内容">
          <div class="long-text">{{ quotaData.workContent }}</div>
        </a-descriptions-item>
        <a-descriptions-item label="备注">
          <div class="long-text">{{ quotaData.remarks }}</div>
        </a-descriptions-item>
      </a-descriptions>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import {INV_LISTHEADER} from '../budget'
import tableList from '@/components/tableList/TableList.vue';
const loading = ref(false)
const tableData = ref([])
// 当前激活的标签页
const activeTab = ref('list');

// 定额数据
const quotaData = ref({
  code: '安1001',
  name: '履带式起重机-双项风电机组-轮毂安装高度90-100m',
  unit: '台',
  quantity: '1',
  scope: '适用范围适用范围适用范围适用范围适用范围适用范围适用范围适用范围适用范围适用范围适用范围适用范围适用范围适用范围',
  workContent: '工作内容工作内容工作内容工作内容工作内容工作内容工作内容工作内容工作内容工作内容工作内容工作内容',
  remarks: '备注内容'
});
</script>

<style scoped lang="scss">
.quota-detail {
  margin: 60px 0;
  background: #fff;
  border-top: 1px solid #ccc;
  
}

.header {
  display: flex;
  margin-bottom: 20px;
  align-items: center;
  justify-content: space-between;
}

.title {
  margin-bottom: 16px;
}

.code {
  font-size: 16px;
  font-weight: bold;
  margin-right: 12px;
}

.name {
  font-size: 16px;
  color: #666;
}

.info-table {
  background: #fff;
}

.long-text {
  white-space: pre-wrap;
  word-break: break-all;
  line-height: 1.5;
}

:deep(.ant-descriptions-item-label) {
  width: 100px;
  background: #fafafa;
}

:deep(.ant-card-body) {
  padding: 24px;
}
</style>