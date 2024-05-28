<template>
    <div class="role-list-template">
        <div class="fixed-group">
            <a-button type="primary" @click="goHandle()">
                <iconpark-icon name="xinzeng"></iconpark-icon>
                添加角色
            </a-button>
        </div>
        <div class="role-list-content">
            <searchBar></searchBar>
            <table-list
                class="role-table"
                :loading="loading"
                :tableData="dataSource"
                :tableColumn="ROLE_TABLE_LIST_CLOUMN"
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
    </div>
</template>
<script setup>
    import { ref,createVNode } from 'vue';
    import searchBar from './searchBar.vue';
    import tableList from '@/components/tableList/TableList.vue';
    import roleHandle from './roleHandle.vue';
    import { ROLE_TABLE_LIST_CLOUMN } from './role';
    import dayjs from 'dayjs';
    import { ExclamationCircleOutlined } from '@ant-design/icons-vue';
    import { Modal } from 'ant-design-vue';
    import { useRouter } from 'vue-router';
    const router = useRouter();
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
        router.push({
            path: '/roleManage/handle',
            query: {
                id: row.id
            }
        })
    }
    const del = (row) => {
        Modal.confirm({
            title: '删除角色',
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
    const goHandle = () => {
        router.push({
            path: '/roleManage/handle',
        })
    }
</script>
<style scoped lang="scss">
    @import '@/assets/css/fixedGroup.scss';
    .role-list-template {
        display: flex;
        align-items: stretch;
        height: calc(100vh - 120px);
        .role-list-content {
            padding: 0 12px;
            background-color: #fff;
            flex: 1;
            margin-left: 20px;
        }
    }
</style>
