<template>
    <!-- 风切变指数 -->
    <a-table
        class="exponent-table"
        :columns="columns"
        :data-source="data"
        :pagination="false"
        bordered
        size="middle"
    />
    <lineCharts></lineCharts>
</template>
<script setup>
    import lineCharts from '../../../../../components/echarts/line.vue';
    const columns = [
        {
            title: '',
            dataIndex: 'name',
            key: 'name',
            align: 'center',
            children: [
                {
                    title: '',
                    dataIndex: 'age',
                    key: 'age',
                    align: 'center',
                    children: [
                        {
                            title: '高度',
                            dataIndex: 'age',
                            key: 'age',
                            align: 'center',
                        },
                    ],
                },
            ],
        },
        {
            title: '理论个数',
            align: 'center',
            children: [
                {
                    title: 300,
                    dataIndex: 'age',
                    key: 'age',
                    align: 'center',
                    children: [
                        {
                            title: '80',
                            dataIndex: 'age',
                            key: 'age',
                            align: 'center',
                        },
                    ],
                },
            ],
        },
        {
            title: '实测个数',
            align: 'center',
            children: [
                {
                    title: 300,
                    dataIndex: 'age',
                    key: 'age',
                    align: 'center',
                    children: [
                        {
                            title: '80',
                            dataIndex: 'age',
                            key: 'age',
                            align: 'center',
                        },
                    ],
                },
            ],
        },
        {
            title: '缺测数据',
            align: 'center',
            children: [
                {
                    title: 300,
                    dataIndex: 'age',
                    key: 'age',
                    align: 'center',
                    children: [
                        {
                            title: '80',
                            dataIndex: 'age',
                            key: 'age',
                            align: 'center',
                        },
                    ],
                },
            ],
        },
        {
            title: '不合理个数',
            align: 'center',
            children: [
                {
                    title: 300,
                    dataIndex: 'age',
                    key: 'age',
                    align: 'center',
                    children: [
                        {
                            title: '80',
                            dataIndex: 'age',
                            key: 'age',
                            align: 'center',
                        },
                    ],
                },
            ],
        },
        {
            title: '有效数据完整率（%）',
            align: 'center',
            children: [
                {
                    title: 300,
                    dataIndex: 'age',
                    key: 'age',
                    align: 'center',
                    children: [
                        {
                            title: '综合风切变',
                            dataIndex: 'custom',
                            key: 'custom',
                            align: 'center',
                            colSpan: 1,
                            customCell: (_, index) => {
                                // console.log(index);
                                // console.log(_);
                                if (index === 0) {
                                    return {
                                        rowSpan: data.length,
                                    };
                                } else {
                                    return {
                                        rowSpan: 0,
                                    };
                                }
                            },
                        },
                    ],
                },
            ],
        },
    ];
    const data = [...Array(12)].map((_, i) => ({
        key: i,
        name: i + 1 + '月',
        age: i + 1,
        street: 'Lake Park',
        building: 'C',
        number: 2035,
        companyAddress: 'Lake Street 42',
        companyName: 'SoftLake Co',
        gender: 'M',
        custom: 111,
    }));
</script>
<style scoped lang="scss">
    .exponent-table {
        margin-top: 20px;
    }
</style>
