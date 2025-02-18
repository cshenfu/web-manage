<template>
    <div class="tree-menu">
      <a-tree
        :tree-data="treeData"
        :defaultExpandedKeys="defaultExpandedKeys"
      >
        <template #title="{ title, dataRef }">
          <div
            class="node-title"
            @contextmenu.prevent="onRightClick($event, dataRef)"
          >
            <span>{{ title }}</span>
            
            <!-- 右键菜单 -->
            <a-menu
              v-if="contextMenuVisible && selectedNode?.key === dataRef.key"
              class="context-menu"
              :style="contextMenuStyle"
            >
              <!-- 一级节点（陆上风电场工程）只显示添加子类 -->
              <template v-if="dataRef.level === 0">
                <a-menu-item key="addChild" @click="handleMenuClick('addChild', dataRef)">
                  添加子类
                </a-menu-item>
              </template>
              
              <!-- 其他层级节点显示完整菜单 -->
              <template v-else>
                <a-menu-item key="edit" @click="handleMenuClick('edit', dataRef)">
                  编辑名称
                </a-menu-item>
                <a-menu-item key="addChild" @click="handleMenuClick('addChild', dataRef)">
                  添加子类
                </a-menu-item>
                <a-menu-item key="addFixed" @click="handleMenuClick('addFixed', dataRef)">
                  添加定额
                </a-menu-item>
                <a-menu-item key="delete" danger @click="handleMenuClick('delete', dataRef)">
                  删除
                </a-menu-item>
              </template>
            </a-menu>
          </div>
        </template>
      </a-tree>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted, onUnmounted, nextTick } from 'vue';
  import { message } from 'ant-design-vue';
  
  // 树形数据
  const treeData = ref([
    {
      title: '陆上风电场工程',
      key: '1',
      level: 0,
      children: [
        {
          title: '施工辅助工程',
          key: '1-1',
          level: 1,
          children: [
            {
              title: '设备及安装工程',
              key: '1-1-1',
              level: 2,
              children: [
                {
                  title: '发电场设备及安装工程',
                  key: '1-1-1-1',
                  level: 3,
                  children: [
                    {
                      title: '表1 风电机组安装',
                      key: '1-1-1-1-1',
                      level: 4,
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ]);
  
  const defaultExpandedKeys = ref(['1', '1-1', '1-1-1', '1-1-1-1']);
  
  // 右键菜单相关
  const contextMenuVisible = ref(false);
  const contextMenuStyle = ref({
    left: '0px',
    top: '0px'
  });
  const selectedNode = ref(null);
  
  // 处理右键点击
  const onRightClick = (event, dataRef) => {
    // 关闭其他可能打开的菜单
    contextMenuVisible.value = false;
    
    // 设置新的菜单位置和选中节点
    nextTick(() => {
      contextMenuStyle.value = {
        position: 'fixed',
        left: `${event.clientX}px`,
        top: `${event.clientY}px`,
        zIndex: 1000
      };
      selectedNode.value = dataRef;
      contextMenuVisible.value = true;
    });
  };
  
  // 处理菜单点击
  const handleMenuClick = (key, dataRef) => {
    contextMenuVisible.value = false;
    
    switch (key) {
      case 'edit':
        message.info(`编辑节点: ${dataRef.title}`);
        break;
      case 'addChild':
        message.info(`添加子类到: ${dataRef.title}`);
        break;
      case 'addFixed':
        message.info(`添加定额到: ${dataRef.title}`);
        break;
      case 'delete':
        message.info(`删除节点: ${dataRef.title}`);
        break;
    }
  };
  
  // 点击其他地方关闭右键菜单
  const closeContextMenu = (event) => {
    if (!event.target.closest('.context-menu') && !event.target.closest('.node-title')) {
      contextMenuVisible.value = false;
    }
  };
  
  onMounted(() => {
    document.addEventListener('click', closeContextMenu);
  });
  
  onUnmounted(() => {
    document.removeEventListener('click', closeContextMenu);
  });
  </script>
  
  <style scoped>
  .tree-menu {
    padding: 16px;
  }
  
  .node-title {
    position: relative;
    display: inline-block;
    padding: 0 4px;
  }
  
  .context-menu {
    border: 1px solid #e8e8e8;
    background: #fff;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    border-radius: 4px;
  }
  
  .context-menu :deep(*) {
    user-select: none;
  }
  
  /* 防止文本选中 */
  .node-title {
    user-select: none;
  }
  </style>