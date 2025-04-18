<template>
  <div class="vertical-table-container">
    <!-- 参数控制区域 -->
    <div class="control-panel">
      <a-input-number 
        v-model:value="start" 
        :step="0.5" 
        placeholder="起始值"
        :precision="2"
      />
      <a-input-number 
        v-model:value="end" 
        :step="0.5" 
        placeholder="结束值"
        :precision="2"
      />
      <a-input-number 
        v-model:value="interval" 
        :min="0.1" 
        :step="0.1" 
        placeholder="间隔"
        :precision="2"
      />
      <a-button 
        type="primary" 
        @click="generateColumns"
        :loading="generating"
      >
        生成列
      </a-button>
    </div>

    <!-- 竖向表格实现 -->
    <div class="vertical-table-wrapper">
      <!-- 左侧固定表头 -->
      <div class="vertical-header">
        <div class="header-cell fixed-cell">风速 (m/s)</div>
        <div class="header-cell fixed-cell">功率 (kW)</div>
        <div class="header-cell fixed-cell">Ct</div>
      </div>

      <!-- 可滚动内容区域 -->
      <div 
        class="vertical-body" 
        ref="tableBody"
        @scroll="handleScroll"
      >
        <!-- 动态列 - 使用虚拟滚动优化 -->
        <template v-for="(col, index) in dynamicColumns" :key="col.speed">
          <div class="vertical-column">
            <div class="data-cell speed-cell">
              {{ col.speed }}
            </div>
            <div class="data-cell">
              <a-input 
                v-model:value="col.power" 
                @paste="(e) => handlePaste(e, index, 'power')"
                @focus="setActiveCell(index, 'power')"
              />
            </div>
            <div class="data-cell">
              <a-input 
                v-model:value="col.ct" 
                @paste="(e) => handlePaste(e, index, 'ct')"
                @focus="setActiveCell(index, 'ct')"
              />
            </div>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { message } from 'ant-design-vue';
import { debounce } from 'lodash-es';

// 参数配置
const start = ref(10);
const end = ref(15);
const interval = ref(1);
const generating = ref(false);

// 表格相关
const dynamicColumns = ref([]);
const tableBody = ref(null);
const scrollLeft = ref(0);


// 当前活动单元格（用于高级粘贴）
const activeCell = ref({ index: 0, field: 'power' });

// 生成动态列
const generateColumns = async () => {
  try {
    generating.value = true;
    
    // 参数校验
    if (start.value > end.value) throw new Error('起始值不能大于结束值');
    if (interval.value <= 0) throw new Error('间隔必须大于0');

    // 计算列数限制（避免性能问题）
    const maxColumns = 200;
    const calculatedColumns = Math.floor((end.value - start.value) / interval.value) + 1;
    if (calculatedColumns > maxColumns) {
      throw new Error(`列数过多，最多支持 ${maxColumns} 列`);
    }

    // 生成新列数据（保留已有数据）
    const newColumns = [];
    let current = start.value;
    
    while (current <= end.value) {
      const speed = parseFloat(current.toFixed(2));
      const existingCol = dynamicColumns.value.find(c => c.speed === speed);
      
      newColumns.push({
        speed,
        power: existingCol?.power || '',
        ct: existingCol?.ct || ''
      });
      
      current = parseFloat((current + interval.value).toFixed(2));
    }

    dynamicColumns.value = newColumns;
    message.success(`成功生成 ${newColumns.length} 列数据`);
    
  } catch (error) {
    message.error(error.message);
    console.error('生成列失败:', error);
  } finally {
    generating.value = false;
  }
};

// 处理粘贴事件
const handlePaste = (event, startIndex, fieldType) => {
  event.preventDefault();
  
  try {
    const clipboardData = event.clipboardData || window.clipboardData;
    const pastedData = clipboardData.getData('text');
    
    if (!pastedData.trim()) {
      throw new Error('粘贴内容为空');
    }

    // 解析数据
    const rows = parsePastedData(pastedData);
    
    // 验证数据格式
    validatePasteData(rows, fieldType);
    
    // 更新数据
    updateColumnsData(rows, startIndex, fieldType);
    
    message.success(`成功粘贴 ${rows.length} 行数据`);
    
  } catch (error) {
    message.error(`粘贴失败: ${error.message}`);
    console.error('粘贴错误:', error);
  }
};

// 解析粘贴数据
const parsePastedData = (data) => {
  return data
    .trim()
    .split(/\r\n|\n|\r/)
    .map(row => row.split('\t').map(cell => cell.trim()));
};

// 验证粘贴数据
const validatePasteData = (rows, fieldType) => {
  // 单行粘贴验证
  if (rows.length > 2) {
    throw new Error('最多支持同时粘贴2行数据（功率和Ct）');
  }
  
  // 数据类型验证
  rows.forEach((row, rowIndex) => {
    const currentField = rowIndex === 0 ? 'power' : 'ct';
    // if (fieldType !== currentField && rows.length > 1) {
    //   throw new Error('请按行分别粘贴功率和Ct数据');
    // }
    
    row.forEach(value => {
      if (currentField === 'power' && !/^-?\d*\.?\d+$/.test(value)) {
        throw new Error(`功率值 "${value}" 不是有效数字`);
      }
      if (currentField === 'ct' && !/^-?\d*\.?\d+$/.test(value)) {
        throw new Error(`Ct值 "${value}" 不是有效数字`);
      }
    });
  });
};

// 更新列数据
const updateColumnsData = (rows, startIndex, fieldType) => {
  const updates = [];
  
  rows.forEach((row, rowOffset) => {
    const currentField = rowOffset === 0 ? fieldType : 
                        (fieldType === 'power' ? 'ct' : 'power');
    
    row.forEach((value, colOffset) => {
      const targetIndex = startIndex + colOffset;
      if (targetIndex < dynamicColumns.value.length) {
        dynamicColumns.value[targetIndex][currentField] = value;
        updates.push({ index: targetIndex, field: currentField, value });
      }
    });
  });
  
  // // 触发响应式更新（Vue3不需要这一步，这里只是示例）
  // dynamicColumns.value = [...dynamicColumns.value];
  
  console.log('数据更新:', updates);
};

// 设置当前活动单元格
const setActiveCell = (index, field) => {
  activeCell.value = { index, field };
};

// 处理滚动事件（虚拟滚动）
const handleScroll = debounce(() => {
  if (tableBody.value) {
    scrollLeft.value = tableBody.value.scrollLeft;
  }
}, 50);

// 初始化
onMounted(() => {
  generateColumns();
});

// 提供方法供外部调用（如果需要）
defineExpose({
  getData: () => dynamicColumns.value,
  exportToExcel: () => {
    // 实现导出逻辑
  }
});
</script>

<style scoped>
.vertical-table-container {
  padding: 20px;
  max-width: 100%;
}

.control-panel {
  margin-bottom: 20px;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.control-panel .ant-input-number {
  width: 150px;
}

.vertical-table-wrapper {
  display: flex;
  border-left: 1px solid #f0f0f0;
  border-radius: 4px;
  overflow: hidden;
  background: white;

}

.vertical-header {
  display: flex;
  flex-direction: column;
  min-width: 120px;
  z-index: 2;
}

.vertical-body {
  display: flex;
  overflow-x: auto;
  position: relative;
}

.vertical-column {
  display: flex;
  flex-direction: column;
  min-width: 100px;
}

.header-cell, .data-cell {
  padding: 12px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
}

.header-cell {
  background: #fafafa;
  font-weight: bold;
  border-bottom: 1px solid #f0f0f0;
}

.data-cell {
  border-bottom: 1px solid #f0f0f0;
  border-right: 1px solid #f0f0f0;
}

.speed-cell {
  background: #f5f5f5;
  font-weight: 500;
}

.fixed-cell {
  position: sticky;
  left: 0;
  z-index: 3;
  background: #fafafa;
}

.scroll-padding {
  height: 1px;
}

/* 优化滚动条 */
.vertical-body::-webkit-scrollbar {
  height: 8px;
}

.vertical-body::-webkit-scrollbar-track {
  background: #f1f1f1;
}

.vertical-body::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4px;
}

/* 优化输入框 */
.ant-input {
  width: calc(100% - 8px);
  margin: 0 4px;
}
</style>