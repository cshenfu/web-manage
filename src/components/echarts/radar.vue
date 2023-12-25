<template>
    <div :id="id" class="echarts-components"></div>
</template>
<script setup>
    import * as echarts from 'echarts';
    import { onMounted, reactive, ref } from 'vue';
    const props = defineProps({
        id: {
            type: String,
            default: 'id',
        },
    });
    onMounted(() => {
        const chartDom = document.getElementById(props.id);
        const myChart = echarts.init(chartDom);
        let option = ref();
        option = {
            grid: {
                left: 0,
                top: 0
            },
            color: ['#036B64', '#FF8411'],
            legend: {
                show: true,
                left: 'center',
                bottom: 0,
                itemWidth: 14,
                itemHeight: 14,
                textStyle: {
                    padding: 10,
                    lineHeight: 16
                }
            },
            radar: {
                // shape: 'circle',
                indicator: [
                    { name: 'N', max: 25000 },
                    { name: 'NNW', max: 25000 },
                    { name: 'NW', max: 25000 },
                    { name: 'WNW', max: 25000 },
                    { name: 'W', max: 25000 },
                    { name: 'WSW', max: 25000 },
                    { name: 'SW', max: 25000 },
                    { name: 'SSW', max: 25000 },
                    { name: 'S', max: 25000 },
                    { name: 'SSE', max: 25000 },
                    { name: 'SE', max: 25000 },
                    { name: 'ESE', max: 16500 },
                    { name: 'E', max: 16000 },
                    { name: 'ENE', max: 30000 },
                    { name: 'NE', max: 38000 },
                    { name: 'NNE', max: 52000 },
                ],
            },
            series: [
                {
                    name: 'Budget vs spending',
                    type: 'radar',
                    data: [
                        {
                            value: [4200, 3000, 20000, 5000, 20000, 18000],
                            name: '90m风向',
                            symbol: 'none'
                        },
                        {
                            value: [5000, 14000, 28000, 6000, 12000, 21000],
                            name: '90m风能',
                            symbol: 'none'
                        },
                    ],
                },
            ],
        };

        option && myChart.setOption(option);
    });
</script>
<style scoped lang="scss">
    .echarts-components {
        width: 336px;
        height: 368px;
    }
</style>
