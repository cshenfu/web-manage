<template>
    <!-- 测风塔各高度之间相关关系图 -->
    <h4 class="table-title"> 测风塔各高度之间相关关系图</h4>
    <div class="flex-content">
        <a-row>
            <template v-for="item in 4">
            <a-col :span="12">
                <scatter :id="item"></scatter>
            </a-col>
        </template>
        </a-row>
    </div>
</template>
<style scoped lang="scss">
    @import '../../css/title.scss';
    .flex-content {
        display: flex;
        flex-wrap: wrap;
    }
</style>
<script setup>
    import scatter from '../../../../../components/echarts/scatter.vue';
</script>
