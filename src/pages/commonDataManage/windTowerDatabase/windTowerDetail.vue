<template>
    <div class="windTower-detail-components">
        <h4 class="content-title">
            <img src="../../../assets/img/user/detail-title.png" alt="" />
            基本信息
        </h4>
        <div class="content-body">
            <a-row>
                <a-col :span="8">
                    <span>测风塔编号</span>
                    <p>sd23429847</p>
                </a-col>
                <a-col :span="8">
                    <span>所属区域</span>
                    <p>sldkjfsljf</p>
                </a-col>
                <a-col :span="8">
                    <span>数据范围</span>
                    <p>sldkjfsljf</p>
                </a-col>
            </a-row>
            <a-row>
                <a-col :span="8">
                    <span>数据状态</span>
                    <p>sd23429847</p>
                </a-col>
                <a-col :span="8">
                    <span>层数/最高层</span>
                    <p>sldkjfsljf</p>
                </a-col>
                <a-col :span="8">
                    <span>总数据量</span>
                    <p>sldkjfsljf</p>
                </a-col>
            </a-row>
            <a-row>
                <a-col :span="24">
                    <span>原始文件</span>
                    <p class="active-item">
                        <a href="">sldkjfsljf</a>
                    </p>
                </a-col>
                <a-col :span="24">
                    <span>插补后文件</span>
                    <p class="active-item">
                        <a href="">sldkjfsljf</a>
                    </p>
                </a-col>
            </a-row>
        </div>
        <div class="custom-tab">
            <div class="custom-tab-bg" :style="{'left': detailTypeIndex == 0 ? 0 : '50%'}"></div>
            <span :class="detailTypeIndex == 0 ? 'active' : ''" @click="detailTypeIndex = 0">原始数据情况</span>
            <span :class="detailTypeIndex == 1 ? 'active' : ''" @click="detailTypeIndex = 1">计算后数据情况</span>
        </div>
        <detailOrigin v-if="detailTypeIndex == 0" style="margin-bottom: 16px;"></detailOrigin>
        <detailComputed v-else style="margin-bottom: 16px;"></detailComputed>
        <h4 class="content-title">
            <img src="../../../assets/img/user/detail-title.png" alt="" />
            主要操作日志
        </h4>
        <LogEle></LogEle>
        <txMap></txMap>
    </div>
    
</template>
<style scoped lang="scss">
    @import '@/assets/css/detail.scss';
    @import './css/windTowerDetail.scss';
</style>
<script setup>
import { ref } from 'vue';
import detailOrigin from './components/detail/detailOrigin.vue';
import detailComputed from './components/detail/detailComputed.vue';
import LogEle from './components/Log/Log.vue';
import txMap from '../../../components/txMap/txMap.vue';
let detailTypeIndex = ref(1);
</script>
