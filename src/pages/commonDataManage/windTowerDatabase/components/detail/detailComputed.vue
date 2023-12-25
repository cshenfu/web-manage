<template>
    <div class="detail-computed-components">
        <a-button type="primary" ghost>重新计算</a-button>
        <a-table :columns="columns" :pagination="false" :data-source="data">
            <template #bodyCell="{ column, text }">
                <template v-if="column.dataIndex === 'file'"> 文件名称 </template>
            </template>
        </a-table>
        <slideComponents></slideComponents>
        <detailCorrect></detailCorrect>
        <detailRelation></detailRelation>
        <detailExponent></detailExponent>
        <detailStatistics></detailStatistics>
        <detailDensity></detailDensity>
    </div>
</template>
<script setup>
import slideComponents from '../../components/slideComponents.vue';
// 订正
import detailCorrect from '../detail/detailCorrect.vue';
// 相关关系图
import detailRelation from '../detail/detailRelation.vue';
// 风切变指数
import detailExponent from '../detail/detailExponent.vue';
// 风向风能方向统计及玫瑰图
import detailStatistics from '../detail/detailStatistics.vue';
// 风速和风功率密度频率分布
import detailDensity from '../detail/detailDensity.vue';
    const columns = [
        {
            title: '关联数据类型',
            dataIndex: 'name',
        },
        {
            title: '数据编号',
            dataIndex: 'money',
        },
        {
            title: '数据经纬度',
            dataIndex: 'address',
        },
        {
            title: '数据文件',
            dataIndex: 'file',
        },
    ];
    const data = [
        {
            key: '1',
            name: 'John Brown',
            money: '￥300,000.00',
            address: 'New York No. 1 Lake Park',
        },
        {
            key: '2',
            name: 'Jim Green',
            money: '￥1,256,000.00',
            address: 'London No. 1 Lake Park',
        },
        {
            key: '3',
            name: 'Joe Black',
            money: '￥120,000.00',
            address: 'Sidney No. 1 Lake Park',
        },
    ];
</script>
