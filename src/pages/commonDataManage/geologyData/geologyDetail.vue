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
        <soilProperty style="margin-bottom: 20px;" :isEdit="false"></soilProperty>
        <h4 class="content-title">
            <img src="../../../assets/img/user/detail-title.png" alt="" />
            地震参数信息
        </h4>
        <div class="content-body">
            <a-row>
                <a-col :span="8">
                    <span>场址地震动峰值加速度</span>
                    <p>sd23429847</p>
                </a-col>
                <a-col :span="8">
                    <span>场址地震基本烈度</span>
                    <p>sldkjfsljf</p>
                </a-col>
                <a-col :span="8">
                    <span>地震动反应谱特征周期</span>
                    <p>sldkjfsljf</p>
                </a-col>
                <a-col :span="8">
                    <span>场地类别</span>
                    <p>sldkjfsljf</p>
                </a-col>
                <a-col :span="8">
                    <span>设计地震分组</span>
                    <p>sldkjfsljf</p>
                </a-col>
            </a-row>
        </div>
        <h4 class="content-title">
            <img src="../../../assets/img/user/detail-title.png" alt="" />
            关键提取信息
        </h4>
        <div class="content-body">
            <a-row>
                <a-col :span="8">
                    <span>水土腐蚀性</span>
                    <p>sd23429847</p>
                </a-col>
                <a-col :span="8">
                    <span>地基处理关键字</span>
                    <p>sldkjfsljf</p>
                </a-col>
                <a-col :span="8">
                    <span>地下水埋深</span>
                    <p>sldkjfsljf</p>
                </a-col>
                <a-col :span="24">
                    <span>持力层描述</span>
                    <p>90fcgiunbcgiuvzxcvzxbxjxxcbxcbnxcvbnfg</p>
                </a-col>
            </a-row>
        </div>
        <h4 class="content-title">
            <img src="../../../assets/img/user/detail-title.png" alt="" />
            区域地质信息
        </h4>
        <textField class="text-field"></textField>
        <h4 class="content-title">
            <img src="../../../assets/img/user/detail-title.png" alt="" />
            场区地质条件与评价
        </h4>
        <textField class="text-field"></textField>
        <h4 class="content-title">
            <img src="../../../assets/img/user/detail-title.png" alt="" />
            区域水文情况
        </h4>
        <textField class="text-field"></textField>
        <h4 class="content-title">
            <img src="../../../assets/img/user/detail-title.png" alt="" />
            结论与评价
        </h4>
        <textField class="text-field"></textField>
        <h4 class="content-title">
            <img src="../../../assets/img/user/detail-title.png" alt="" />
            主要日志
        </h4>
        <LogEle></LogEle>
    </div>
</template>
<script setup>
import soilProperty from './components/soilProperty.vue';
import textField from './components/textField.vue';
import LogEle from './components/Log/Log.vue';
</script>
<style scoped lang="scss">
    @import './css/geologyDetail.scss';
</style>
