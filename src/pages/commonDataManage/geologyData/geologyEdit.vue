<template>
    <div class="add-current-geology">
        <linkage ref="linkageRef" @selectAddress="getSelectAddress" class="linkage"></linkage>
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
                        :rules="[{ required: true, message: '请选择范围指定' }]"
                    >
                        <template #label>
                            <span class="self-label">范围指定</span>
                        </template>
                        <a-radio-group v-model:value="formState.range" name="radioGroup">
                            <a-radio :value="1">全城通用</a-radio>
                            <a-radio :value="2">拐点坐标</a-radio>
                        </a-radio-group>
                    </a-form-item>
                    <a-form-item
                        name="rangeFile"
                        :rules="[
                            {
                                required: true,
                                message: '请上传已填写的模板数据',
                                trigger: ['blur'],
                            },
                        ]"
                        v-if="formState.range == 2"
                        style="margin-top: -20px"
                    >
                        <p class="tip-download"
                            >点击这里先 <a href="javascript:;">下载导入模板.xlsx</a></p
                        >
                        <Upload
                            :defaultFiles="formState.rangeFile"
                            :fileTypes="'xlsx'"
                            :maxCount="1"
                            fileTypeMessage="目前仅支持 xlsx 格式"
                            @upFileList="getUploadRangeFile"
                        >
                            <template #tip>
                                <div class="tip">上传已填写模板数据</div>
                            </template>
                        </Upload>
                    </a-form-item>
                    <a-form-item
                        name="attachmentReport"
                        :rules="[
                            { required: true, message: '请上传地勘报告附件', trigger: ['blur'] },
                        ]"
                    >
                        <template #label>
                            <span class="self-label">地勘报告附件</span>
                        </template>
                        <Upload
                            :defaultFiles="formState.attachmentReport"
                            :fileTypes="fileTypes"
                            :fileSize="200"
                            :maxCount="1"
                            fileTypeMessage="目前仅支持 doc、docx、pdf 格式"
                            fileSizeMessage="文件最大200M"
                            @upFileList="getUploadFile"
                        >
                            <template #tip>
                                <div class="tip"
                                    >目前支持doc、docx、pdf格式<br />
                                    pdf需非拍摄、扫描的纯照片/图片格式，最多上传1个文件，文件最大200M</div
                                >
                            </template>
                        </Upload>
                    </a-form-item>
                    <SoilProperty></SoilProperty>
                    <h4 class="content-title">
                        <img src="@/assets/img/user/detail-title.png" alt="" />
                        <span>地震参数信息</span>
                    </h4>
                    <a-row>
                        <a-col :span="11">
                            <a-form-item
                                name="powerSpeed"
                                :rules="[
                                    {
                                        required: true,
                                        message: '请输入场址地震动峰值加速度',
                                    },
                                ]"
                            >
                                <template #label>
                                    <span class="self-label">场址地震动峰值加速度</span>
                                </template>
                                <a-input
                                    placeholder="请输入"
                                    v-model:value="formState.powerSpeed"
                                    suffix="g"
                                ></a-input>
                            </a-form-item>
                        </a-col>
                        <a-col :span="11" :offset="2"
                            ><a-form-item
                                name="powerDeep"
                                :rules="[
                                    {
                                        required: true,
                                        message: '请输入场址地震基本烈度',
                                        trigger: 'blur',
                                    },
                                ]"
                            >
                                <template #label>
                                    <span class="self-label">场址地震基本烈度</span>
                                </template>
                                <a-input
                                    placeholder="请输入"
                                    v-model:value="formState.powerDeep"
                                    suffix="级"
                                ></a-input>
                            </a-form-item>
                        </a-col>
                    </a-row>
                    <a-row>
                        <a-col :span="11">
                            <a-form-item
                                name="powerRange"
                                :rules="[
                                    {
                                        required: true,
                                        message: '请输入地震动反应谱特征周期',
                                        trigger: 'blur',
                                    },
                                ]"
                            >
                                <template #label>
                                    <span class="self-label">地震动反应谱特征周期</span>
                                </template>
                                <a-input
                                    placeholder="请输入"
                                    v-model:value="formState.powerRange"
                                    suffix="s"
                                ></a-input>
                            </a-form-item>
                        </a-col>
                        <a-col :span="11" :offset="2">
                            <a-form-item
                                name="siteType"
                                :rules="[
                                    {
                                        required: true,
                                        message: '请选择场地类别',
                                        trigger: 'blur',
                                    },
                                ]"
                            >
                                <template #label>
                                    <span class="self-label">场地类别</span>
                                </template>
                                <!-- <a-input
                                    placeholder="请输入"
                                    v-model:value="formState.powerDeep"
                                ></a-input> -->
                                <select-search
                                    :width="'100%'"
                                    placeholder="请选择"
                                    v-model:selectValue="formState.siteType"
                                    :options="siteTypeOption"
                                ></select-search>
                            </a-form-item>
                        </a-col>
                    </a-row>
                    <a-row>
                        <a-col :span="11">
                            <a-form-item
                                name="earthquake"
                                :rules="[
                                    {
                                        required: true,
                                        message: '请选择设置地震分组',
                                        trigger: 'blur',
                                    },
                                ]"
                            >
                                <template #label>
                                    <span class="self-label">设置地震分组</span>
                                </template>
                                <select-search
                                    :width="'100%'"
                                    placeholder="请选择"
                                    v-model:selectValue="formState.earthquake"
                                    :options="earthquakeOptions"
                                ></select-search>
                            </a-form-item>
                        </a-col>
                    </a-row>
                    <h4 class="content-title">
                        <img src="@/assets/img/user/detail-title.png" alt="" />
                        <span>关键提取信息</span>
                    </h4>
                    <a-row>
                        <a-col :span="11"
                            ><a-form-item
                                name="corrosiveness"
                                :rules="[
                                    {
                                        required: true,
                                        message: '请输入水土腐蚀性',
                                        trigger: 'blur',
                                    },
                                ]"
                            >
                                <template #label>
                                    <span class="self-label">水土腐蚀性</span>
                                </template>
                                <a-input
                                    placeholder="请输入"
                                    v-model:value="formState.corrosiveness"
                                ></a-input>
                            </a-form-item>
                        </a-col>
                        <a-col :span="11" :offset="2"
                            ><a-form-item
                                name="foundationKeyWord"
                                :rules="[
                                    {
                                        required: true,
                                        message: '请输入地基处理关键字',
                                        trigger: 'blur',
                                    },
                                ]"
                            >
                                <template #label>
                                    <span class="self-label">地基处理关键字</span>
                                </template>
                                <a-input
                                    placeholder="请输入"
                                    v-model:value="formState.foundationKeyWord"
                                ></a-input>
                            </a-form-item>
                        </a-col>
                    </a-row>
                    <a-row>
                        <a-col :span="11" 
                            ><a-form-item
                                name="groundwaterDepth"
                                :rules="[
                                    {
                                        required: true,
                                        message: '请输入地下水埋深',
                                        trigger: 'blur',
                                    },
                                ]"
                            >
                                <template #label>
                                    <span class="self-label">地下水埋深</span>
                                </template>
                                <a-input
                                    placeholder="请输入"
                                    v-model:value="formState.groundwaterDepth"
                                    suffix="m"
                                ></a-input>
                            </a-form-item>
                        </a-col>
                    </a-row>
                    <a-row>
                        <a-col :span="23" 
                            ><a-form-item
                                name="layerDescription"
                                :rules="[
                                    {
                                        required: true,
                                        message: '请输入持力层描述',
                                        trigger: 'blur',
                                    },
                                ]"
                            >
                                <template #label>
                                    <span class="self-label">持力层描述</span>
                                </template>
                                <a-textarea
                                    :autoSize = "{ minRows: 4}"
                                    placeholder="请输入"
                                    v-model:value="formState.layerDescription"
                                ></a-textarea>
                            </a-form-item>
                        </a-col>
                    </a-row>
                    <h4 class="content-title require-item">
                        <img src="@/assets/img/user/detail-title.png" alt="" />
                        <span>区域地质信息</span>
                    </h4>
                    <a-form-item
                        name="power"
                        :rules="[{ required: true, message: '请输入描述', trigger: 'blur' }]"
                    >
                        <ckeditor
                            @blur="getHtml"
                            ref="powerEditors"
                            v-model:dataHtml="formState.power"
                        ></ckeditor>
                    </a-form-item>
                    <!-- <span @click="getHtml">获取内容</span> -->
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
    import SelectSearch from '../../../components/selectSearch/SelectSearch.vue';
    import { useRoute, useRouter } from 'vue-router';
    import linkage from '@/components/linkage/linkage.vue';
    import CommonAddDataHeader from '@/components/linkage/commonAddDataHeader';
    import Upload from '@/components/upload/Upload';
    import Ckeditor from '@/components/editor/Editor.vue';
    import SoilProperty from './components/soilProperty.vue';
    const route = useRoute();

    const router = useRouter();
    const siteTypeOption = [
        {
            value: 'I0',
            label: 'I0',
        },
        {
            value: 'I1',
            label: 'I1',
        },
        {
            value: 'II',
            label: 'II',
        },
        {
            value: 'III',
            label: 'III',
        },
        {
            value: 'IV',
            label: 'IV',
        },

    ]
    const earthquakeOptions = [
        {
            value: '1',
            label: '第一组',
        },
        {
            value: '2',
            label: '第二组',
        },
        {
            value: '3',
            label: '第三组',
        }
    ]
    const selectData = ref({
        provice: '天津',
        num: 12,
        noNum: 0,
    });
    // 省市区联动元素
    const linkageRef = ref(null);
    onMounted(() => {
        // 编辑省市区回显
        linkageRef.value.echo(['23', '2304']);
    });

    const powerEditors = ref(null);
    const getHtml = (value) => {
        console.log(value);
        // const text = powerEditors.value.editorRef.value.getText();
        // console.log(text);
    };
    const fileTypes = 'pdf,doc,docx';
    const currentPowerFormRef = ref(null);
    const formState = ref({
        range: 1,
        rangeFile: [],
        attachmentReport: [],
        power: '',
        supply: '',
        electricity: '',
        powerGrid: '',
        powerProblem: '',
        powerSpeed: '',
        siteType:null,
        earthquake: null,
        corrosiveness: '',
        foundationKeyWord: '',
        groundwaterDepth: '',
        layerDescription: '',
    });
    // 获取文件
    const getUploadFile = (val) => {
        formState.value.attachmentReport = val;
        console.log('--或缺文件--', val);
        currentPowerFormRef.value.validateFields(['attachmentReport']);
    };
    //
    const getUploadRangeFile = (val) => {
        formState.value.rangeFile = val;
        currentPowerFormRef.value.validateFields(['rangeFile']);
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

    // 获取左侧省市区选中数据
    const getSelectAddress = (value) => {
        console.log(value);
        const data = value.data;
        let str = '';
        for (let index = 0; index <= value.type; index++) {
            str +=
                (index == 0 || !data[index]['name'] ? '' : '/') +
                (data[index]['name'] ? data[index]['name'] : '');
        }
        selectData.value.provice = str;
    };
</script>
<style scoped lang="scss">
    @import './css/geologyEdit.scss';
</style>
