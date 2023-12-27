<template>
    <div class="add-power-right">
        <CommonAddDataHeader :selectData="selectData"></CommonAddDataHeader>
        <div class="add-power-right-content">
            <h4 class="content-title">
                <img src="@/assets/img/user/detail-title.png" alt="" />
                项目基本信息
            </h4>
            <a-form ref="currentPowerFormRef" :hideRequiredMark="true" name="advanced_search" :rules="rules"
                class="ant-advanced-search-form" layout="vertical" :model="formState" @finish="onFinish">
                <a-row>
                    <a-col :span="12">
                        <a-form-item name="range" :rules="[{ required: true, message: '请选择套餐包含功能' }]">
                            <template #label>
                                <span class="self-label">数据格式</span>
                            </template>
                            <a-radio-group v-model:value="formState.range" name="radioGroup">
                                <a-radio value="1">标准数据</a-radio>
                                <a-radio value="2">矢量地图类数据</a-radio>
                            </a-radio-group>
                        </a-form-item>
                    </a-col>
                    <a-col :span="12">
                        <a-form-item name="number">
                            <template #label>
                                <span class="self-label">雷暴日数</span>
                            </template>
                            <a-input-number placeholder="请输入雷暴日数" :precision="0" v-model:value="formState.number" style="width: 380px"
                                :controls="false" addon-after="天"></a-input-number>
                        </a-form-item>
                    </a-col>
                    <a-col :span="12">
                        <a-row>
                            <a-col :span="24">
                                <div v-for="(item, index) in formState.thunderMap" :key="index">
                                    <a-form-item :name="['thunderMap', index]" :label="index == 0 ? '雷暴分布图' : ''" :rules="[
                                        {
                                            required: false,
                                            trigger: 'blur',
                                            index: index,
                                            validator: validateFileName,
                                        },
                                    ]">
                                        <div class="add-upload-file ">
                                            <Upload v-model:defaultFiles="item.data
                                                " :fileTypes="fileTypes" :fileSize="50" :maxCount="1"
                                                fileTypeMessage="目前支持 JPG、PNG 格式" fileSizeMessage="文件最大50M"
                                                @upFileList="(val) => getUploadFile(val, index,'thunder')">
                                                <template #tip>
                                                    <div class="tip-content">
                                                        <div class="tip-content-add">
                                                            <a-form-item :name="['thunderMap', index]">
                                                                <a-input placeholder="请输入图片名称"
                                                                    @blur="(e) => saveIndex(e, index,'thunder')"
                                                                    v-model:value="item.fileName"
                                                                    style="width: 380px"></a-input>
                                                            </a-form-item>
                                                            <iconpark-icon class="add-icon" name="shanjian" size="16"
                                                                @click="deleteMap(index,'thunder')"
                                                                v-show="formState.thunderMap.length > 1"></iconpark-icon>
                                                            <iconpark-icon class="add-icon" name="tianjia" size="16"
                                                                @click="addMap('thunder')"
                                                                v-show="index == formState.thunderMap.length - 1"></iconpark-icon>
                                                        </div>

                                                        <div class="tip-title">说明：文件格式需为JPG、PNG，上限1个，文件最大5M</div>
                                                    </div>
                                                </template>
                                            </Upload>

                                        </div>
                                    </a-form-item>
                                </div>

                            </a-col>
                        </a-row>
                    </a-col>
                    <a-col :span="12">
                        <a-row>
                            <a-col :span="24">
                                <div v-for="(item, index) in formState.dataSources" :key="index">
                                    <a-form-item :name="['dataSources', index]" :label="index == 0 ? '雷暴分布图' : ''" :rules="[
                                        {
                                            required: false,
                                            trigger: 'blur',
                                            index: index,
                                            validator: validateFileName,
                                        },
                                    ]">
                                        <div class="add-upload-file ">
                                            <Upload v-model:defaultFiles="item.data
                                                " :fileTypes="fileTypes" :fileSize="50" :maxCount="1"
                                                fileTypeMessage="目前支持 JPG、PNG 格式" fileSizeMessage="文件最大50M"
                                                @upFileList="(val) => getUploadFile(val,index, 'source')">
                                                <template #tip>
                                                    <div class="tip-content">
                                                        <div class="tip-content-add">
                                                            <a-form-item :name="['dataSources', index]">
                                                                <a-input placeholder="请输入图片名称"
                                                                    @blur="(e) => saveIndex(e, index,'source')"
                                                                    v-model:value="item.fileName"
                                                                    style="width: 380px"></a-input>
                                                            </a-form-item>
                                                            <iconpark-icon class="add-icon" name="shanjian" size="16"
                                                                @click="deleteMap(index,'source')"
                                                                v-show="formState.dataSources.length > 1"></iconpark-icon>
                                                            <iconpark-icon class="add-icon" name="tianjia" size="16"
                                                                @click="addMap('source')"
                                                                v-show="index == formState.dataSources.length - 1"></iconpark-icon>
                                                        </div>

                                                        <div class="tip-title">说明：文件格式需为JPG、PNG，上限1个，文件最大5M</div>
                                                    </div>
                                                </template>
                                            </Upload>

                                        </div>
                                    </a-form-item>
                                </div>

                            </a-col>
                        </a-row>
                    </a-col>
                </a-row>

                <a-form-item style="text-align: center" class="footer-list">
                    <a-button class="handle-button" @click="resetForm"> 取消 </a-button>
                    <a-button class="handle-button" type="primary" @click="saveData">保存</a-button>
                </a-form-item>
            </a-form>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, toRefs, onBeforeMount, onMounted, watch, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import linkage from '@/components/linkage/linkage.vue';
import CommonAddDataHeader from '@/components/linkage/commonAddDataHeader';
import Upload from '../../../../../components/upload/Upload.vue';

const route = useRoute();

const router = useRouter();

const selectData = ref({
    provice: '天津',
    num: 12,
    noNum: 0,
});
const fileTypes = 'jpg,jpeg,png';
const currentPowerFormRef = ref(null);
const validateFileName = (rule, value, callback) => {
    if (value.fileName && value.data.length || (!value.fileName && !value.data.length)) return Promise.resolve();
    if (value.fileName) {
        if (!value.length) {
            return Promise.reject('请上传文件');
        } else {
            return Promise.resolve();
        }
    }
    if (value.data.length) {
        if (!value.fileName) {
            return Promise.reject('请填写图片名称');
        } else {
            return Promise.resolve();
        }
    }

}
const formState = reactive({
    range: '1',
    number: '',
    thunderMap: [
        {
            data: [],
            fileName: '',
        },
    ],
    dataSources: [
        {
            data: [],
            fileName: '',
        },
    ]
});
const saveIndex = (e, index,type) => {
    if(type == 'thunder') {
        currentPowerFormRef.value.validateFields([['thunderMap', index]]);
    }else{
        currentPowerFormRef.value.validateFields([['dataSources', index]]);
    }
}
const rules = {
    range: [{ required: true, message: '请选择', trigger: 'change' }],
    number: [{ required: true, message: '请输入雷暴日数', trigger: 'blur' }],
}

// 新增分布图
const addMap = (type) => {
    if(type == 'thunder') {
       formState.thunderMap.push({
        data: [],
        fileName: '',
    })
    }else{
        formState.dataSources.push({
        data: [],
        fileName: '',
    })
    }
    
}
// 删除分布图
const deleteMap = (index,type) => {
    if(type == 'thunder') {
        formState.thunderMap.splice(index, 1)
    }else{
        formState.dataSources.splice(index, 1)
    }
}
// 获取文件
const getUploadFile = (val,index, type) => {
    if(type == 'thunder') {
        formState.thunderMap[index]['data'] = val;

    currentPowerFormRef.value.validateFields([['thunderMap', index,]]);
    }else{
        formState.dataSources[index]['data'] = val;
        currentPowerFormRef.value.validateFields([['dataSources', index,]]);
    }
    console.log('--或缺文件--', val);
};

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
onMounted(() => { });
const checkRequire = (vla, name) => {
    currentPowerFormRef.value.validateFields([name]);
};
const saveData = () => {
    currentPowerFormRef.value.validateFields().then(() => {
        console.log('保存数据',formState);
    }).catch((err) => {
        console.log('err', err);

    })
}
</script>
<style scoped lang="scss">
.add-power-right {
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

    .add-upload-file {
        .upload-content {
            :deep(.upload-item) {
                display: flex;
                align-items: flex-start !important;
            }
        }
    }

    .tip-content {
        display: flex;
        align-items: flex-start;
        flex-direction: column;

        .tip-content-add {
            display: flex;
            align-items: flex-start;

            :deep(.ant-form-item) {
                margin-bottom: 10px;
            }

            .add-icon {
                margin: 8px 0 8px 8px;
                cursor: pointer;
            }
        }

        .tip-title {
            font-size: 12px;
            color: #A8ADBE;

        }
    }
    .footer-list{
        margin-top: 200px;
    }
}
</style>
