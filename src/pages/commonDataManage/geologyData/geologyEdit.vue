<template>
    <div class="add-current-geology">
        <linkage></linkage>
        <div class="add-geology-right">
            <CommonAddDataHeader :selectData="selectData"></CommonAddDataHeader>
            <div class="add-geology-right-content">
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
                        <span>点击这里先下载数据模板.xlsx</span>
                        <span>上传已填写的模板数据</span>
                    </a-form-item>
                    <a-form-item
                        name="attachmentReport"
                        :rules="[
                            { required: true, message: '请上传地勘报告附件', trigger: 'change' },
                        ]"
                    >
                        <template #label>
                            <span class="self-label">地勘报告附件</span>
                        </template>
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
                    <SoilProperty></SoilProperty>
                    <h4 class="content-title">
                        <img src="@/assets/img/user/detail-title.png" alt="" />
                        <span>地震参数信息</span>
                    </h4>
                    <a-form-item
                        name="power"
                        :rules="[{ required: false, message: '请输入描述', trigger: 'blur' }]"
                    >
                        <template #label>
                            <span class="self-label">场址地震动峰值加速度</span>
                            <a-input placeholder="请输入"></a-input>
                        </template>
                    </a-form-item>
                    <a-form-item
                        name="power"
                        :rules="[{ required: false, message: '请输入描述', trigger: 'blur' }]"
                    >
                        <template #label>
                            <span class="self-label">场址地震动峰值加速度</span>
                            <a-input placeholder="请输入"></a-input>
                        </template>
                    </a-form-item>
                    <a-form-item
                        name="power"
                        :rules="[{ required: true, message: '请输入描述', trigger: 'blur' }]"
                    >
                        <template #label>
                            <span class="self-label">场址地震动峰值加速度</span>
                            <a-input placeholder="请输入"></a-input>
                        </template>
                    </a-form-item>
                    <h4 class="content-title require-item">
                        <img src="@/assets/img/user/detail-title.png" alt="" />
                        <span>区域地质信息</span>
                    </h4>
                    <a-form-item
                        name="power"
                        :rules="[{ required: true, message: '请输入描述', trigger: 'blur' }]"
                    >
                        <ckeditor ref="powerEditor" v-model:dataHtml="formState.power"></ckeditor>
                    </a-form-item>
                    <h4 class="content-title require-item">
                        <img src="@/assets/img/user/detail-title.png" alt="" />
                        <span>场区地质条件与评价</span>
                    </h4>
                    <a-form-item name="supply" :rules="[{ required: true, message: '请输入描述' }]">
                        <ckeditor v-model:dataHtml="formState.supply"></ckeditor>
                    </a-form-item>
                    <h4 class="content-title">
                        <img src="@/assets/img/user/detail-title.png" alt="" />
                        <span>区域水文情况</span>
                    </h4>
                    <a-form-item
                        name="electricity"
                        :rules="[{ required: false, message: '请输入描述' }]"
                    >
                        <ckeditor v-model:dataHtml="formState.electricity"></ckeditor>
                    </a-form-item>
                    <h4 class="content-title require-item">
                        <img src="@/assets/img/user/detail-title.png" alt="" />
                        <span>结论与评价</span>
                    </h4>
                    <a-form-item
                        name="powerGrid"
                        :rules="[{ required: true, message: '请输入描述' }]"
                    >
                        <ckeditor v-model:dataHtml="formState.powerGrid"></ckeditor>
                    </a-form-item>
                    <a-form-item style="text-align: center">
                        <a-button class="handle-button" @click="resetForm"> 取消 </a-button>
                        <a-button class="handle-button" type="primary" html-type="submit"
                            >保存</a-button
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
    import SoilProperty from './components/soilProperty.vue';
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
    const powerEditor = ref(null);

    // 重置表单
    const resetForm = () => {
        currentPowerFormRef.value.resetFields();
        // powerEditor.value.editorRef.clear()
        router.go(-1);
        console.log('--重置表单--', formState.value);
    };
    const onFinish = () => {
        console.log('表单', formState.value);
    };
</script>
<style scoped lang="scss">
    @import './css/geologyEdit.scss';
</style>
