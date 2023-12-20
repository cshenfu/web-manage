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
    const radioValue = ref(0);
    const selectValue = ref(0);
    // 用户点选数据
    const currentData = reactive({
        0: {
            state: 0,
            code: null,
            index: null,
        },
        1: {
            state: 0,
            code: null,
            index: null,
        },
        2: {
            state: 0,
            code: null,
            index: null,
        },
    });

    onMounted(() => {
        pcaData[4]['mark'] = true;
        pcaData[7]['mark'] = true;
    });
    // 切换省市区radio
    const getRadioValue = () => {
        selectValue.value = currentData[radioValue.value]['state'];
    };
    // 切换数据状态
    const getSelectValue = () => {
        currentData[radioValue.value]['state'] = selectValue.value;
        currentData[radioValue.value]['code'] = null;
        currentData[radioValue.value]['index'] = null;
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
    // 获取数据的索引值
    const getIndex = (data, code) => {
        const index = data.findIndex((ele) => ele['code'] === code);
        return index;
    };
    // 重置市级数据状态
    const resetCity = () => {
        currentData[1]['state'] = 0;
        currentData[1]['code'] = null;
        currentData[1]['index'] = null;
    };
    // 重置区级数据状态
    const resetCounty = () => {
        currentData[2]['state'] = 0;
        currentData[2]['code'] = null;
        currentData[2]['index'] = null;
    };
    // 点击省、市、县
    const getCurrent = (item) => {
        currentData[radioValue.value]['code'] = item['code'];
        switch (radioValue.value) {
            case 0:
                currentData[0]['index'] = getIndex(pcaData, item['code']);
                resetCity();
                resetCounty();
                break;
            case 1:
                currentData[1]['index'] = getIndex(
                    pcaData[currentData[0]['index']]['children'],
                    item['code'],
                );
                resetCounty();
                break;
            default:
                break;
        }
    };
</script>
<style scoped lang="scss">
    @import './linkage.scss';
</style>
