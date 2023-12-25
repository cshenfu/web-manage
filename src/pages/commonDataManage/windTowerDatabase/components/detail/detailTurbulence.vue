<template>
    <!-- 湍流强度 -->
    <h4 class="table-title">测风塔各高度湍流强度</h4>
    <a-table class="custom-table" :columns="columns" :data-source="data" :pagination="false" bordered size="middle" />
    <h4 class="table-title">测风塔 90m 高度湍流强度图</h4>
    <lineEle :id="'turbulence'"></lineEle>
</template>
<script setup>
    import lineEle from '../../../../../components/echarts/line.vue';
    const columns = [
        {
            title: '',
            dataIndex: 'name',
            key: 'name',
            align: 'center',
        },
        {
            title: '90m',
            dataIndex: 'street',
            key: 'street',
            align: 'center',
        },
        {
            title: '80m',
            dataIndex: 'building',
            key: 'building',
            align: 'center',
        },{
            title: '60m',
            dataIndex: 'number',
            key: 'number',
            align: 'center',
        },{
            title: '30m',
            dataIndex: 'companyName',
            key: 'companyName',
            align: 'center',
        },{
            title: '10m',
            dataIndex: 'companyAddress',
            key: 'companyAddress',
            align: 'center',
        },
    ];
    const data = [...Array(6)].map((_, i) => ({
        key: i,
        name: '平均值',
        age: '平均值',
        street: 'Lake Park',
        building: 'C',
        number: 2035,
        companyAddress: 'Lake Street 42',
        companyName: 'SoftLake Co',
        gender: 'M',
    }));
</script>
<style scoped lang="scss">
@import '../../css/title.scss';
</style>
