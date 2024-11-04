<template>
    <div class="equipment-detail">
        <h4 class="content-title">
            <img src="@/assets/img/user/detail-title.png" alt="" />
            基本信息
        </h4>
        <div class="content-body">
            <a-row>
                <a-col :span="8">
                    <span>逆变器设备编号</span>
                    <p>{{devicePowerInfo?.deviceCode}}</p>
                </a-col>
                <a-col :span="8">
                    <span>逆变器型号</span>
                    <p>{{devicePowerInfo?.deviceModel}}</p>
                </a-col>
                <a-col :span="8">
                    <span>制造商</span>
                    <p>{{devicePowerInfo?.manufacturer}}</p>
                </a-col>
            </a-row>
            <a-row>
                <a-col :span="8">
                    <span>价格（元/kW）</span>
                    <p>{{devicePowerInfo?.deviceCapacity}}</p>
                </a-col>
                <a-col :span="8">
                    <span>设备类型</span>
                    <p v-if="devicePowerInfo">
                        {{ getDeviceType[devicePowerInfo.deviceType] }}
                    </p>
                </a-col>
                <a-col :span="8">
                    <span>设备容量（kW）</span>
                    <p v-if="devicePowerInfo">
                        {{devicePowerInfo.powerType}}
                    </p>
                </a-col>
            </a-row>
        </div>
        <div class="impeller-content">
            <h4 class="content-title">
                <img src="@/assets/img/user/detail-title.png" alt="" />
                功率
            </h4>
            <table-list
                :isShowPage="false"
                bordered
                class="user-table"
                :loading="loading"
                :tableData="powerData"
                :tableColumn="POWER_DETAIL_TABLE_LIST_CLOUMN"
            >
            </table-list>
        </div>
        <div class="impeller-content">
            <h4 class="content-title">
                <img src="@/assets/img/user/detail-title.png" alt="" />
                输入参数
            </h4>
            <table-list
                :isShowPage="false"
                bordered
                class="user-table"
                :loading="loading"
                :tableData="inputData"
                :tableColumn="INPUT_PARAMETER_TABLE_LIST_CLOUMN"
            >
            </table-list>
        </div>
        <div class="impeller-content">
            <h4 class="content-title">
                <img src="@/assets/img/user/detail-title.png" alt="" />
                输出参数
            </h4>
            <table-list
                :isShowPage="false"
                bordered
                class="user-table"
                :loading="loading"
                :tableData="outData"
                :tableColumn="OUTPUT_PARAMETER_TABLE_LIST_CLOUMN"
            >
            </table-list>
        </div>
        <div class="impeller-content">
            <h4 class="content-title">
                <img src="@/assets/img/user/detail-title.png" alt="" />
                常规参数
            </h4>
            <table-list
                :isShowPage="false"
                bordered
                class="user-table"
                :loading="loading"
                :tableData="generalData"
                :tableColumn="GENERAL_TABLE_LIST_CLOUMN"
            >
            </table-list>
        </div>
        <div class="impeller-content">
            <h4 class="content-title">
                <img src="@/assets/img/user/detail-title.png" alt="" />
                主要日志
            </h4>
            <LogEle></LogEle>
        </div>
    </div>
</template>

<script setup>
    import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
    import { useRoute, useRouter } from 'vue-router';
    import TableList from '@/components/tableList/TableList.vue';
    import LogEle from './Log/Log.vue';
    import {
        POWER_DETAIL_TABLE_LIST_CLOUMN,
        INPUT_PARAMETER_TABLE_LIST_CLOUMN,
        OUTPUT_PARAMETER_TABLE_LIST_CLOUMN,
        GENERAL_TABLE_LIST_CLOUMN,
    } from './inverter';
    import {getwindPowerDetail} from '@/api/modules/windPower.js';
    const route = useRoute();
    // 功率
    const powerData = ref([]);
    // 输入参数
    const inputData = ref([]);
    // 输出参数
    const outData = ref([]);
    // 常规参数
    const generalData = ref([]);
    const loading = ref(false);
    const devicePowerInfo = ref(null);
    const getDeviceType = {
        1: '直驱',
        2: '双馈',
        3: '中速永磁'
    }

    onBeforeMount(() => {
        //console.log('2.组件挂载页面之前执行----onBeforeMount')
    });
    onMounted(() => {
        if (route.query.id) {
            getDetailInfo();     
        }
        //console.log('3.-组件挂载到页面之后执行-------onMounted')
    });
    const getDetailInfo = () => {
        getwindPowerDetail(route.query.id).then(res => {
            if (res.code == 200) {
                devicePowerInfo.value = res.data;
            }
        })
    }

    // 使用toRefs解构
    defineExpose({});
</script>
<style scoped lang="scss">
    @import '@/assets/css/detail.scss';
    @import '@/assets/css/tabs.scss';

    .equipment-detail {
        height: calc(100vh - 105px);
        overflow-y: auto;
        background: #fff;
        padding: 24px;

        .self-table-list {
            margin-bottom: 20px;

            .self-table-column {
                // width: 109px;
                height: 40px;
                text-align: center;
                line-height: 40px;
                border: 1px solid #e4e6ee;
                font-size: 12px;
                // font-weight: bold;
                color: #363b4d;

                &:nth-child(2n) {
                    border-top: none;
                    border-bottom: none;
                }
            }

            .list-item-content {
                .self-table-column {
                    // border-left:none ;
                    border-right: none;

                    &:first-child,
                    &:nth-child(n) {
                        border-left: none;
                        border-right: 1px solid #e4e6ee;
                    }

                    &:first-child {
                        background: #fafafa;
                        font-weight: bold;
                    }
                }
            }
        }
        .toer-info{
            margin-bottom: 12px;
        }

        .impeller-content {
            margin-top: 24px;
        }

        .has-bg {
            background: #fafafa;
            font-weight: bold;
        }
    }
</style>
