<template>
    <div class="relevance-template">
        <a-button class="add-button-absolute" type="primary" @click="isVisibile = true">添加关联</a-button>
        <table-list
            class="staff-table"
            :loading="loading"
            :tableData="dataSource"
            :tableColumn="RELEVANCE_TABLE_LIST_CLOUMN"
            :page="page"
            @getRowData="getRowData"
            @changePage="changePage"
        >
            <template #role="{ record }">
                <a-tag color="orange">超级管理员</a-tag>
            </template>
            <template #operation="{ record }">
                <div class="operation-btn">
                    <span class="operation-btn-item" @click.stop="del(record)">移除</span>
                </div>
            </template>
        </table-list>
        <relevanceHandle :isVisibile="isVisibile" @changeVisibile="isVisibile = false"></relevanceHandle>
    </div>
</template>
<script setup>
    import tableList from '@/components/tableList/TableList.vue';
    import { ExclamationCircleOutlined } from '@ant-design/icons-vue';
    import { RELEVANCE_TABLE_LIST_CLOUMN } from './role';
    import relevanceHandle from './relevanceHandle.vue';
    import { ref, createVNode } from 'vue';
    import { Modal } from 'ant-design-vue';
    const isVisibile = ref(false);
    const page = ref({
        current: 1,
        size: 10,
        total: 0,
    });
    const loading = ref(false);
    const dataSource = ref([
        {
            name: '王小二',
            phone: 110,
        },
    ]);
    // 移除
    const del = (row) => {
        Modal.confirm({
            title: '移除',
            icon: createVNode(ExclamationCircleOutlined),
            content: `确定将【消息】移除【角色】角色吗？`,
        });
    }
</script>
<style scoped lang="scss">
.relevance-template{
    position: relative;
    .add-button-absolute{
        position: absolute;
        top: -50px;
        right: 0px;
        z-index: 99;
    }
}
</style>
