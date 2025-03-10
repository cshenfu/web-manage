<template>
  <div class="wind-project-list">
    <a-tree-select
      v-model:value="selectedProject"
      style="width: 200px"
      :dropdown-style="{ maxHeight: '400px', overflow: 'auto' }"
      :tree-data="treeData"
      placeholder="请选择工程项目"
      tree-default-expand-all
      @rightClick="onRightClick"
    />
    
    <!-- 右键菜单 -->
    <a-dropdown
      v-model:visible="contextMenuVisible"
      :trigger="['contextmenu']"
      :getPopupContainer="() => contextMenuTarget"
    >
      <template #overlay>
        <a-menu @click="onContextMenuClick">
          <template v-if="selectedNode?.level === 0">
            <a-menu-item key="addChild">添加子类</a-menu-item>
          </template>
          <template v-else>
            <a-menu-item key="edit">编辑名称</a-menu-item>
            <a-menu-item key="addChild">添加子类</a-menu-item>
            <a-menu-item key="addQuota">添加定额</a-menu-item>
            <a-menu-item key="delete" danger>删除</a-menu-item>
          </template>
        </a-menu>
      </template>
    </a-dropdown>

    <!-- 编辑名称弹窗 -->
    <a-modal
      v-model:visible="editModalVisible"
      title="编辑名称"
      @ok="handleEditOk"
      @cancel="handleEditCancel"
    >
      <a-input v-model:value="editName" placeholder="请输入名称" />
    </a-modal>

    <a-table :columns="columns" :data-source="dataSource" :pagination="false">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'action'">
          <a-space>
            <a @click="handleEdit(record)">查看</a>
            <a @click="handleEdit(record)">编辑</a>
            <a-popconfirm
              title="确定要删除吗?"
              @confirm="handleDelete(record)"
            >
              <a class="delete-link">删除</a>
            </a-popconfirm>
          </a-space>
        </template>
      </template>
    </a-table>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { message } from 'ant-design-vue';

const selectedProject = ref(undefined);
const contextMenuVisible = ref(false);
const contextMenuTarget = ref(null);
const selectedNode = ref(null);
const editModalVisible = ref(false);
const editName = ref('');

const treeData = [
  {
    title: '陆上风电工程',
    value: '0',
    children: [
      {
        title: '施工辅助工程',
        value: '0-0',
      },
      {
        title: '设备及安装工程',
        value: '0-1',
        children: [
          {
            title: '变电场设备及安装工程',
            value: '0-1-0',
            children: [
              {
                title: '表1风电机组安装',
                value: '0-1-0-0',
              }
            ]
          }
        ]
      }
    ]
  }
];

const columns = [
  {
    title: '定额编码',
    dataIndex: 'code',
    key: 'code',
  },
  {
    title: '定额名称',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: '计量单位',
    dataIndex: 'unit',
    key: 'unit',
  },
  {
    title: '计算数量',
    dataIndex: 'quantity',
    key: 'quantity',
  },
  {
    title: '操作',
    key: 'action',
  }
];

const dataSource = [
  {
    key: '1',
    code: '安1001',
    name: '服带式起重机 双端风电机组-轮毂安装高度90-100m',
    unit: '台',
    quantity: 20
  },
  {
    key: '2', 
    code: '安1002',
    name: '服带式起重机 双端风电机组-轮毂安装高度90-100m',
    unit: '台',
    quantity: 3.6
  },
  {
    key: '3',
    code: '安1003',
    name: '服带式起重机 双端风电机组-轮毂安装高度90-100m', 
    unit: '台',
    quantity: 3.1
  },
  {
    key: '4',
    code: '安1004', 
    name: '服带式起重机 双端风电机组-轮毂安装高度90-100m',
    unit: '台',
    quantity: 2
  }
];

const handleEdit = (record) => {
  console.log('编辑:', record);
};

const handleDelete = (record) => {
  console.log('删除:', record);
  message.success('删除成功');
};

// 右键点击事件
const onRightClick = (e) => {
  e.event.preventDefault();
  contextMenuVisible.value = true;
  contextMenuTarget.value = e.event.target;
  selectedNode.value = {
    ...e.node,
    level: e.node.dataRef.value.split('-').length - 1
  };
};

// 右键菜单点击处理
const onContextMenuClick = ({ key }) => {
  contextMenuVisible.value = false;
  switch (key) {
    case 'edit':
      editName.value = selectedNode.value.title;
      editModalVisible.value = true;
      break;
    case 'addChild':
      handleAddChild();
      break;
    case 'addQuota':
      handleAddQuota();
      break;
    case 'delete':
      handleDeleteNode();
      break;
  }
};

// 编辑名称确认
const handleEditOk = () => {
  if (!editName.value.trim()) {
    message.error('名称不能为空');
    return;
  }
  
  // 更新节点名称
  updateNodeName(selectedNode.value, editName.value);
  editModalVisible.value = false;
  message.success('修改成功');
};

// 添加子类
const handleAddChild = () => {
  const parentValue = selectedNode.value.value;
  const newValue = `${parentValue}-${Date.now()}`;
  const newNode = {
    title: '新建子类',
    value: newValue,
    children: []
  };
  
  addNodeToTree(treeData, parentValue, newNode);
  message.success('添加成功');
};

// 添加定额
const handleAddQuota = () => {
  // 这里可以打开定额选择弹窗
  message.info('打开定额选择弹窗');
};

// 删除节点
const handleDeleteNode = () => {
  deleteNodeFromTree(treeData, selectedNode.value.value);
  message.success('删除成功');
};

// 更新节点名称的辅助函数
const updateNodeName = (node, newName) => {
  const updateNode = (items) => {
    for (let item of items) {
      if (item.value === node.value) {
        item.title = newName;
        return true;
      }
      if (item.children && updateNode(item.children)) {
        return true;
      }
    }
    return false;
  };
  updateNode(treeData);
};

// 添加节点的辅助函数
const addNodeToTree = (items, parentValue, newNode) => {
  for (let item of items) {
    if (item.value === parentValue) {
      if (!item.children) item.children = [];
      item.children.push(newNode);
      return true;
    }
    if (item.children && addNodeToTree(item.children, parentValue, newNode)) {
      return true;
    }
  }
  return false;
};

// 删除节点的辅助函数
const deleteNodeFromTree = (items, value) => {
  for (let i = 0; i < items.length; i++) {
    if (items[i].value === value) {
      items.splice(i, 1);
      return true;
    }
    if (items[i].children && deleteNodeFromTree(items[i].children, value)) {
      return true;
    }
  }
  return false;
};
</script>

<style scoped>
.wind-project-list {
  padding: 20px;
}
.delete-link {
  color: #ff4d4f;
}
</style> 