<template>
    <div class="geology-linkage-components">
        <div class="content-body">
            <a-row>
                <a-col :span="8">
                    <span>数据编号</span>
                    <p>{{params.geologyCode}}</p>
                </a-col>
                <a-col :span="8">
                    <span>所属区域</span>
                    <p>{{params.address}}</p>
                </a-col>
                <a-col :span="8">
                    <span>数据状态</span>
                    <p>
                        <i v-if="params.status" class="tag-i-success">
                            {{ params.status == 1 ? '系统解析' : '已核对' }}
                        </i>
                    </p>
                </a-col>
            </a-row>
            <a-row>
                <a-col :span="8">
                    <span>数据来源</span>
                    <p>{{params.source}}</p>
                </a-col>
                <a-col :span="8">
                    <span>关联项目数</span>
                    <p>{{params.progressNumber}}</p>
                </a-col>
            </a-row>
        </div>
        <TableList
            @changePage="tableLogChangePage"
            class="table-common table-account"
            :page="tablePageLog"
            :tableData="tableDataLog"
            :tableColumn="tableColumnLog"
        >
        <template #dataOwner="{record}">
            {{ record.dataOwner == 1 ? '是' : '否' }}
        </template>
        </TableList>
    </div>
</template>
<script setup>
    import { reactive, onMounted } from 'vue';
    import TableList from '../../../components/tableList/TableList.vue';
    onMounted(() => {
        if (sessionStorage.getItem('linkProgressInfo')) {
            const data = JSON.parse(sessionStorage.getItem('linkProgressInfo'));
        }
    })
    // 关联信息
    const params = {
        geologyCode: 23423432,
        address: 'address',
        status: '状态',
        source: 1,
        progressNumber: 23,

    }
    // 表格表头
    const tableColumnLog = [
        {
            title: '关联时间',
            dataIndex: 'rleaTime',
        },
        {
            title: '关联项目编号',
            dataIndex: 'projectCode',
        },
        {
            title: '关联项目名称',
            dataIndex: 'projectName',
        },
        {
            title: '所属客户简称',
            dataIndex: 'customerName',
        },
        {
            title: '是否数据上传方',
            scopedSlots: 'dataOwner',
        },
    ];
    const tableDataLog = reactive([
        {
            rleaTime: '2023-09-09 20:00:00',
            projectCode: 'FD348395489',
            projectName: 'SDK市XXXX风电场工程',
            customerName: '大唐集团',
            dataOwner: 0,
        },
    ]);
    // 表格页码信息
    const tablePageLog = reactive({
        current: 1,
        size: 10,
        totalNum: 3,
    });
</script>
<style scoped lang="scss">
    @import '../../../assets/css/detail.scss';
    .geology-linkage-components {
        background: #ffffff;
        padding: 24px;
        .tag-i-success {
            display: inline-block;
            width: 52px;
            height: 22px;
            background: #d9f2d0;
            border-radius: 2px;
            text-align: center;
            line-height: 22px;
            color: #50b72a;
            font-size: 12px;
        }
    }
</style>
