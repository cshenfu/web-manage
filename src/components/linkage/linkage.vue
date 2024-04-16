<template>
    <div class="linkage-component">
        <div class="tab-address">
            <a-radio-group @change="getRadioValue" v-model:value="radioValue" button-style="solid">
                <a-radio-button :value="0">省</a-radio-button>
                <a-radio-button :value="1" :disabled="!currentData[0]['regionCode']"
                    >市</a-radio-button
                >
                <a-radio-button :disabled="!currentData[1]['regionCode']" :value="2"
                    >区</a-radio-button
                >
            </a-radio-group>
        </div>
        <a-select
            class="select-address"
            ref="select"
            v-model:value="selectValue"
            @change="getSelectValue"
        >
            <a-select-option :value="0">全部状态</a-select-option>
            <a-select-option :value="1">已配置</a-select-option>
            <a-select-option :value="2">未配置</a-select-option>
        </a-select>
        <ul class="provice-list address-list" v-if="radioValue == 0">
            <li
                :class="item['regionCode'] == currentData[radioValue]['regionCode'] ? 'active' : ''"
                v-for="item in areaData.length ? filterData(areaData) : []"
                :key="item['regionCode']"
                @click="getCurrent(item)"
            >
                <i :class="item['mark'] ? 'active' : ''"></i>
                {{ item['regionName'] }}
            </li>
        </ul>
        <ul class="city-list address-list" v-if="currentData[0]['regionCode'] && radioValue == 1">
            <li
                :class="item['regionCode'] == currentData[radioValue]['regionCode'] ? 'active' : ''"
                v-for="item in filterData(areaData[currentData[0]['index']]['subList'])"
                :key="item['regionCode']"
                @click="getCurrent(item)"
            >
                <i :class="item['mark'] ? 'active' : ''"></i>
                {{ item['regionName'] }}
            </li>
        </ul>
        <ul class="county-list address-list" v-if="radioValue == 2 && currentData[1]['regionCode']">
            <li
                :class="item['regionCode'] == currentData[radioValue]['regionCode'] ? 'active' : ''"
                v-for="item in filterData(
                    areaData[currentData[0]['index']]['subList'][currentData[1]['index']][
                        'subList'
                    ],
                )"
                :key="item['regionCode']"
                @click="getCurrent(item)"
            >
                <i :class="item['mark'] ? 'active' : ''"></i>
                {{ item['regionName'] }}
            </li>
        </ul>
    </div>
</template>
<script setup>
    import { reactive, ref, onMounted } from 'vue';
    import { getProvince } from '@/api/modules/public';
    import { isHaveDataByAreaLevel } from '@/api/modules/geology.js';
    const emits = defineEmits(['selectAddress']);
    const radioValue = ref(0);
    const selectValue = ref(0);
    let areaData = reactive([]);
    // 用户点选数据
    const currentData = reactive({
        0: {
            state: 0,
            regionCode: null,
            index: null,
            regionName: null,
        },
        1: {
            state: 0,
            regionCode: null,
            index: null,
            regionName: null,
        },
        2: {
            state: 0,
            regionCode: null,
            index: null,
            regionName: null,
        },
    });
    onMounted(() => {
        onInitAreaData();
    });
    const onInitAreaData = (isEchoValue) => {
        getProvince().then((res) => {
            if (res && res.code == 200) {
                areaData = res.data.subList;
                if (areaData.length) {
                    getCurrent(areaData[0]);
                    // 如果是回显来的，获取到省市区数据后再执行回显函数
                    isEchoValue && echo(isEchoValue);
                }
                filterIsHave()
            }
        });
    };
    const filterIsHave = () => {
        isHaveDataByAreaLevel({
            areaLevel: 1,
            parentAreaId: 0
        }).then(res => {
            console.log(res);
        })
    }
    // 切换省市区radio
    const getRadioValue = () => {
        selectValue.value = currentData[radioValue.value]['state'];
        emits('selectAddress', { type: radioValue.value, data: currentData });
    };
    // 切换数据状态
    const getSelectValue = () => {
        currentData[radioValue.value]['state'] = selectValue.value;
        currentData[radioValue.value]['regionCode'] = null;
        currentData[radioValue.value]['index'] = null;
        currentData[radioValue.value]['regionName'] = null;
        switch (radioValue.value) {
            case 0:
                resetCity();
                resetCounty();
                break;
            case 1:
                resetCounty();
                break;
            default:
                break;
        }
    };
    // 数据根据状态进行过滤
    const filterData = (data) => {
        console.log(selectValue.value);
        console.log(data);
        let result = [];
        if (selectValue.value && data.length > 0) {
            result = data.filter((item) => (selectValue.value == 1 ? item.mark : !item.mark));
        } else {
            result = data;
        }
        return result;
    };
    // 获取数据的索引值或者对应的name
    const getIndex = (data, regionCode, isName) => {
        if (data.length) {
            const index = data.findIndex((ele) => ele['regionCode'] === regionCode);
            return isName ? data[index]['regionName'] : index;
        }
    };
    // 重置市级数据状态
    const resetCity = () => {
        currentData[1]['state'] = 0;
        currentData[1]['regionCode'] = null;
        currentData[1]['index'] = null;
        currentData[1]['regionName'] = null;
    };
    // 重置区级数据状态
    const resetCounty = () => {
        currentData[2]['state'] = 0;
        currentData[2]['regionCode'] = null;
        currentData[2]['index'] = null;
        currentData[2]['regionName'] = null;
    };
    // 点击省、市、县
    const getCurrent = (item) => {
        currentData[radioValue.value]['regionCode'] = item['regionCode'];
        switch (radioValue.value) {
            case 0:
                currentData[0]['index'] = getIndex(areaData, item['regionCode']);
                currentData[0]['regionName'] = getIndex(areaData, item['regionCode'], true);
                resetCity();
                resetCounty();
                break;
            case 1:
                currentData[1]['index'] = getIndex(
                    areaData[currentData[0]['index']]['subList'],
                    item['regionCode'],
                );
                currentData[1]['regionName'] = getIndex(
                    areaData[currentData[0]['index']]['subList'],
                    item['regionCode'],
                    true,
                );
                resetCounty();
                break;
            default:
                currentData[2]['index'] = getIndex(
                    areaData[currentData[0]['index']]['subList'][currentData[1]['index']][
                        'subList'
                    ],
                    item['regionCode'],
                );
                currentData[2]['regionName'] = getIndex(
                    areaData[currentData[0]['index']]['subList'][currentData[1]['index']][
                        'subList'
                    ],
                    item['regionCode'],
                    true,
                );
                break;
        }
        emits('selectAddress', { type: radioValue.value, data: currentData });
    };
    // 编辑回显
    const echo = (value) => {
        if (!areaData.length) {
            onInitAreaData(value);
        } else {
            // ['23', '2304', '230406']
            radioValue.value = value.length - 1;
            currentData['0'] = {
                state: 0,
                regionCode: value[0],
                index: getIndex(areaData, value[0]),
                regionName: getIndex(areaData, value[0], true),
            };
            currentData['1'] = {
                state: 0,
                regionCode: value[1],
                index: value[1]
                    ? getIndex(areaData[currentData['0']['index']]['subList'], value[1])
                    : null,
                regionName: value[1]
                    ? getIndex(areaData[currentData['0']['index']]['subList'], value[1], true)
                    : null,
            };
            currentData['2'] = {
                state: 0,
                regionCode: value[2],
                index: value[2]
                    ? getIndex(
                          areaData[currentData['0']['index']]['subList'][currentData['1']['index']][
                              'subList'
                          ],
                          value[2],
                      )
                    : null,
                regionName: value[2]
                    ? getIndex(
                          areaData[currentData['0']['index']]['subList'][currentData['1']['index']][
                              'subList'
                          ],
                          value[2],
                          true,
                      )
                    : null,
            };
            // 手动触发点击
            getCurrent({
                regionCode: value[value.length - 1],
            });
        }
    };
    defineExpose({
        echo,
    });
</script>
<style scoped lang="scss">
    @import './linkage.scss';
</style>
