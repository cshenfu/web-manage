<template>
    <div class="geology-detail-component">
        <h4 class="content-title">
            <img src="../../../assets/img/user/detail-title.png" alt="" />
            项目基本信息
        </h4>
        <div class="content-body">
            <a-row>
                <a-col :span="8">
                    <span>数据编号</span>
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
                    <span>省数据</span>
                    <p>sd23429847</p>
                </a-col>
                <a-col :span="8">
                    <span>市总量/覆盖量/覆盖率</span>
                    <p>sldkjfsljf</p>
                </a-col>
                <a-col :span="8">
                    <span>区总量/覆盖量/覆盖率</span>
                    <p>sldkjfsljf</p>
                </a-col>
            </a-row>
            <a-row>
                <a-col :span="24">
                    <span>地勘报告</span>
                    <p>
                        <a>xxxxx.xlsx</a>
                    </p>
                </a-col>
            </a-row>
            <a-row>
                <a-col :span="24">
                    <span>地形图</span>
                    <p>
                        <a>xxxxx.xlsx</a>
                    </p>
                </a-col>
            </a-row>
            <a-row>
                <a-col :span="24">
                    <span>粗糙度</span>
                    <p>
                        <a>xxxxx.xlsx</a>
                    </p>
                </a-col>
            </a-row>
        </div>
        <h4 class="content-title">
            <img src="../../../assets/img/user/detail-title.png" alt="" />
            岩土层厚度及承载力特征
        </h4>
        <soilProperty :isEdit="false"></soilProperty>
        <h4 class="content-title">
            <img src="../../../assets/img/user/detail-title.png" alt="" />
            区域地质信息
        </h4>
        <textField></textField>
    </div>
</template>
<script setup>
import soilProperty from './components/soilProperty.vue';
import textField from './components/textField.vue';
</script>
<style scoped lang="scss">
    @import './css/geologyDetail.scss';
</style>
