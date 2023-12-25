<template>
    <div class="equipment-detail">
        <h4 class="content-title">
            <img src="../../../../assets/img/user/detail-title.png" alt="" />
            基本信息
        </h4>
        <div class="content-body">
            <a-row>
                <a-col :span="8">
                    <span>设备编号</span>
                    <p>sd23429847</p>
                </a-col>
                <a-col :span="8">
                    <span>风机型号/名称</span>
                    <p>sldkjfsljf</p>
                </a-col>
                <a-col :span="8">
                    <span>制造商</span>
                    <p>sldkjfsljf</p>
                </a-col>
            </a-row>
            <a-row>
                <a-col :span="8">
                    <span>MW类别</span>
                    <p>sd23429847</p>
                </a-col>
                <a-col :span="8">
                    <span>风机类型</span>
                    <p>sldkjfsljf</p>
                </a-col>
                <a-col :span="8">
                    <span>功率调节类型</span>
                    <p>sldkjfsljf</p>
                </a-col>
            </a-row>
            <a-row>
                <a-col :span="8">
                    <span>认证级别</span>
                    <p>
                        <a>xxxxx.xlsx</a>
                    </p>
                </a-col>
                <a-col :span="8">
                    <span>最大工作电流</span>
                    <p>
                        <a>xxxxx.xlsx</a>
                    </p>
                </a-col>
                <a-col :span="8">
                    <span>单价</span>
                    <p>
                        <a>xxxxx.xlsx</a>
                    </p>
                </a-col>
            </a-row>

        </div>
        <h4 class="content-title">
            <img src="../../../../assets/img/user/detail-title.png" alt="" />
            功率曲线（功率P/kW）
        </h4>
        <table-list :isShowPage="false" class="user-table" :loading="loading" :tableData="data"
            :tableColumn="powerDynamicsheader">
        </table-list>
    </div>
</template>

<script setup>
import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import TableList from '../../../../components/tableList/TableList.vue';
const powerDynamicsheader = ref([])
const loading = ref(false)
const data = ref([])

onBeforeMount(() => {
    //console.log('2.组件挂载页面之前执行----onBeforeMount')
})
onMounted(() => {
    //console.log('3.-组件挂载到页面之后执行-------onMounted')
})

// 使用toRefs解构
defineExpose({
})

</script>
<style scoped lang='scss'>
@import '../../../../assets//css/detail.scss';

.equipment-detail {
    background: #fff;
    padding: 24px;
}
</style>