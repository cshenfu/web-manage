<template>
    <div class="staff-list-template">
        <div class="fixed-group">
            <a-button type="primary" @click="isEdit = false, isVisibile = true">
                <iconpark-icon name="xinzeng"></iconpark-icon>
                添加部门
            </a-button>
        </div>
        <div class="staff-list-filter">
            <treeCommon></treeCommon>
        </div>
        <div class="staff-list-content">
            <searchBar></searchBar>
            <table-list
                class="staff-table"
                :loading="loading"
                :tableData="dataSource"
                :tableColumn="DEPARTMENT_TABLE_LIST_CLOUMN"
                :page="page"
                @getRowData="getRowData"
                @changePage="changePage"
            >
                <template #provinceName="{ record }">
                    {{ record.provinceName }}
                    <span v-if="record.cityName">/ {{ record.cityName }}</span>
                    <span v-if="record.districtName"> / {{ record.districtName }}</span>
                </template>
                <template #status="{ record }"> </template>
                <template #updateTime="{ record }">
                    {{ dayjs(record.updateTime).format('YYYY-MM-DD HH:mm:ss') }}
                </template>
                <template #operation="{ record }">
                    <div class="operation-btn">
                        <span class="operation-btn-item" @click.stop="edit(record)">编辑</span>
                        <span class="operation-btn-item" @click.stop="del(record)"
                            >删除</span
                        >
                    </div>
                </template>
            </table-list>
        </div>
        <departmentHandle :isVisibile="isVisibile" :isEdit="isEdit" @changeVisibile="isVisibile = false"></departmentHandle>
    </div>
</template>
<script setup>
    import { ref,createVNode } from 'vue';
    import treeCommon from './treeCommon.vue';
    import searchBar from './searchBar.vue';
    import tableList from '@/components/tableList/TableList.vue';
    import departmentHandle from './departmentHandle.vue';
    import { DEPARTMENT_TABLE_LIST_CLOUMN } from './department';
    import dayjs from 'dayjs';
    import { ExclamationCircleOutlined } from '@ant-design/icons-vue';
    import { Modal } from 'ant-design-vue';
    const isEdit = ref(false);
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
    const getRowData = () => {};
    const changePage = (val) => {};
    const addStaff = () => {};
    const edit = (row) => {
        isEdit.value = true;
        isVisibile.value = true;
    }
    const del = (row) => {
        Modal.confirm({
            title: '删除部门',
            icon: createVNode(ExclamationCircleOutlined),
            content: `确定删除该部门及其所有子部门吗？`,
            okText: '删除',
            okType: 'danger',
            cancelText: '取消',
            autoFocusButton: null,
            onOk:() => {
                Modal.warning({
                    title: '删除部门',
                    icon: createVNode(ExclamationCircleOutlined),
                    content: `该部门或其子部门存在员工，不能删除`,
                    okText: '知道了',
                    cancelText: '',
                    cancelType: false,
                    autoFocusButton: null,
                });
            }
        });
    }
</script>
<style scoped lang="scss">
    @import '@/assets/css/fixedGroup.scss';
    .staff-list-template {
        display: flex;
        align-items: stretch;
        .staff-list-filter {
            flex: none;
            width: 220px;
            background-color: #fff;
            padding: 12px 0;
            height: calc(100vh - 120px);
        }
        .staff-list-content {
            padding: 0 24px 0 12px;
            background-color: #fff;
            flex: 1;
            margin-left: 20px;
        }
    }
</style>
