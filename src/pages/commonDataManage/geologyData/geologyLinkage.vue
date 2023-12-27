<template>
    <div class="geology-linkage-components">
        <div class="content-body">
            <a-row>
                <a-col :span="8">
                    <span>数据编号</span>
                    <p>sd23429847</p>
                </a-col>
                <a-col :span="8">
                    <span>所属区域</span>
                    <p>sldkjfsljf</p>
                </a-col>
                <a-col :span="8">
                    <span>数据状态</span>
                    <p>
                        <i class="tag-i-success">已核对</i>
                    </p>
                </a-col>
            </a-row>
            <a-row>
                <a-col :span="8">
                    <span>数据来源</span>
                    <p>sd23429847</p>
                </a-col>
                <a-col :span="8">
                    <span>关联项目数</span>
                    <p>sldkjfsljf</p>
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
        </TableList>
    </div>
</template>
<script setup>
    import { reactive } from 'vue';
    import TableList from '../../../components/tableList/TableList.vue';
    // 表格表头
    const tableColumnLog = [
        {
            title: '关联时间',
            dataIndex: 'value1',
        },
        {
            title: '关联项目编号',
            dataIndex: 'value2',
        },
        {
            title: '关联项目名称',
            dataIndex: 'value3',
        },
        {
            title: '所属客户简称',
            dataIndex: 'value4',
        },
        {
            title: '是否数据上传方',
            dataIndex: 'value5',
        },
    ];
    const tableDataLog = reactive([
        {
            value1: '2023-09-09 20:00:00',
            value2: 'FD348395489',
            value3: 'SDK市XXXX风电场工程',
            value4: '大唐集团',
            value5: '是',
        },
        {
            value1: '2023-09-09 20:00:00',
            value2: 'FD348395489',
            value3: 'SDK市XXXX风电场工程',
            value4: '大唐集团',
            value5: '是',
        },
        {
            value1: '2023-09-09 20:00:00',
            value2: 'FD348395489',
            value3: 'SDK市XXXX风电场工程',
            value4: '大唐集团',
            value5: '是',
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
