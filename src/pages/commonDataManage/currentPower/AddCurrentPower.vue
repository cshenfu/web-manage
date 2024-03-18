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
                <a-form ref="currentPowerFormRef" :hideRequiredMark="true" name="advanced_search"
                    class="ant-advanced-search-form" layout="vertical" :model="formState" @finish="onFinish">
                    <a-form-item name="rangeType" :rules="[{ required: true, message: '请选择范围指定' }]">
                        <template #label>
                            <span class="self-label">范围指定</span>
                        </template>
                        <a-radio-group v-model:value="formState.rangeType" name="radioGroup">
                            <a-radio :value="1">全城通用</a-radio>
                            <a-radio :value="2">拐点坐标</a-radio>
                        </a-radio-group>
                    </a-form-item>
                    <!-- Todo 确认拐点坐标的文件字段 -->
                    <a-form-item name="rangeFile" :rules="[
                        { required: true, message: '请上传已填写的模板数据', trigger: ['blur'] },
                    ]" v-if="formState.rangeType == 2" style="margin-top: -20px;">
                        <p class="tip-download">点击这里先 <a href="javascript:;">下载导入模板.xlsx</a></p>
                        <Upload :defaultFiles="formState.rangeFile" :fileTypes="'xlsx'" :maxCount="1"
                            fileTypeMessage="目前仅支持 xlsx 格式"  @upFileList="(e)=>getUploadFile(e,'rangeFile')">>
                            <template #tip>
                                <div class="tip">上传已填写模板数据</div>
                            </template>
                        </Upload>
                    </a-form-item>
                    <a-form-item name="filePath" label="电网报告附件"
                        :rules="[{ required: false, message: '请上传电网报告附件', trigger: ['blur'] }]">
                        <Upload v-model:defaultFiles="formState.filePath" :fileTypes="fileTypes" :fileSize="50"
                            :maxCount="1" fileTypeMessage="目前支持 JPG、PNG、PDF、doc、docx 格式" fileSizeMessage="文件最大50M"
                            @upFileList="(e)=>getUploadFile(e,'filePath')">
                            <template #tip>
                                <div class="tip">说明：资料支持格式为
                                    JPG、PNG、doc、docx、pdf等类型，上限1个，文件最大50M</div>
                            </template>
                        </Upload>
                    </a-form-item>
                    <h4 class="content-title">
                        <img src="@/assets/img/user/detail-title.png" alt="" />
                        <span>电网现状</span>
                    </h4>
                    <h4 class="content-second-title require-item"><span>电网现状</span></h4>
                    <a-form-item name="currentPowerGrid" :rules="[{ required: true, message: '请输入电网现状描述', trigger: 'blur',validator:validatorPower }]">
                        <ckeditor @blur="(val) => checkRequire(val, 'currentPowerGrid')" v-model:dataHtml="formState.currentPowerGrid"></ckeditor>
                    </a-form-item>
                    <h4 class="content-title require-item">
                        <span>电源现状</span>
                    </h4>
                    <a-form-item name="currentPowerSupply" :rules="[{ required: true, message: '请输入电源现状描述',validator: validatorSupply }]">
                        <ckeditor @blur="(val) => checkRequire(val, 'currentPowerSupply')" v-model:dataHtml="formState.currentPowerSupply">
                        </ckeditor>
                    </a-form-item>
                    <h4 class="content-title no-require-label">
                        <span>用电量及负荷发展水平</span>
                    </h4>
                    <a-form-item name="electricityConsumptionDevLevel" :rules="[{ required: false, message: '请输入用电量及负荷发展水平描述' }]">
                        <ckeditor v-model:dataHtml="formState.electricityConsumptionDevLevel"></ckeditor>
                    </a-form-item>
                    <h4 class="content-title no-require-label">
                        <span>与周边电网联系</span>
                    </h4>
                    <a-form-item name="powerGridSurroundRela" :rules="[{ required: false, message: '请输入与周边电网联系描述' }]">
                        <ckeditor :id="'three'" v-model:dataHtml="formState.powerGridSurroundRela"></ckeditor>
                    </a-form-item>
                    <h4 class="content-title no-require-label">
                        <span>500kV电网存在问题</span>
                    </h4>
                    <a-form-item name="v500PowerGridProblem">
                        <ckeditor v-model:dataHtml="formState.v500PowerGridProblem"></ckeditor>
                    </a-form-item>
                    <h4 class="content-title">
                        <img src="@/assets/img/user/detail-title.png" alt="" />
                        <span>电力发展</span>
                    </h4>
                    <h4 class="content-title no-require-label">
                        <span>电力需求预测</span>
                    </h4>
                    <a-form-item name="needPrediction">
                        <ckeditor v-model:dataHtml="formState.needPrediction"></ckeditor>
                    </a-form-item>
                    <h4 class="content-title no-require-label">
                        <span>相关电网发展规划</span>
                    </h4>
                    <a-form-item name="developPlan">
                        <ckeditor v-model:dataHtml="formState.developPlan"></ckeditor>
                    </a-form-item>
                    <h4 class="content-title no-require-label">
                        <span>电源规划</span>
                    </h4>
                    <a-form-item name="powerPlan">
                        <ckeditor v-model:dataHtml="formState.powerPlan"></ckeditor>
                    </a-form-item>
                    <a-form-item style="text-align: center">
                        <a-button class="handle-button" @click="resetForm"> 取消 </a-button>
                        <a-button class="handle-button" type="primary" html-type="submit">保存</a-button>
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
import CommonAddDataHeader from '@/components/linkage/CommonAddDataHeader';
import Upload from '@/components/upload/Upload';
import Ckeditor from '@/components/editor/Editor.vue';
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
    rangeType: 1,
    rangeFile: [],
    locations:'',
    filePath: [],
    currentPowerGrid: '',
    currentPowerSupply: '',
    electricityConsumptionDevLevel: '',
    powerGridSurroundRela: '',
    v500PowerGridProblem: '',
    needPrediction: '',
    developPlan: '',
    powerPlan: '',
});
// 获取文件
const getUploadFile = (val,type) => {
    formState[type] = val;
    console.log('--上传文件--', val);
    currentPowerFormRef.value.validateFields([type]);
};
const validatorSupply = (rule, value, callback) => {
    console.log(formState.currentPowerGrid,'rule',value);
    if(formState.currentPowerGrid || value) {
        return Promise.resolve();  
    }else{
        return Promise.reject('请填写电源现状');  
    }
}
const validatorPower = (rule, value, callback) => {
    console.log(formState.currentPowerGrid,'rule',value);
    if(formState.currentPowerSupply || value) {
        return Promise.resolve();  
    }else{
        return Promise.reject('请填写电网现状');  
    }
}
// 重置表单
const resetForm = () => {
    currentPowerFormRef.value.resetFields();
    // powerEditor.value.editorRef.clear()
    router.go(-1)
    console.log('--重置表单--', formState);

}
const onFinish = () => {
    console.log('表单', formState);
};
onMounted(() => {

})
const checkRequire = (vla, name) => {
    currentPowerFormRef.value.validateFields([name])

}
</script>
<style scoped lang="scss">
.add-current-power {
    background-color: #fff;
    padding: 24px 0 24px 24px;
    display: flex;

    .add-power-right {
        margin-left: 26px;

        .add-power-right-content {
            height: calc(100vh - 190px);
            overflow: auto;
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

            .content-second-title {
                margin-bottom: 5px;
                color: #3d435d;
            }
            .no-require-label{
                margin-left: 10px;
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

    .tip-download {
        font-size: 12px;
        margin: 6px 0 16px 0;

        a {
            color: "#036B64";
        }
    }
}
</style>
