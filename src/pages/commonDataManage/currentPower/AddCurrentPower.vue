<template>
    <div class="add-current-power">
        <linkage></linkage>
        <div class="add-power-right">
            <CommonAddDataHeader :selectData="selectData"></CommonAddDataHeader>
            <div class="add-power-right-content">
                <h4 class="content-title">
                    <img src="@/assets/img/user/detail-title.png" alt="" />
                    项目基本信息
                </h4>
                <a-form
                    ref="currentPowerFormRef"
                    :hideRequiredMark="true"
                    name="advanced_search"
                    class="ant-advanced-search-form"
                    layout="vertical"
                    :model="formState"
                    @finish="onFinish"
                >
                    <a-form-item
                        name="range"
                        :rules="[{ required: true, message: '请选择套餐包含功能' }]"
                    >
                        <template #label>
                            <span class="self-label">范围指定</span>
                        </template>
                        <a-radio-group v-model:value="formState.range" name="radioGroup">
                            <a-radio value="1">全城通用</a-radio>
                            <a-radio value="2">拐点坐标</a-radio>
                        </a-radio-group>
                    </a-form-item>
                    <a-form-item
                        name="attachmentReport"
                        label="电网报告附件"
                        :rules="[{ required: false, message: '请选择套餐包含功能' }]"
                    >
                        <Upload
                            :defaultFiles="formState.attachmentReport"
                            :fileTypes="fileTypes"
                            :fileSize="50"
                            :maxCount="1"
                            fileTypeMessage="目前支持 JPG、PNG、PDF、doc、docx 格式"
                            fileSizeMessage="文件最大50M"
                            @upFileList="getUploadFile"
                        >
                            <template #tip>
                                <div class="tip"
                                    >说明：资料支持格式为
                                    JPG、PNG、doc、docx、pdf等类型，上限1个，文件最大50M</div
                                >
                            </template>
                        </Upload>
                    </a-form-item>
                    <h4 class="content-title require-item">
                        <img src="@/assets/img/user/detail-title.png" alt="" />
                        <span>电网现状</span>
                    </h4>
                    <a-form-item
                        name="power"
                        :rules="[{ required: true, message: '请输入电网现状描述', trigger: 'blur'}]"
                    >
                        <ckeditor
                           
                            v-model:dataHtml="formState.power"
                        ></ckeditor>
                    </a-form-item>
                    <h4 class="content-title require-item">
                        <img src="@/assets/img/user/detail-title.png" alt="" />
                        <span>电源现状</span>
                    </h4>
                    <a-form-item
                        name="supply"
                        :rules="[{ required: true, message: '请输入电源现状描述' }]"
                    >
                        <ckeditor  v-model:dataHtml="formState.supply"></ckeditor>
                    </a-form-item>
                    <h4 class="content-title">
                        <img src="@/assets/img/user/detail-title.png" alt="" />
                        <span>用电量及负荷发展水平</span>
                    </h4>
                    <a-form-item
                        name="electricity"
                        :rules="[{ required: false, message: '请输入用电量及负荷发展水平描述' }]"
                    >
                        <ckeditor  v-model:dataHtml="formState.electricity"></ckeditor>
                    </a-form-item>
                    <h4 class="content-title">
                        <img src="@/assets/img/user/detail-title.png" alt="" />
                        <span>与周边电网联系</span>
                    </h4>
                    <a-form-item
                        name="powerGrid"
                        :rules="[{ required: false, message: '请输入与周边电网联系描述' }]"
                    >
                        <ckeditor v-model:dataHtml="formState.powerGrid"></ckeditor>
                    </a-form-item>
                    <h4 class="content-title">
                        <img src="@/assets/img/user/detail-title.png" alt="" />
                        <span>500kV电网存在问题</span>
                    </h4>
                    <a-form-item
                        name="powerProblem"
                    >
                        <ckeditor v-model:dataHtml="formState.powerProblem"></ckeditor>
                    </a-form-item>
                    <a-form-item style="text-align: center">
                        <a-button class="handle-button" @click="resetForm"> 取消 </a-button>
                        <a-button class="handle-button" type="primary" html-type="submit">保存</a-button
                        >
                    </a-form-item>
                </a-form>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
    import { useRoute, useRouter } from 'vue-router';
    import linkage from '@/components/linkage/linkage.vue';
    import CommonAddDataHeader from '@/components/linkage/commonAddDataHeader';
    import Upload from '@/components/upload/Upload';
    import Ckeditor from '@/components/editor/editor.vue';
    const route = useRoute();

    const router = useRouter();

    const selectData = ref({
        provice: '天津',
        num: 12,
        noNum: 0,
    });
    const fileTypes = 'jpg,jpeg,png,pdf,doc,docx';
    const currentPowerFormRef = ref(null);
    const formState = ref({
        range: '1',
        attachmentReport: [],
        power: '',
        supply: '',
        electricity: '',
        powerGrid: '',
        powerProblem: '',
    });
    // 获取文件
    const getUploadFile = (val) => {
        formState.value.annex = val;
        console.log('--或缺文件--', val);
    };
    // 获取电网现状数据
    const getPowerData = (val) => {
        formState.value.power = val;
        console.log('获取电网现状数据', formState.value.power);
    };
    // 获取电源现状描述
    const getSupplyData = (val) => {
        formState.value.supply = val;
        console.log('获取电网现状数据', formState.value.supply);
    };
    // 获取用电量及负荷发展水平描述
    const getElectricityData = (val) => {
        formState.value.electricity = val;
        console.log('获取用电量及负荷发展水平描述', formState.value.electricity);
    };
    // 获取与周边电网联系描述
    const getPowerGridData = (val) => {
        formState.value.powerGrid = val;
        console.log('获取与周边电网联系描述', formState.value.powerGrid);
    };
    // 获取500kV电网存在问题
    const getProblemData = (val) => {
        formState.value.powerProblem = val;
        console.log('获取500kV电网存在问题', formState.value.powerProblem);
    };
    // 重置表单
    const  resetForm = () => {
        currentPowerFormRef.value.resetFields();
    }
    const onFinish = () => {
        console.log('表单',formState.value);
    };
</script>
<style scoped lang="scss">
    .add-current-power {
        background-color: #fff;
        padding: 24px 0 24px 24px;
        display: flex;
        .add-power-right {
            margin-left: 26px;
            .add-power-right-content {
                .content-title {
                    color: #3d435d;
                    display: flex;
                    align-items: center;
                    margin: 24px 0 20px 0;

                    img {
                        height: 14px;
                        margin-right: 8px;
                    }
                    button {
                        margin-left: auto;
                        display: flex;
                        align-items: center;

                        iconpark-icon {
                            margin-right: 5px;
                        }
                    }
                }
                .require-item {
                    span {
                        &::before {
                            display: inline-block;
                            margin-inline-end: 4px;
                            color: #ff4d4f;
                            font-size: 14px;
                            font-family: SimSun, sans-serif;
                            line-height: 1;
                            content: '*';
                        }
                    }
                }
                .self-label {
                    font-size: 14px;
                    color: #5c6170;
                    line-height: 12px;
                    &::before {
                        display: inline-block;
                        margin-inline-end: 4px;
                        color: #ff4d4f;
                        font-size: 14px;
                        font-family: SimSun, sans-serif;
                        line-height: 1;
                        content: '*';
                    }
                }
            }
            .handle-button {
                margin: 0 16px;
                width: 80px;
            }
        }
    }
</style>
