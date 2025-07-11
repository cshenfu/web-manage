<template>
    <div class="add-qt-content">
        <tips-modal :width="'900px'" :title="title" :tipType="'success'" :okText="'保存'" class="add-qt-modal"
            v-model:openTipsModal="openTipsImportFileModal" @handleChangeFileModal="handleChangeClose">
            <template #contentBody>
                <a-form class="sort-form" ref="formRef" :model="formData" :rules="rules" label-align="left"
                    :labelCol="labelCol">
                    <!-- 基本信息 -->
                    <div class="basic-section">
                        <h4 class="content-title">
                            <img src="@/assets/img/user/detail-title.png" alt="" />
                            基本信息
                        </h4>
                        <a-row :gutter="16">
                            <a-col :span="12">
                                <a-form-item label="定额名称" :name="['basic', 'quotaName']">
                                    <a-input v-model:value="formData.basic.quotaName" placeholder="请输入定额名称" />
                                </a-form-item>
                            </a-col>
                            <a-col :span="12">
                                <a-form-item label="定额编号" :name="['basic', 'quotaCode']">
                                    <a-input v-model:value="formData.basic.quotaCode" placeholder="请输入定额编号" />
                                </a-form-item>
                            </a-col>
                        </a-row>

                        <a-row :gutter="16">
                            <a-col :span="12">
                                <a-form-item label="计量数量" :name="['basic', 'measureQuantity']">
                                    <a-input-number v-model:value="formData.basic.measureQuantity" style="width: 100%"
                                        placeholder="请输入计量数量" :min="0" />
                                </a-form-item>
                            </a-col>
                            <a-col :span="12">
                                <a-form-item label="计量单位" :name="['basic', 'measureUnit']">
                                    <a-row :gutter="16">
                                        <a-col :span="12">
                                            <a-select v-model:value="formData.basic.measureUnit" placeholder="请选择计量单位"
                                                :options="UNIT_OPTIONS" />
                                        </a-col>
                                        <a-col :span="12">
                                            <a-form-item-rest>
                                                <a-input v-model:value="formData.basic.measureUnitMemo"
                                                    placeholder="请输入单位说明" />
                                            </a-form-item-rest>
                                        </a-col>
                                    </a-row>
                                </a-form-item>
                            </a-col>
                        </a-row>

                        <a-row :gutter="16">
                            <a-col :span="24">
                                <a-form-item label="工作内容" :name="['basic', 'workContent']">
                                    <a-textarea v-model:value="formData.basic.workContent" placeholder="请输入工作内容"
                                        :rows="3" />
                                </a-form-item>
                            </a-col>
                            <a-col :span="24">
                                <a-form-item label="适用范围" :name="['basic', 'scope']">
                                    <a-textarea v-model:value="formData.basic.scope" placeholder="请输入适用范围" :rows="2" />
                                </a-form-item>
                            </a-col>
                        </a-row>

                        <a-row :gutter="16">
                            <a-col :span="24">
                                <a-form-item label="备注" :name="['basic', 'remark']">
                                    <a-textarea v-model:value="formData.basic.remark" placeholder="请输入备注" :rows="2" />
                                </a-form-item>
                            </a-col>
                        </a-row>
                    </div>
                    <!-- 清单信息 -->
                    <div class="list-section">
                        <h4 class="content-title">
                            <img src="@/assets/img/user/detail-title.png" alt="" />
                            清单信息
                        </h4>
                        <!-- 人工清单 -->
                        <div class="list-category">
                            <a-form-item label="" :name="['list', 'labor']">
                                <div class="category-header">
                                    <span>人工</span>
                                    <span class="editable-add-btn" @click="handleAddRow('labor')">
                                        <iconpark-icon name="tianjia"></iconpark-icon>
                                        添加行
                                    </span>
                                </div>
                                <a-table :data-source="formData.list.labor" :columns="tableColumns" bordered
                                    :pagination="false">

                                    <template #bodyCell="{ column, record, index }">
                                        <a-input-number style="width: 130px" :min="column.min"
                                            :precision="column.precision" :disabled="column.isdisabled"
                                            v-if="column.dataIndex === 'quantity'" :placeholder="column.placeholder"
                                            v-model:value="record[column.dataIndex]" />
                                        <template
                                            v-if="column.dataIndex === 'operationDelete' && formData.list.labor.length > 1">
                                            <iconpark-icon v-if="formData.list.mechanical.length > 1"
                                                @click="handleDeleteRow('labor', index)" :size="16" class="del-cell"
                                                name="shanjian"></iconpark-icon>
                                        </template>
                                    </template>
                                </a-table>
                            </a-form-item>
                        </div>

                        <!-- 设备材料清单 -->
                        <div class="list-category">
                            <a-form-item label="" :name="['list', 'equipment']">
                                <div class="category-header">
                                    <span>设备材料</span>
                                    <span class="editable-add-btn" @click="handleAddRow('equipment')">
                                        <iconpark-icon name="tianjia"></iconpark-icon>
                                        添加行
                                    </span>
                                </div>
                                <a-table :data-source="formData.list.equipment" :columns="tableColumns" bordered
                                    :pagination="false">
                                    <template #operationDelete="{ record, index }">
                                        <iconpark-icon v-if="formData.list.equipment.length > 1"
                                            @click="handleDeleteRow('equipment', index)" :size="16" class="del-cell"
                                            name="shanjian"></iconpark-icon>
                                    </template>
                                </a-table>
                            </a-form-item>
                        </div>

                        <!-- 机械清单 -->
                        <div class="list-category">
                            <a-form-item label="" :name="['list', 'mechanical']">
                                <div class="category-header">
                                    <span>机械</span>
                                    <span class="editable-add-btn" @click="handleAddRow('mechanical')">
                                        <iconpark-icon name="tianjia"></iconpark-icon>
                                        添加行
                                    </span>
                                </div>
                                <a-table :data-source="formData.list.mechanical" :columns="tableColumns" bordered
                                    :pagination="false">
                                    <template #bodyCell="{ column, record, index }">
                                        {{ column }}
                                        <a-input-number style="width: 130px" :min="column.min"
                                            :precision="column.precision" :disabled="column.isdisabled"
                                            v-if="column.dataIndex === 'quantity'" :placeholder="column.placeholder"
                                            v-model:value="record[column.dataIndex]" />
                                        <template
                                            v-if="column.dataIndex === 'operationDelete' && formData.list.mechanical.length > 1">
                                            <iconpark-icon v-if="formData.list.mechanical.length > 1"
                                                @click="handleDeleteRow('mechanical', index)" :size="16"
                                                class="del-cell" name="shanjian"></iconpark-icon>
                                        </template>
                                    </template>
                                </a-table>
                            </a-form-item>
                        </div>
                    </div>
                </a-form>
            </template>
        </tips-modal>
    </div>
</template>

<script setup>
import { ref, reactive, watch } from 'vue';
import TipsModal from '@/components/tipsDialog/TipsModal.vue';
import { UNIT_OPTIONS, ADD_QUOTA_LIST_HEADER } from '../budget'
import { useRoute } from 'vue-router';
const route = useRoute();

const props = defineProps({
    addQuotaFlag: {
        type: Boolean,
        default: false,
    },
    labelCol: {
        type: Object,
        default: () => ({ style: { width: '100px' } }),
    },
});

const emits = defineEmits(['update:addQuotaFlag']);
const validateFieldsNumber = (type) => {
    return (rule, value) => {
        if (!value || value.length === 0) return Promise.reject(`${type}至少添加一行`);
        const invalidRow = value.find(item => {
            const quantity = item.quantity;
            return (
                quantity === undefined || // 字段不存在
                quantity === null ||      // 字段为 null
                quantity === '' ||        // 字段为空字符串
                isNaN(Number(quantity)) // 字段不是数字
            );
        });
        console.log(invalidRow, '数据呢', value);

        if (invalidRow) return Promise.reject('每行数量必填');
        return Promise.resolve();
    }
}

const title = ref('新增数据')
const openTipsImportFileModal = ref(props.addQuotaFlag);
const formRef = ref(null);
const tableColumns = reactive([...ADD_QUOTA_LIST_HEADER])

// 表单数据
const formData = reactive({
    basic: {
        quotaName: '',   // 定额名称
        quotaCode: '',   // 定额编号
        measureQuantity: null, // 计量数量
        measureUnit: null, // 计量单位
        measureUnitMemo: '',//单位说明
        workContent: '', // 工作内容
        scope: '',       // 适用范围
        remark: '',      // 备注
    },
    list: {
        labor: [{ aa: 111, }],      // 人工清单
        equipment: [],  // 设备材料清单
        mechanical: [], // 机械清单
    },
});


const rules = reactive({
    basic: {
        quotaName: [
            { required: true, message: '请输入定额名称', trigger: 'blur' }
        ],
        quotaCode: [
            { required: true, message: '请输入定额编号', trigger: 'blur' }
        ],
        measureQuantity: [
            { required: true, message: '请输入计量数量', trigger: 'blur' },
            { type: 'number', message: '计量数量必须为数字', trigger: 'blur' }
        ],
        measureUnit: [
            { required: true, message: '请选择计量单位', trigger: 'change' }
        ],
        workContent: [
            { required: true, message: '请输入工作内容', trigger: 'blur' }
        ],
    },
    list: {
        labor: [{
            validator: validateFieldsNumber('人工'),
            trigger: 'change',
        }],
        equipment: [{
            validator: validateFieldsNumber('设备材料'),
            trigger: 'change',
        }],
        mechanical: [{
            validator: validateFieldsNumber('机械'),
            trigger: 'change',
        }]
    }


});

// 提交处理
const handleChangeClose = async (val) => {
    if (val) {
        try {
            // 表单校验
            await formRef.value.validateFields();
            emits('update:addQuotaFlag', false);
            console.log('表单校验成功', formData);
            // 这里可以添加表单提交逻辑
        } catch (error) {
            console.log('表单校验错误:', error);
        }
    } else {
        emits('update:addQuotaFlag', false);
    }
};
// 添加行（自动填充分类名称）
const handleAddRow = (category) => {
};

// 删除行
const handleDeleteRow = (category, index) => {
    formData.list[category].splice(index, 1);
};

// 监听props变化
watch(() => props.addQuotaFlag, (newVal) => {
    openTipsImportFileModal.value = newVal;
});

</script>

<style scoped lang='scss'>
.add-qt-content {
    .sort-form {
        padding: 0 20px;
    }

    .content-title {
        color: #3d435d;
        display: flex;
        align-items: center;
        margin: 20px 0;
        font-size: 16px;
        font-weight: 600;

        img {
            height: 14px;
            margin-right: 8px;
        }

        button {
            margin-left: auto;
            display: flex;
            align-items: center;
        }
    }

    .ant-form-item {
        margin-bottom: 16px;
    }

    .ant-input,
    .ant-select-selector,
    .ant-input-number {
        border-radius: 4px;
    }

    .ant-textarea {
        border-radius: 4px;
        resize: vertical;
    }

    .list-category {
        margin-bottom: 30px;

        .category-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 10px;
            background-color: #036b64;
            color: #fff;
            border-radius: 10px;
            opacity: 0.7;
            padding: 0 15px;

            :deep(.editable-add-btn) {
                cursor: pointer;
                width: 100px;
                justify-content: flex-end;
                display: flex;
                align-items: center;
                margin: 10px 0;

                iconpark-icon {
                    margin-right: 5px;
                }
            }

            .ant-btn {
                padding: 0 16px;
            }
        }

    }
}
</style>