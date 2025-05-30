<template>
    <a-table
      :dataSource="dataSource"
      :columns="columns"
      bordered
      size="small"
      :pagination="false"
    >
      <template #bodyCell="{ column, record, index }">
        <a-input
          v-if="column.editable"
          v-model:value="record[column.dataIndex]"
          @paste="handlePaste($event, index, column.dataIndex)"
        />
        <span v-else>{{ record[column.dataIndex] }}</span>
      </template>
    </a-table>
  </template>
  
  <script setup>
  import { ref } from 'vue';
  import { message } from 'ant-design-vue';
  
  const dataSource = ref([{id: 1, name: '示例数据', age: 25, email: 'example@test.com'},{id: 1, name: '示例数据', age: 25, email: 'example@test.com'}]);
  
  const columns = [{
    title: 'ID',
    dataIndex: 'id',
    width: 80,
    editable: false,
    align: 'center'
  },
  {
    title: '姓名',
    dataIndex: 'name',
    placeholder: '请输入姓名',
    editable: true,
    width: 150
  },
  {
    title: '年龄',
    dataIndex: 'age',
    placeholder: '请输入年龄',
    editable: true,
    width: 100
  },
  {
    title: '邮箱',
    dataIndex: 'email',
    placeholder: '请输入邮箱',
    editable: true,
    width: 200
  }];
  
  const handlePaste = (event, startRowIndex, startColKey) => {
    event.preventDefault();
    try {
      const clipboardData = event.clipboardData || window.clipboardData;
      const pastedData = clipboardData.getData('text');
      
      // 解析粘贴数据
      const rows = pastedData
        .trim()
        .split(/\r\n|\n|\r/)
        .map(row => row.split('\t'));
  
      // 空内容校验
      if (rows.length === 0 || rows[0].length === 0) {
        message.warning('粘贴内容为空');
        return;
      }
  
      // 获取可编辑列配置
      const colKeys = columns
        .filter(col => col.editable)
        .map(col => col.dataIndex);
      
      const startColIndex = colKeys.indexOf(startColKey);
  
      // 列起始位置校验
      if (startColIndex === -1) {
        message.error('当前列不可编辑');
        return;
      }
  
      // 列数一致性校验
      const expectedColCount = rows[0].length;
      const isConsistent = rows.every(row => row.length === expectedColCount);
      if (!isConsistent) {
        message.error('粘贴数据的列数不一致');
        return;
      }
  
      // 可用列数校验
      const availableCols = colKeys.length - startColIndex;
      if (expectedColCount > availableCols) {
        message.error(`超出可粘贴列数限制，最大允许 ${availableCols} 列`);
        return;
      }
  
      // 行数限制校验（可选）
      const maxAllowedRows = 100; // 根据需求配置
      if (rows.length > maxAllowedRows) {
        message.error(`超过最大允许粘贴行数（${maxAllowedRows}）`);
        return;
      }
  
      // 执行数据更新...
      rows.forEach((row, rowOffset) => {
        const currentRowIndex = startRowIndex + rowOffset;
        
        // 自动扩展行
        if (currentRowIndex >= dataSource.value.length) {
          dataSource.value.push({
            key: dataSource.value.length,
            ...Object.fromEntries(colKeys.map(k => [k, '']))
          });
        }
  
        row.forEach((value, colOffset) => {
          const currentColIndex = startColIndex + colOffset;
          const colKey = colKeys[currentColIndex];
          
          if (colKey && dataSource.value[currentRowIndex]) {
            dataSource.value[currentRowIndex][colKey] = value;
          }
        });
      });
  
    } catch (error) {
      message.error('粘贴失败: ' + error.message);
    }
  };
  </script>