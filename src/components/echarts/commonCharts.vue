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
            xAxis: {
                type: 'category',
                data: ['2', '4', '6', '8', '10', '12', '14','2', '4', '6', '8', '10', '12', '14'],
            },
            yAxis: {
                type: 'value',
            },
            series: [
                {
                    data: [150, 230, 224, 218, 135, 147, 260,150, 230, 224, 218, 135, 147, 260],
                    type: 'bar',
                },
                {
                    data: [150, 230, 224, 218, 135, 147, 260,150, 230, 224, 218, 135, 147, 260],
                    type: 'line',
                },
                {
                    data: [159, 242, 246, 240, 175, 169, 282,151, 228, 234, 198, 155, 167, 260],
                    type: 'line',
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
