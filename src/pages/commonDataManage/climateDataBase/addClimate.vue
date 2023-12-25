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
                <a-row>
                    <a-col :span="12">
                    
                    </a-col>
                </a-row>
                    <a-form-item
                        name="range"
                        :rules="[{ required: true, message: '请选择套餐包含功能' }]"
                    >
                        <template #label>
                            <span class="self-label">数据格式</span>
                        </template>
                        <a-radio-group v-model:value="formState.range" name="radioGroup">
                            <a-radio value="1">标准数据</a-radio>
                            <a-radio value="2">矢量地图类数据</a-radio>
                        </a-radio-group>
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
    const route = useRoute();

    const router = useRouter();

    const selectData = ref({
        provice: '天津',
        num: 12,
        noNum: 0,
    });
    const fileTypes = 'jpg,jpeg,png,pdf,doc,docx';
    const currentPowerFormRef = ref(null);
    const formState = reactive({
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
        formState.attachmentReport = val;
        console.log('--或缺文件--', val);
        currentPowerFormRef.value.validateFields(['attachmentReport']);
    };
    const powerEditor = ref(null);

    // 重置表单
    const resetForm = () => {
        currentPowerFormRef.value.resetFields();
        // powerEditor.value.editorRef.clear()
        router.go(-1);
        console.log('--重置表单--', formState);
    };
    const onFinish = () => {
        console.log('表单', formState);
    };
    onMounted(() => {
        // setTimeout(() => {
        //     formState.value.power= '<p>qwrqwrqwr </p>'
        //     formState.value.powerProblem= '<p>这时候色剂 </p>'
        //     console.log('=====',formState.value.power);
        // }, 5000);
    });
    const checkRequire = (vla, name) => {
        currentPowerFormRef.value.validateFields([name]);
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
