<template>
    <div class="role-handle-template">
        <div class="role-handle-header">
            <img src="@/assets/img/system/role-icon.png" alt="" />
            <span>角色名称</span>
            <a-input :bordered="false" :maxlength="20" v-model:value="roleName" placeholder="请输入，最多20个字"></a-input>
        </div>
        <div class="role-handle-content">
            <a-radio-group button-style="solid" v-model:value="activeKey">
                <a-radio-button value="1">菜单权限</a-radio-button>
                <a-radio-button value="2">数据权限</a-radio-button>
                <a-radio-button value="3" v-if="route.query.id">关联员工(6)</a-radio-button>
            </a-radio-group>
            <a-tabs v-model:activeKey="activeKey" animated>
                <a-tab-pane key="1" tab="">
                    <menuPermissions></menuPermissions>
                </a-tab-pane>
                <a-tab-pane key="2" tab="">
                    <dataPermissions></dataPermissions>
                </a-tab-pane>
                <a-tab-pane key="3" tab="">
                    <relevance></relevance>
                </a-tab-pane>
            </a-tabs>
        </div>
    </div>
</template>
<script setup>
    import { ref, reactive } from 'vue';
    import menuPermissions from './menuPermissions.vue';
    import dataPermissions from './dataPermissions.vue';
    import relevance from './relevance.vue';
    import { useRoute } from 'vue-router';
    const activeKey = ref('1');
    const roleName = ref('');
    const route = useRoute();
</script>
<style scoped lang="scss">
    .role-handle-template {
        background-color: #ffffff;
        padding: 24px;
        :deep(.ant-tabs-nav) {
            display: none;
        }
        :deep(.ant-tabs-content-holder) {
            height: calc(100vh - 270px);
        }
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
        .role-handle-content{
            .ant-radio-group{
                margin-bottom: 20px;
            }
        }
    }
</style>
