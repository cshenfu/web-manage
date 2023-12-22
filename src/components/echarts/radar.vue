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
            radar: {
                // shape: 'circle',
                indicator: [
                    { name: 'a', max: 25000 },
                    { name: 'b', max: 25000 },
                    { name: 'c', max: 25000 },
                    { name: 'd', max: 25000 },
                    { name: 'e', max: 25000 },
                    { name: 'f', max: 25000 },
                    { name: 'g', max: 25000 },
                    { name: 'h', max: 25000 },
                    { name: 'i', max: 25000 },
                    { name: 'j', max: 25000 },
                    { name: 'k', max: 25000 },
                    { name: 'l', max: 16500 },
                    { name: 'm', max: 16000 },
                    { name: 'n', max: 30000 },
                    { name: 'o', max: 38000 },
                    { name: 'p', max: 52000 },
                ],
            },
            series: [
                {
                    name: 'Budget vs spending',
                    type: 'radar',
                    data: [
                        {
                            value: [4200, 3000, 20000, 5000, 20000, 18000],
                            name: 'a',
                        },
                        {
                            value: [5000, 14000, 28000, 6000, 12000, 21000],
                            name: 'd',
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
        width: 500px;
        height: 300px;
    }
</style>
