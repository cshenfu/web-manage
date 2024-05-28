<template>
    <div class="role-handle-template">
        <div class="role-handle-header">
            <img src="@/assets/img/system/role-icon.png" alt="" />
            <span>角色名称</span>
            <a-input v-model:value="roleName" placeholder="请输入"></a-input>
        </div>
        <div class="role-handle-content">
            <a-radio-group  button-style="solid" v-model:value="activeKey">
                <a-radio-button value="1">菜单权限</a-radio-button>
                <a-radio-button value="2">数据权限</a-radio-button>
                <a-radio-button value="3">关联员工(6)</a-radio-button>
            </a-radio-group>
            <a-tabs v-model:activeKey="activeKey" animated>
                <a-tab-pane key="1" tab="">
                    <menuPermissions></menuPermissions>
                </a-tab-pane>
                <a-tab-pane key="2" tab="">Content of Tab 2</a-tab-pane>
                <a-tab-pane key="3" tab="">Content of Tab 3</a-tab-pane>
            </a-tabs>
        </div>
    </div>
</template>
<script setup>
    import { ref, reactive } from 'vue';
    import menuPermissions from './menuPermissions.vue';
    const activeKey = ref('1');
</script>
<style scoped lang="scss">
    .role-handle-template {
        .role-handle-header {
            display: flex;
            align-items: center;
            margin-bottom: 18px;
            img {
                flex: none;
                width: 32px;
            }
            > span {
                font-size: 16px;
                margin: 0 12px;
            }
            input{
                flex: none;
                width: 200px;
            }
        }
    }
</style>
