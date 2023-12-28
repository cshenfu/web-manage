<template>
    <div class="linkage-component">
        <div class="tab-address">
            <a-radio-group @change="getRadioValue" v-model:value="radioValue" button-style="solid">
                <a-radio-button :value="0">省</a-radio-button>
                <a-radio-button :value="1" :disabled="!currentData[0]['code']">市</a-radio-button>
                <a-radio-button :disabled="!currentData[1]['code']" :value="2">区</a-radio-button>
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
                :class="item['code'] == currentData[radioValue]['code'] ? 'active' : ''"
                v-for="item in filterData(pcaData)"
                :key="item['code']"
                @click="getCurrent(item)"
            >
                <i :class="item['mark'] ? 'active' : ''"></i>
                {{ item['name'] }}
            </li>
        </ul>
        <ul class="city-list address-list" v-if="currentData[0]['code'] && radioValue == 1">
            <li
                :class="item['code'] == currentData[radioValue]['code'] ? 'active' : ''"
                v-for="item in filterData(pcaData[currentData[0]['index']]['children'])"
                :key="item['code']"
                @click="getCurrent(item)"
            >
                <i :class="item['mark'] ? 'active' : ''"></i>
                {{ item['name'] }}
            </li>
        </ul>
        <ul class="county-list address-list" v-if="radioValue == 2 && currentData[1]['code']">
            <li
                :class="item['code'] == currentData[radioValue]['code'] ? 'active' : ''"
                v-for="item in filterData(
                    pcaData[currentData[0]['index']]['children'][currentData[1]['index']][
                        'children'
                    ],
                )"
                :key="item['code']"
                @click="getCurrent(item)"
            >
                <i :class="item['mark'] ? 'active' : ''"></i>
                {{ item['name'] }}
            </li>
        </ul>
    </div>
</template>
<script setup>
    import { reactive, ref, onMounted } from 'vue';
    import pcaData from '@/assets/json/pca-code.json';
    const emits = defineEmits(['selectAddress'])
    const radioValue = ref(0);
    const selectValue = ref(0);
    // 用户点选数据
    const currentData = reactive({
        0: {
            state: 0,
            code: null,
            index: null,
            name: null
        },
        1: {
            state: 0,
            code: null,
            index: null,
            name: null
        },
        2: {
            state: 0,
            code: null,
            index: null,
            name: null
        },
    });

    onMounted(() => {
        // pcaData[4]['mark'] = true;
        // pcaData[7]['mark'] = true;
        getCurrent(pcaData[0]);
    });
    // 切换省市区radio
    const getRadioValue = () => {
        selectValue.value = currentData[radioValue.value]['state'];
        emits('selectAddress', {type: radioValue.value, data:currentData});
    };
    // 切换数据状态
    const getSelectValue = () => {
        currentData[radioValue.value]['state'] = selectValue.value;
        currentData[radioValue.value]['code'] = null;
        currentData[radioValue.value]['index'] = null;
        currentData[radioValue.value]['name'] = null;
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
        let result = [];
        if (selectValue.value) {
            result = data.filter((item) => (selectValue.value == 1 ? item.mark : !item.mark));
        } else {
            result = data;
        }
        return result;
    };
    // 获取数据的索引值或者对应的name
    const getIndex = (data, code, isName) => {
        const index = data.findIndex((ele) => ele['code'] === code);
        return isName ? data[index]['name'] : index;
    };
    // 重置市级数据状态
    const resetCity = () => {
        currentData[1]['state'] = 0;
        currentData[1]['code'] = null;
        currentData[1]['index'] = null;
        currentData[1]['name'] = null;
    };
    // 重置区级数据状态
    const resetCounty = () => {
        currentData[2]['state'] = 0;
        currentData[2]['code'] = null;
        currentData[2]['index'] = null;
        currentData[2]['name'] = null;
    };
    // 点击省、市、县
    const getCurrent = (item) => {
        currentData[radioValue.value]['code'] = item['code'];
        switch (radioValue.value) {
            case 0:
                currentData[0]['index'] = getIndex(pcaData, item['code']);
                currentData[0]['name'] = getIndex(pcaData, item['code'], true);
                resetCity();
                resetCounty();
                break;
            case 1:
                currentData[1]['index'] = getIndex(
                    pcaData[currentData[0]['index']]['children'],
                    item['code'],
                );
                currentData[1]['name'] = getIndex(
                    pcaData[currentData[0]['index']]['children'],
                    item['code'], true
                );
                resetCounty();
                break;
            default:
                currentData[2]['index'] = getIndex(
                    pcaData[currentData[0]['index']]['children'][currentData[1]['index']]['children'],
                    item['code'],
                );
                currentData[2]['name'] = getIndex(
                    pcaData[currentData[0]['index']]['children'][currentData[1]['index']]['children'],
                    item['code'], true
                );
                break;
        }
        emits('selectAddress', {type: radioValue.value, data:currentData});
    };
    // 编辑回显
    const echo = (value) => {
        console.log(value);
        // ['23', '2304', '230406']
        radioValue.value = value.length - 1;
        currentData['0'] = {
            state: 0,
            code: value[0],
            index: getIndex(pcaData, value[0]),
            name: getIndex(pcaData, value[0], true),
        }
        currentData['1'] = {
            state: 0,
            code: value[1],
            index: value[1] ? getIndex(pcaData[currentData['0']['index']]['children'], value[1]) : null,
            name: value[1] ? getIndex(pcaData[currentData['0']['index']]['children'], value[1], true) : null,
        }
        currentData['2'] = {
            state: 0,
            code: value[2],
            index: value[2] ? getIndex(pcaData[currentData['0']['index']]['children'][currentData['1']['index']]['children'], value[2]) : null,
            name: value[2] ? getIndex(pcaData[currentData['0']['index']]['children'][currentData['1']['index']]['children'], value[2], true) : null,
        }
        // 手动触发点击
        getCurrent({
            code: value[value.length - 1]
        })
    }
    defineExpose({
        echo
    })
</script>
<style scoped lang="scss">
    @import './linkage.scss';
</style>
