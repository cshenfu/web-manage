<template>
    <div class="equipment-detail">
        <h4 class="content-title">
            <img src="@/assets/img/user/detail-title.png" alt="" />
            基本信息
        </h4>
        <div class="content-body">
            <a-row>
                <a-col :span="8">
                    <span>组件编号</span>
                    <p>{{devicePowerInfo?.deviceCode}}</p>
                </a-col>
                <a-col :span="8">
                    <span>组件型号</span>
                    <p>{{devicePowerInfo?.deviceModel}}</p>
                </a-col>
                <a-col :span="8">
                    <span>制造商</span>
                    <p>{{devicePowerInfo?.manufacturer}}</p>
                </a-col>
            </a-row>
            <a-row>
                <a-col :span="8">
                    <span>价格</span>
                    <p>{{devicePowerInfo?.deviceCapacity}}</p>
                </a-col>
                <a-col :span="8">
                    <span>组件类型</span>
                    <p v-if="devicePowerInfo">
                        {{ getDeviceType[devicePowerInfo.deviceType] }}
                    </p>
                </a-col>
                <a-col :span="8">
                    <span>组件容量</span>
                    <p v-if="devicePowerInfo">
                        {{devicePowerInfo.powerType}}
                    </p>
                </a-col>
            </a-row>
        </div>
        <div class="impeller-content">
            <h4 class="content-title">
                <img src="@/assets/img/user/detail-title.png" alt="" />
                组件结构图
            </h4>
            <a-image
                    v-for="(item,index) in componentStructureData"
                    :key="index"
                    :width="50"
                    :height="50"
                    :src="item"
                />
        </div>
        <div class="impeller-content">
            <h4 class="content-title">
                <img src="@/assets/img/user/detail-title.png" alt="" />
                特性曲线图
            </h4>
            <a-image
                    v-for="(item,index) in characteristicCurveData"
                    :key="index"
                    :width="50"
                    :height="50"
                    :src="item"
                />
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
                性能参数
            </h4>
            <table-list
                :isShowPage="false"
                bordered
                class="user-table"
                :loading="loading"
                :tableData="performanceData"
                :tableColumn="PERFORMANCE_PARAMETER_TABLE_LIST_CLOUMN"
            >
            </table-list>
        </div>
        <div class="impeller-content">
            <h4 class="content-title">
                <img src="@/assets/img/user/detail-title.png" alt="" />
                温度系数
            </h4>
            <table-list
                :isShowPage="false"
                bordered
                class="user-table"
                :loading="loading"
                :tableData="temperatureData"
                :tableColumn="TEMPERATURE_COEFFICIENT_TABLE_LIST_CLOUMN"
            >
            </table-list>
        </div>
        <div class="impeller-content">
            <h4 class="content-title">
                <img src="@/assets/img/user/detail-title.png" alt="" />
                工作参数
            </h4>
            <table-list
                :isShowPage="false"
                bordered
                class="user-table"
                :loading="loading"
                :tableData="workingData"
                :tableColumn="WORKING_CONDITION_TABLE_LIST_CLOUMN"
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
    import LogEle from './components/Log.vue';
    import {
        GENERAL_TABLE_LIST_CLOUMN,
        PERFORMANCE_PARAMETER_TABLE_LIST_CLOUMN,
        TEMPERATURE_COEFFICIENT_TABLE_LIST_CLOUMN,
        WORKING_CONDITION_TABLE_LIST_CLOUMN
    } from './photovoltaicEquipment';
    import {getwindPowerDetail} from '@/api/modules/windPower.js';
    const route = useRoute();
    const loading = ref(false);
    const devicePowerInfo = ref(null);
    const getDeviceType = {
        1: '直驱',
        2: '双馈',
        3: '中速永磁'
    }
    // 组件结构图
    const componentStructureData = ref([]);
    // 特性曲线图
    const characteristicCurveData = ref([]);
    // 常规参数
    const generalData = ref([]);
    // 性能参数
    const performanceData = ref([]);
    // 温度系数
    const temperatureData = ref([]);
    // 工作参数
    const workingData = ref([]);
    const data = ref([
        {
            name: '2m/s',
            value: '3',
            Ct: 3,
        },
        {
            name: '2.5m/s',
            value: '4',
            Ct: 4,
        },
        {
            name: '3m/s',
            value: '5',
            Ct: 5,
        },
        // {
        //     name: '3.5m/s',
        //     value: '6',
        //     Ct: 6
        // },
        // {
        //     name: '4m/s',
        //     value: '7',
        //     Ct: 7
        // },
        // {
        //     name: '4.5m/s',
        //     value: '7',
        //     Ct: 7
        // },
        // {
        //     name: '4.5m/s',
        //     value: '8',
        //     Ct: 8
        // },
        // {
        //     name: '5m/s',
        //     value: '9',
        //     Ct: 9
        // }, {
        //     name: '5.5m/s',
        //     value: '10',
        //     Ct: 10
        // }, {
        //     name: '6m/s',
        //     value: '11',
        //     Ct: 11
        // },
        // {
        //     name: '6.5m/s',
        //     value: '12',
        //     Ct: 12
        // },

        // {
        //     name: '7m/s',
        //     value: '13',
        //     Ct: 13
        // },
        // {
        //     name: '7.5m/s',
        //     value: '14',
        //     Ct: 14
        // },
        // {
        //     name: '8m/s',
        //     value: '15',
        //     Ct: 15
        // },
        // {
        //     name: '9m/s',
        //     value: '116',
        //     Ct: 17
        // },
        // {
        //     name: '9m/s',
        //     value: '116',
        //     Ct: 17
        // } ,{
        //     name: '9m/s',
        //     value: '116',
        //     Ct: 17
        // } ,{
        //     name: '9m/s',
        //     value: '116',
        //     Ct: 17
        // } ,{
        //     name: '9m/s',
        //     value: '116',
        //     Ct: 17
        // } ,{
        //     name: '9m/s',
        //     value: '116',
        //     Ct: 17
        // } ,{
        //     name: '9m/s',
        //     value: '116',
        //     Ct: 17
        // },
        // {
        //     name: '9m/s',
        //     value: '116',
        //     Ct: 17
        // },
        // {
        //     name: '9m/s',
        //     value: '116',
        //     Ct: 17
        // }
    ]);
    const powerData = ref([]);
    const chunkArray = (arr, chunkSize) => {
        return arr.reduce((acc, _, i) => {
            if (i % chunkSize === 0) acc.push([]);
            acc[acc.length - 1].push(_);
            return acc;
        }, []);
    };
    powerData.value = chunkArray(data.value, 11);
    // 组件信息
    const generatorData = ref([]);
    onBeforeMount(() => {
    });
    onMounted(() => {
        if (route.query.id) {
            getDetailInfo();     
        }
    });
    const getDetailInfo = () => {
        getwindPowerDetail(route.query.id).then(res => {
            if (res.code == 200) {
                devicePowerInfo.value = res.data;
                generatorData.value = [{
                    deviceModel: res.data.deviceModel,
                    ratedPower: res.data.ratedPower,
                    ratedVoltage: res.data.ratedVoltage,
                    ratedFrequency: res.data.ratedFrequency,
                }];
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
