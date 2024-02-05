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
        <a-row v-for="(item, index) in powerData" :key="index" class="self-table-list">
            <a-col :span="2">
                <div class="self-table-column has-bg">风速</div>
                <div class="self-table-column has-bg">功率KW</div>
                <div class="self-table-column has-bg">Ct</div>
            </a-col>
            <a-col :span="2" v-for="m in item" :key="m.name" class="list-item-content">
                <div class="self-table-column">{{ m.name }}</div>
                <div class="self-table-column">{{ m.value }}</div>
                <div class="self-table-column">{{ m.Ct }}</div>
            </a-col>
        </a-row>
        <a-row>
            <a-col :span="9">
                <lineCharts
                    id="powerFirst"
                    :colorRange="['#036B64']"
                    :isSHowLegend="false"
                    :xAxis="xAxis"
                    :yAxis="yAxis"
                    :series="series"
                    :title="title"
                    :dataset="dataset['first']"
                ></lineCharts>
            </a-col>
            <a-col :span="12">
                <lineCharts
                    id="powerSecond"
                    :colorRange="['#4B74FE']"
                    :isSHowLegend="false"
                    :xAxis="xAxis"
                    :yAxis="yAxisCt"
                    :series="series"
                    :title="titleCt"
                    :dataset="dataset['second']"
                ></lineCharts>
            </a-col>
        </a-row>
        <div class="impeller-content">
            <h4 class="content-title">
                <img src="../../../../assets/img/user/detail-title.png" alt="" />
                叶轮信息
            </h4>
            <table-list
                :isShowPage="false"
                bordered
                class="user-table"
                :loading="loading"
                :tableData="impellerData"
                :tableColumn="IMPELLER_INFORMATION_TABLE_LIST_CLOUMN"
            >
            </table-list>
        </div>
        <div class="impeller-content">
            <h4 class="content-title">
                <img src="../../../../assets/img/user/detail-title.png" alt="" />
                发电机信息
            </h4>
            <table-list
                :isShowPage="false"
                bordered
                class="user-table"
                :loading="loading"
                :tableData="generatorData"
                :tableColumn="GENERATOR_INFORMATION_TABLE_LIST_CLOUMN"
            >
            </table-list>
        </div>
        <div class="impeller-content">
            <h4 class="content-title">
                <img src="../../../../assets/img/user/detail-title.png" alt="" />
                温度信息
            </h4>
            <table-list
                :isShowPage="false"
                bordered
                class="user-table"
                :loading="loading"
                :tableData="temperatureData"
                :tableColumn="TEMPERATURE_TABLE_LIST_CLOUMN"
            >
            </table-list>
        </div>
        <!-- <div class="impeller-content">
            <h4 class="content-title">
                <img src="../../../../assets/img/user/detail-title.png" alt="" />
                重量信息
            </h4>
            <table-list
                :isShowPage="false"
                bordered
                class="user-table"
                :loading="loading"
                :tableData="weightData"
                :tableColumn="WEIGHT_INFORMATION_TABLE_LIST_CLOUMN"
            >
            </table-list>
        </div> -->
        <div class="impeller-content">
            <h4 class="content-title">
                <img src="../../../../assets/img/user/detail-title.png" alt="" />
                塔筒信息
            </h4>
            <div class="user-tabs" style="margin-bottom: 12px;">
                <ul class="user-tabs-ul">
                    <li
                        class="user-tabs-li"
                        @click="chooseTabs(1,'towerInfo')"
                        :class="activeKeyTowerInfo == 1 ? 'active' : ''"
                        >110m</li
                    >
                    <li
                        class="user-tabs-li"
                        @click="chooseTabs(2,'towerInfo')"
                        :class="activeKeyTowerInfo == 2 ? 'active' : ''"
                        >120m(空)</li
                    >
                    <li
                        class="user-tabs-li"
                        @click="chooseTabs(3,'towerInfo')"
                        :class="activeKeyTowerInfo == 3 ? 'active' : ''"
                        >130m(空)</li
                    >
                    <li
                        class="user-tabs-li"
                        @click="chooseTabs(4,'towerInfo')"
                        :class="activeKeyTowerInfo == 4 ? 'active' : ''"
                        >140m</li
                    >
                    <li
                        class="user-tabs-li"
                        @click="chooseTabs(5,'towerInfo')"
                        :class="activeKeyTowerInfo == 5 ? 'active' : ''"
                        >150m(空)</li
                    >
                    <li
                        class="user-tabs-li"
                        @click="chooseTabs(6,'towerInfo')"
                        :class="activeKeyTowerInfo == 6 ? 'active' : ''"
                        >160m(空)</li
                    >
                </ul>
            </div>
            <div class="toer-info">{{ towerData.quote }}</div>
            <table-list
                :isShowPage="false"
                bordered
                class="user-table"
                :loading="loading"
                :tableData="towerData.data"
                :tableColumn="TOWER_INFORMATION_TABLE_LIST_CLOUMN"
            >
            </table-list>
        </div>
        <div class="impeller-content">
            <h4 class="content-title">
                <img src="../../../../assets/img/user/detail-title.png" alt="" />
                塔架底部荷载标准值
            </h4>
            <div class="user-tabs" style="margin-bottom: 12px;">
                <ul class="user-tabs-ul">
                    <li
                        class="user-tabs-li"
                        @click="chooseTabs(1)"
                        :class="activeKey == 1 ? 'active' : ''"
                        >110m</li
                    >
                    <li
                        class="user-tabs-li"
                        @click="chooseTabs(2)"
                        :class="activeKey == 2 ? 'active' : ''"
                        >120m(空)</li
                    >
                    <li
                        class="user-tabs-li"
                        @click="chooseTabs(3)"
                        :class="activeKey == 3 ? 'active' : ''"
                        >130m(空)</li
                    >
                    <li
                        class="user-tabs-li"
                        @click="chooseTabs(4)"
                        :class="activeKey == 4 ? 'active' : ''"
                        >140m</li
                    >
                    <li
                        class="user-tabs-li"
                        @click="chooseTabs(5)"
                        :class="activeKey == 5 ? 'active' : ''"
                        >150m(空)</li
                    >
                    <li
                        class="user-tabs-li"
                        @click="chooseTabs(6)"
                        :class="activeKey == 6 ? 'active' : ''"
                        >160m(空)</li
                    >
                </ul>
            </div>
            <div class="toer-info">{{ standardObjData.quote }}</div>
            <a-row class="self-table-list">
                <a-col :span="3">
                    <div class="self-table-column has-bg">工况名称</div>
                    <div class="self-table-column has-bg">正常运行荷载工况</div>
                    <div class="self-table-column has-bg">极端荷载工况</div>
                    <div class="self-table-column has-bg">多遇地震工况</div>
                    <div class="self-table-column has-bg">罕遇地震工况</div>
                    <div class="self-table-column has-bg">疲劳荷载工况(上限)</div>
                    <div class="self-table-column has-bg">疲劳荷载工况(下限)</div>
                </a-col>
                <a-col :span="2" v-for="m in standardData" :key="m.name" class="list-item-content">
                    <div class="self-table-column">{{ m.name }}</div>
                    <div class="self-table-column">{{ m.value }}</div>
                    <div class="self-table-column">{{ m.value2 }}</div>
                    <div class="self-table-column">{{ m.value3 }}</div>
                    <div class="self-table-column">{{ m.value4 }}</div>
                    <div class="self-table-column">{{ m.value5 }}</div>
                    <div class="self-table-column">{{ m.value6 }}</div>
                </a-col>
            </a-row>
        </div>
        <div class="impeller-content">
            <h4 class="content-title">
                <img src="../../../../assets/img/user/detail-title.png" alt="" />
                主要日志
            </h4>
            <LogEle></LogEle>
        </div>
    </div>
</template>

<script setup>
    import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
    import { useRoute, useRouter } from 'vue-router';
    import lineCharts from '../../../../components/echarts/line.vue';
    import TableList from '../../../../components/tableList/TableList.vue';
    import LogEle from './Log/Log.vue';
    import {
        IMPELLER_INFORMATION_TABLE_LIST_CLOUMN,
        GENERATOR_INFORMATION_TABLE_LIST_CLOUMN,
        TEMPERATURE_TABLE_LIST_CLOUMN,
        WEIGHT_INFORMATION_TABLE_LIST_CLOUMN,
        TOWER_INFORMATION_TABLE_LIST_CLOUMN,
    } from '../windPowerEquipment';
    const powerDynamicsheader = ref([]);
    const loading = ref(false);
    const activeKeyTowerInfo = ref(1);
    const activeKey = ref(1);
    const chooseTabs = (index,type) => {
        type == 'towerInfo' ? activeKeyTowerInfo.value = index :
        activeKey.value = index;
    }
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
    const title = ref({
        show: true,
        text: '风功率密度曲线',
        left: 'center', // 或者 'right'
        bottom: '0', // 设置一个较大的值，确保标题出现在图表的上边界之
        textStyle: {
            fontSize: 12,
            fontWeight: 'bolder',
            color: '#363B4D',
        },
    });
    const titleCt = ref({
        show: true,
        text: '风功率密度曲线',
        left: 'center', // 或者 'right'
        bottom: '0', // 设置一个较大的值，确保标题出现在图表的上边界之
        textStyle: {
            fontSize: 12,
            fontWeight: 'bolder',
            color: '#363B4D',
        },
    });
    const xAxis = ref([
        {
            type: 'category',
            name: '风速（m/s）',
            nameLocation: 'center',
            nameTextStyle: {
                fontSize: '12px',
                fontWeight: 500,
                color: ' #7C8294',
                padding: [20, 0, 0, 340],
            },
        },
    ]);
    const yAxis = ref([
        {
            type: 'value',
            name: '功率（动态）KW',
            nameLocation: 'end',
            nameGap: 30,
            nameTextStyle: {
                fontSize: '12px',
                fontWeight: 500,
                color: ' #7C8294',
            },
            splitLine: {
                lineStyle: {
                    width: 1,
                    type: 'solid',
                    color: '#7C8294',
                },
            },
        },
    ]);

    const yAxisCt = ref([
        {
            type: 'value',
            name: 'Ct',
            nameLocation: 'end',
            nameGap: 30,
            nameTextStyle: {
                fontSize: '12px',
                fontWeight: 500,
                color: ' #7C8294',
            },
            splitLine: {
                lineStyle: {
                    width: 1,
                    type: 'solid',
                    color: '',
                },
            },
        },
    ]);
    const series = ref([
        {
            type: 'line',
            symbol: 'rect',
            name: '风速',
            emphasis: {
                focus: 'series',
            },
            encode: {
                y: 'reportDataNum',
            },
        },
    ]);
    const dataset = ref({
        first: {
            source: [
                {
                    reportDataNum: '150',
                    reportOrgNum: '10',
                    a: 2,
                },
                {
                    reportDataNum: '239',
                    reportOrgNum: '20',
                    a: 4,
                },
                {
                    reportDataNum: '220',
                    reportOrgNum: '100',
                    a: 6,
                },
                {
                    reportDataNum: '120',
                    reportOrgNum: '5',
                    a: 8,
                },
                {
                    reportDataNum: '90',
                    reportOrgNum: '30',
                    a: 10,
                },
                {
                    reportDataNum: '190',
                    reportOrgNum: '100',
                    a: 12,
                },
                {
                    reportDataNum: '100',
                    reportOrgNum: '50',
                    a: 14,
                },
                {
                    reportDataNum: '230',
                    reportOrgNum: '60',
                    a: 16,
                },
                {
                    reportDataNum: '100',
                    reportOrgNum: '100',
                    a: 18,
                },
                {
                    reportDataNum: '160',
                    reportOrgNum: '40',
                    a: 20,
                },
                {
                    reportDataNum: '220',
                    reportOrgNum: '60',
                    a: 22,
                },
                {
                    reportDataNum: '250',
                    reportOrgNum: '30',
                    a: 24,
                },
            ],
            dimensions: ['a', 'reportDataNum', 'reportOrgNum'],
        },
        second: {
            source: [
                {
                    reportDataNum: '100',
                    reportOrgNum: '100',
                    a: 2,
                },
                {
                    reportDataNum: '120',
                    reportOrgNum: '20',
                    a: 4,
                },
                {
                    reportDataNum: '140',
                    reportOrgNum: '60',
                    a: 6,
                },
                {
                    reportDataNum: '120',
                    reportOrgNum: '5',
                    a: 8,
                },
                {
                    reportDataNum: '90',
                    reportOrgNum: '30',
                    a: 10,
                },
                {
                    reportDataNum: '190',
                    reportOrgNum: '100',
                    a: 12,
                },
                {
                    reportDataNum: '100',
                    reportOrgNum: '50',
                    a: 14,
                },
                {
                    reportDataNum: '230',
                    reportOrgNum: '60',
                    a: 16,
                },
                {
                    reportDataNum: '100',
                    reportOrgNum: '100',
                    a: 18,
                },
                {
                    reportDataNum: '160',
                    reportOrgNum: '40',
                    a: 20,
                },
                {
                    reportDataNum: '220',
                    reportOrgNum: '60',
                    a: 22,
                },
                {
                    reportDataNum: '250',
                    reportOrgNum: '30',
                    a: 24,
                },
            ],
            dimensions: ['a', 'reportDataNum', 'reportOrgNum'],
        },
    });
    // 叶轮
    const impellerData = ref([
        {
            key: 1,
            value1: '100',
        },
    ]);
    // 发电机信息
    const generatorData = ref([]);
    // 温度信息
    const temperatureData = ref([]);
    // 重量信息
    const weightData = ref([]);
    // 塔筒信息
    const towerData = ref({
        quote: '【引用 FJ3456789567】',
        data: [],
    });
    // 塔架底部荷载标准值
    const standardObjData = {
        quote: '【引用 FJ3456789567】',
    }
    const standardData = ref([
        {
            name: 'Fx或Fr(kN)',
            value: '699.2',
            value2: '1016.2',
            value3: '748.3',
            value4: '748.3',
            value5: '658.4',
            value6: '235.2',
        },
        {
            name: 'Mx(kNm)',
            value: '699.2',
            value2: '1016.2',
            value3: '748.3',
            value4: '748.3',
            value5: '658.4',
            value6: '235.2',
        },
    ]);

    onBeforeMount(() => {
        //console.log('2.组件挂载页面之前执行----onBeforeMount')
    });
    onMounted(() => {
        //console.log('3.-组件挂载到页面之后执行-------onMounted')
    });

    // 使用toRefs解构
    defineExpose({});
</script>
<style scoped lang="scss">
    @import '../../../../assets//css/detail.scss';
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
                font-weight: bold;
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
        }
    }
</style>
