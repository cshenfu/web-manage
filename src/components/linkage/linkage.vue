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
        <ul class="provice-list address-list">
            <li
                :class="item['regionCode'] == currentData[radioValue]['regionCode'] ? 'active' : ''"
                v-for="item in filterStatusData(filterFormatData)"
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
    const props = defineProps({
        interfaceType: {
            type: Number,
            default: 1, // 1代表地质  2代表电网
        },
    });
    const radioValue = ref(0);
    const selectValue = ref(0);
    let areaData = reactive([]);
    const filterFormatData = ref([]);
    // 用户点选数据
    const currentData = reactive({
        0: {
            state: 0,
            regionCode: null,
            index: null,
            id: null,
            regionName: null,
        },
        1: {
            state: 0,
            regionCode: null,
            index: null,
            id: null,
            regionName: null,
        },
        2: {
            state: 0,
            regionCode: null,
            index: null,
            id: null,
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
                    filterData(areaData);
                    // 如果是回显来的，获取到省市区数据后再执行回显函数
                    isEchoValue && echo(isEchoValue);
                }
            }
        });
    };
    const filterIsHave = async (areaLevel, parentAreaId, originData) => {
        let formatData = [...originData];
        const result = await isHaveDataByAreaLevel({
            areaLevel: areaLevel ? areaLevel : 1,
            parentAreaId: parentAreaId ? parentAreaId : 0,
            interfaceType: props.interfaceType,
        });
        if (result && result.code == 200) {
            const datas = result.data || [];
            formatData.forEach((ele) => {
                const index = datas.findIndex((item) => item.areaCode == ele.regionCode);
                if (index > -1) {
                    ele.mark = datas[index]['isHave'];
                    ele.id = datas[index]['areaId'];
                }
            });
        }
        return formatData;
    };
    // 切换省市区radio
    const getRadioValue = (val) => {
        selectValue.value = currentData[radioValue.value]['state'];
        switch (radioValue.value) {
            case 0:
                filterData(areaData);
                break;
            case 1:
                filterData(areaData[currentData[0]['index']]['subList']);
                break;
            case 2:
                filterData(
                    areaData[currentData[0]['index']]['subList'][currentData[1]['index']][
                        'subList'
                    ],
                );
                break;
            default:
                break;
        }
        emits('selectAddress', { type: radioValue.value, data: currentData });
    };
    // 切换数据状态
    const getSelectValue = () => {
        currentData[radioValue.value]['state'] = selectValue.value;
        currentData[radioValue.value]['regionCode'] = null;
        currentData[radioValue.value]['index'] = null;
        currentData[radioValue.value]['regionName'] = null;
        currentData[radioValue.value]['id'] = null;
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
    const parentAreaIdValue = ref(0);
    // 数据根据状态进行过滤
    const filterData = async (data) => {
        // 根据接口获取地区是否有数据
        switch (radioValue.value) {
            case 1:
                parentAreaIdValue.value = currentData[0]['id'];
                break;
            case 2:
                parentAreaIdValue.value = currentData[1]['id'];
                break;
            default:
                break;
        }
        filterFormatData.value = await filterIsHave(radioValue.value + 1, parentAreaIdValue.value, data);
    };
    // 数据根据状态过滤
    const filterStatusData = (datas) => {
        if (selectValue.value && datas.length > 0) {
            return datas.filter((item) => (selectValue.value == 1 ? item.mark : !item.mark));
        } else {
            return datas;
        }
    }
    // 获取数据的索引值或者对应的name
    const getIndex = (data, regionCode, isName, isId) => {
        if (data.length) {
            const index = data.findIndex((ele) => ele['regionCode'] === regionCode);
            if (isId) {
                return data[index]['id'];
            } else {
                return isName ? data[index]['regionName'] : index;
            }
        }
    };
    // 重置市级数据状态
    const resetCity = () => {
        currentData[1]['state'] = 0;
        currentData[1]['regionCode'] = null;
        currentData[1]['index'] = null;
        currentData[1]['regionName'] = null;
        currentData[1]['id'] = null;
    };
    // 重置区级数据状态
    const resetCounty = () => {
        currentData[2]['state'] = 0;
        currentData[2]['regionCode'] = null;
        currentData[2]['index'] = null;
        currentData[2]['regionName'] = null;
        currentData[2]['id'] = null;
    };
    // 点击省、市、县
    const getCurrent = (item) => {
        currentData[radioValue.value]['regionCode'] = item['regionCode'];
        switch (radioValue.value) {
            case 0:
                currentData[0]['index'] = getIndex(areaData, item['regionCode']);
                currentData[0]['regionName'] = getIndex(areaData, item['regionCode'], true);
                currentData[0]['id'] = getIndex(areaData, item['regionCode'], false, true);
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
                currentData[1]['id'] = getIndex(
                    areaData[currentData[0]['index']]['subList'],
                    item['regionCode'],
                    false,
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
                currentData[2]['id'] = getIndex(
                    areaData[currentData[0]['index']]['subList'][currentData[1]['index']][
                        'subList'
                    ],
                    item['regionCode'],
                    false,
                    true,
                );
                break;
        }
        emits('selectAddress', { type: radioValue.value, data: currentData });
    };
    // 编辑回显
    const echo = (value) => {
        if (!areaData.length) {
            console.log(999);
            onInitAreaData(value);
        } else {
            console.log(888);
            // ['23', '2304', '230406']
            radioValue.value = value.length - 1;
            currentData['0'] = {
                state: 0,
                regionCode: value[0],
                index: getIndex(areaData, value[0]),
                regionName: getIndex(areaData, value[0], true),
                id: getIndex(areaData, value[0], false, true),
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
                id: value[1]
                    ? getIndex(
                          areaData[currentData['0']['index']]['subList'],
                          value[1],
                          false,
                          true,
                      )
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
                id: value[2]
                    ? getIndex(
                          areaData[currentData['0']['index']]['subList'][currentData['1']['index']][
                              'subList'
                          ],
                          value[2],
                          false,
                          true,
                      )
                    : null,
            };
            console.log(currentData);

            switch (radioValue.value) {
                case 0:
                    filterData(areaData);
                    break;
                case 1:
                    filterData(areaData[currentData[0]['index']]['subList']);
                    break;
                case 2:
                    filterData(
                        areaData[currentData[0]['index']]['subList'][currentData[1]['index']][
                            'subList'
                        ],
                    );
                    break;
                default:
                    break;
            }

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
