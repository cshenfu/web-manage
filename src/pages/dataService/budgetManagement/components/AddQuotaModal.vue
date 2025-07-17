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
                                                :options="UNIT_OPTIONS"
                                                :getPopupContainer="trigger => trigger.parentNode" />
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
                                <a-form-item-rest>
                                    <a-table :data-source="formData.list.labor" :columns="tableColumns" bordered
                                        :pagination="false" v-if="formData.list.labor.length">
                                        <template #bodyCell="{ column, record, index }">
                                            <a-input-number style="width: 130px" :min="column.min"
                                                :precision="column.precision" :disabled="column.isdisabled"
                                                v-if="column.dataIndex === 'quantity'" :placeholder="column.placeholder"
                                                v-model:value="record[column.dataIndex]" />
                                            <template
                                                v-if="column.dataIndex === 'operationDelete' && formData.list.labor.length > 1">
                                                <iconpark-icon v-if="formData.list.labor.length > 1"
                                                    @click="handleDeleteRow('labor', index)" :size="16" class="del-cell"
                                                    name="shanjian"></iconpark-icon>
                                            </template>
                                        </template>
                                    </a-table>
                                </a-form-item-rest>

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
                                <a-form-item-rest>
                                    <a-table :data-source="formData.list.equipment" :columns="tableColumns" bordered
                                        :pagination="false" v-if="formData.list.equipment.length">
                                        <template #bodyCell="{ column, record, index }">
                                            <a-form-item-rest>
                                                <a-input-number style="width: 130px" :min="column.min"
                                                    :precision="column.precision" :disabled="column.isdisabled"
                                                    v-if="column.dataIndex === 'quantity'"
                                                    :placeholder="column.placeholder"
                                                    v-model:value="record[column.dataIndex]" />
                                            </a-form-item-rest>

                                            <template
                                                v-if="column.dataIndex === 'operationDelete' && formData.list.equipment.length > 1">
                                                <iconpark-icon v-if="formData.list.mechanical.length > 1"
                                                    @click="handleDeleteRow('equipment', index)" :size="16"
                                                    class="del-cell" name="shanjian"></iconpark-icon>
                                            </template>
                                        </template>
                                    </a-table>
                                </a-form-item-rest>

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
                                <a-form-item-rest>
                                    <a-table :data-source="formData.list.mechanical" :columns="tableColumns" bordered
                                        :pagination="false" v-if="formData.list.mechanical.length">
                                        <template #bodyCell="{ column, record, index }">
                                            <a-form-item-rest>
                                                <a-input-number style="width: 130px" :min="column.min"
                                                    :precision="column.precision" :disabled="column.isdisabled"
                                                    v-if="column.dataIndex === 'quantity'"
                                                    :placeholder="column.placeholder"
                                                    v-model:value="record[column.dataIndex]" />
                                            </a-form-item-rest>
                                            <template
                                                v-if="column.dataIndex === 'operationDelete' && formData.list.mechanical.length > 1">
                                                <iconpark-icon v-if="formData.list.mechanical.length > 1"
                                                    @click="handleDeleteRow('mechanical', index)" :size="16"
                                                    class="del-cell" name="shanjian"></iconpark-icon>
                                            </template>
                                        </template>
                                    </a-table>
                                </a-form-item-rest>
                            </a-form-item>
                        </div>
                    </div>
                    <!-- 系数设置 -->
                    <div class="coefficient-section">
                        <h4 class="content-title">
                            <img src="@/assets/img/user/detail-title.png" alt="" />
                            系数设置
                        </h4>
                        <div class="radio-group">
                            <a-radio-group v-model:value="formData.coefficient.radioValue">
                                <a-radio value="none">无</a-radio>
                                <a-radio value="set">设置</a-radio>
                            </a-radio-group>
                        </div>
                        <template v-if="formData.coefficient.radioValue === 'set'">
                            <a-table :data-source="formData.coefficient.tableData" bordered :pagination="false"
                                :rowKey="(_, index) => index">
                                <a-table-column title="系数条件">
                                    <template #default="{ record, index }">
                                        <a-form-item :name="['coefficient', 'tableData', index, 'condition']"
                                            :rules="[{ required: true, message: '请输入系数条件' }]">
                                            <a-input v-model:value="record.condition" placeholder="请输入系数条件" />
                                        </a-form-item>
                                    </template>
                                </a-table-column>

                                <a-table-column title="人工调整系数">
                                    <template #default="{ record, index }">
                                        <a-form-item :name="['coefficient', 'tableData', index, 'laborRatio']"
                                            :rules="laborRatioRules">
                                            <a-input-number v-model:value="record.laborRatio" :min="0" :step="0.1"
                                                placeholder="0.0" />
                                        </a-form-item>
                                    </template>
                                </a-table-column>

                                <a-table-column title="机械调整系数">
                                    <template #default="{ record, index }">
                                        <a-form-item :name="['coefficient', 'tableData', index, 'machineRatio']"
                                            :rules="machineRatioRules">
                                            <a-input-number v-model:value="record.machineRatio" :min="0" :step="0.1"
                                                placeholder="0.0" />
                                        </a-form-item>
                                    </template>
                                </a-table-column>

                                <a-table-column title="材料调整系数">
                                    <template #default="{ record, index }">
                                        <a-form-item :name="['coefficient', 'tableData', index, 'materialRatio']"
                                            :rules="materialRatioRules">
                                            <a-input-number v-model:value="record.materialRatio" :min="0" :step="0.1"
                                                placeholder="0.0" />
                                        </a-form-item>
                                    </template>
                                </a-table-column>

                                <a-table-column title="" align="center">
                                    <template #default="{ index }">
                                        <iconpark-icon v-if="formData.coefficient.tableData.length > 1"
                                            @click="handleDeleteCoefficientRow(index)" :size="16" class="del-cell"
                                            name="shanjian" />
                                    </template>
                                </a-table-column>
                            </a-table>
                            <div class="category-footer">
                                <span class="editable-add-btn" @click="handleAddCoefficientRow()">
                                    <iconpark-icon name="tianjia"></iconpark-icon>
                                    添加行
                                </span>
                            </div>
                        </template>

                    </div>
                </a-form>
            </template>
        </tips-modal>
        <tips-modal class="add-expense-modal" :width="'980px'" :title="'添加费用项'" :tipType="'success'" :okText="'保存'"
            v-model:openTipsModal="openTipsExpenseModal" v-if="openTipsExpenseModal"
            @handleChangeFileModal="handleChangeExpenseClose">
            <template #contentBody>
                <div class="expense-content">
                    <div class="expense-content-left">
                        <p class="expense-title">{{ openTipsExpenseTitle }}</p>
                        <div class="content-left">
                            <a-tree class="tree-list-self" showLine v-model:selectedKeys="selectedKeys"
                                :tree-data="treeDataSource" :defaultExpandedKeys="defaultExpandedKeys"
                                @select="onSelect">
                            </a-tree>
                            <div class="expand-item">
                                <a-checkbox-group v-model:value="selectExpenseItem" style="width: 100%">
                                    <a-row>
                                        <a-col :span="24" v-for="(item, index) in expenseItemData">
                                            <a-checkbox :disabled="item.disabled" :value="item.value"
                                                @change="(e) => handleChange(e, item)">{{ item.label
                                                }}</a-checkbox>
                                        </a-col>
                                    </a-row>
                                </a-checkbox-group>
                            </div>
                        </div>

                    </div>
                    <div class="expense-content-right">
                        <ul class="expense-right-title">
                            <li>已选</li>
                            <li @click="deleteItem(-1)">清空已选</li>
                        </ul>
                        <ul class="select-list">
                            <li v-for="(item, index) in selecctExpenseComplete" :key="index">
                                <span>{{ item.category }}/{{ item.value }}</span>
                                <iconpark-icon name="shanchu" size="14" class="upload-shanchu"
                                    @click="deleteItem(index)"></iconpark-icon>
                            </li>
                        </ul>
                    </div>
                </div>
            </template>
        </tips-modal>
    </div>
</template>

<script setup>
import { ref, reactive, watch, computed, onMounted } from 'vue';
import TipsModal from '@/components/tipsDialog/TipsModal.vue';
import TreeList from './TreeList.vue';
import { UNIT_OPTIONS, ADD_QUOTA_LIST_HEADER } from '../budget'
import { useRoute } from 'vue-router';
import { message, Upload } from 'ant-design-vue';
import {
    getQuotaCategoryTree,
} from '@/api/modules/sourceData/budgetManagement';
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
    editDataId: {
        type: Object,
        default: () => { },
    }
});
const fieldNames = {
    children: 'children',
    title: 'categoryName',
    key: 'id',
};
const emits = defineEmits(['update:addQuotaFlag']);
const openTipsExpenseModal = ref(false) // 添加费用项
const openTipsExpenseTitle = ref('') // 添加费用项
const openTipsExpenseType = ref(null) // 添加费用项类型
const treeDataSource = ref([]) // 费用项树数据
const selectedKeys = ref([]);// 树选中项
const selectedKeysNode = ref(null);// 树选中项的节点信息
const defaultExpandedKeys = ref([]); // 树默认展开项
const selectExpenseItem = ref([])// 选中的费用项
const expenseItemMap = ref(new Map());// 使用Map建立值到完整数据的索引
const selectedItemsMap = reactive(new Map());// 使用 Map 存储选中项
const expenseItemData = ref([
    { label: "400t", value: "400t" },
    { label: "600t", value: "600t" },
    { label: "700t", value: "700t" },
    { label: "800t", value: "800t" },
    { label: "900t", value: "900t" },
]) // 费用项options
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
        labor: [
            { id: 1, category: "400t", categoryId: "400t" },
            { id: 2, category: "600t", categoryId: "600t" },
            { id: 3, category: "700t", categoryId: "700t" },
            { id: 4, category: "800t", categoryId: "800t" },
        ],      // 人工清单
        equipment: [],  // 设备材料清单
        mechanical: [], // 机械清单
    },
    coefficient: {
        radioValue: 'none', // 'none'：无系数；'set'：自定义系数
        tableData: [
            {
                condition: '',      // 系数条件（输入框）
                laborRatio: 1.0,   // 人工调整系数（数字框）
                machineRatio: 1.0, // 机械调整系数（数字框）
                materialRatio: 1.0 // 材料调整系数（数字框）
            }
        ]
    }
});

// 系数规则复用
const laborRatioRules = [
    { required: true, message: '人工调整系数必填' },
    { type: 'number', message: '必须为有效数字' },
    { validator: (_, value) => value >= 0 ? Promise.resolve() : Promise.reject('不能为负数') }
];
const machineRatioRules = [
    { required: true, message: '机械调整系数必填' },
    { type: 'number', message: '必须为有效数字' },
    { validator: (_, value) => value >= 0 ? Promise.resolve() : Promise.reject('不能为负数') }
];

const materialRatioRules = [
    { required: true, message: '材料调整系数必填' },
    { type: 'number', message: '必须为有效数字' },
    { validator: (_, value) => value >= 0 ? Promise.resolve() : Promise.reject('不能为负数') }
];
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
// 校验系数表格数据：每行至少有一个系数不等于1
const validateCoefficients = (tableData) => {
    return tableData.every(row => {
        return row.laborRatio !== 1 ||
            row.machineRatio !== 1 ||
            row.materialRatio !== 1;
    });
};

// 提交处理
const handleChangeClose = async (val) => {
    if (val) {
        try {
            // 表单校验
            await formRef.value.validateFields();
            if (!validateCoefficients(formData.coefficient.tableData)) {
                message.error('每行数据必须至少有一个系数（人工、机械或材料）不等于1！');
                return;
            }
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
const handleAddRow = async (category) => {
    openTipsExpenseType.value = category
    openTipsExpenseTitle.value = category == 'labor' ? '人工' : category == 'equipment' ? '设备材料' : '机械'
    openTipsExpenseModal.value = true
    await getTreeData()
    console.log('关闭费用项', expenseItemData.value);
};

// 删除行
const handleDeleteRow = (category, index) => {
    formData.list[category].splice(index, 1);
};
// 添加系数行
const handleAddCoefficientRow = () => {
    formData.coefficient.tableData.push({
        condition: '',
        laborRatio: 1.0,
        machineRatio: 1.0,
        materialRatio: 1.0,
    })
};

// 删除系数行
const handleDeleteCoefficientRow = (index) => {
    if (formData.coefficient.tableData.length > 1) {
        formData.coefficient.tableData.splice(index, 1);
    } else {
        console.log('至少保留一行系数配置');
    }
};
// 选择费用项弹窗
const handleChangeExpenseClose = (val) => {
    if (val) {
        openTipsExpenseModal.value = false;
        if (openTipsExpenseType.value && selecctExpenseComplete.value.length) {
            const category = openTipsExpenseType.value;
            const newItems = selecctExpenseComplete.value.map(item => ({
                category: item.category,
                categoryId: item.value,
                quantity: 1 // 默认数量
            }));

            // 合并到表单数据中
            formData.list[category] = [...formData.list[category], ...newItems];
            console.log('数据呢', formData.list[category]);

        }

    } else {
        openTipsExpenseModal.value = false;

    }
    // 弹窗关闭，恢复到默认值
    resetExpenseModalState()
}
// 重置弹窗状态
const resetExpenseModalState = () => {
    openTipsExpenseTitle.value = '';
    openTipsExpenseType.value = null;
    treeDataSource.value = [];
    selectedKeys.value = [];
    selectedKeysNode.value = null;
    defaultExpandedKeys.value = [];
    selectExpenseItem.value = [];
    selectedItemsMap.clear();
    expenseItemData.value = [];
};

const onSelect = (key, e) => {
    selectedKeys.value = key;
    selectedKeysNode.value = e
    console.log(selectedKeys.value, 'onSelect', e);
    // Todo 需要请求后台接口
    // expenseItemData.value = handleExpenseItemOptions(openTipsExpenseType.value, expenseItemData.value)
};
// 计算属性：转换为数组供视图使用
const selecctExpenseComplete = computed(() => {
    return Array.from(selectedItemsMap.values());
});

// 更新索引映射
const updateItemMap = () => {
    const map = new Map();
    expenseItemData.value.forEach(item => {
        // Todo需要更改字段值，可能不是value
        map.set(item.value, item);
    });
    expenseItemMap.value = map;
};
// 初始化索引
updateItemMap();
// 处理复选框变化
const handleChange = (e, item) => {
    const checked = e.target.checked;
    if (checked) {
        selectedItemsMap.set(item.value, {
            ...item,
            category: selectedKeysNode.value?.node?.categoryName || '',
        });
    } else {
        selectedItemsMap.delete(item.value);
    }
};
// 删除按钮
const deleteItem = (index) => {
    if (index === -1) {
        selectedItemsMap.clear();
        selectExpenseItem.value = [];
        return;
    }
    const selectedArray = Array.from(selectedItemsMap.values());
    const itemToDelete = selectedArray[index];
    const itemValue = itemToDelete?.value;
    if (selectedItemsMap.has(itemValue)) {
        selectedItemsMap.delete(itemValue);
    }

    selectExpenseItem.value = selectExpenseItem.value.filter(
        value => value !== itemValue
    );
    if (selectedItemsMap.size === 0) {
        selectedKeys.value = [];
    }
};
// 合并默认配置和自定义配置
const normalizeNode = (node, fields) => {
    return {
        ...node,
        title: node[fields.title],
        key: node[fields.key],
        children: node[fields.children]?.map(child =>
            normalizeNode(child, fields) // 递归处理子节点
        )
    }
}
// 获取左侧树的数据
const getTreeData = async () => {
    try {
        let quotaCatalogId = route.query.id;
        const res = await getQuotaCategoryTree(quotaCatalogId);
        if (res.code == 200 && res.data?.length > 0) {
            treeDataSource.value = res.data.map(node =>
                normalizeNode(node, fieldNames)
            )
            defaultExpandedKeys.value = treeDataSource.value && treeDataSource.value.length > 0 ? [treeDataSource.value[0].id] : []
        } else {
            treeDataSource.value = [];
        }
    } catch (error) {
        console.log('获取左侧树报错了', error);
    }
};
// 处理费用是否可以选中，要跟进form中list中所对应字段分类的数据已存在的，expenseItemData中的数据需要禁用
const handleExpenseItemOptions = (category, options) => {
    let data = formData.list[category]
    const existingCategories = new Set(
        data.map(item => item.categoryId)
    );

    let result = options.map(item => ({
        ...item,
        disabled: existingCategories.has(item.value)
    }));
    return result
}
// 监听expenseItemData变化，更新索引
watch(expenseItemData, () => {
    updateItemMap();
});

// 监听props变化
watch(() => props.addQuotaFlag, (newVal) => {
    openTipsImportFileModal.value = newVal;
});
onMounted(()=>{
    if(props.editDataId){
        console.log('编辑需要赋值',);
        
    }
})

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

            .ant-btn {
                padding: 0 16px;
            }
        }

    }

    .del-cell {
        cursor: pointer;
    }

    .category-footer {
        display: flex;
        justify-content: end;
    }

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

    .expense-content {
        margin-top: 24px;
        display: flex;
        align-items: flex-start;
        justify-content: space-between;

        .expense-content-left {
            .expense-title {
                padding: 4px 0;
                margin-bottom: 10px;
            }

            :deep(.tree-list-self) {
                width: 60%;
                padding: 15px !important;
                height: calc(60vh);
                overflow-y: auto;
                border: 1px solid #ccc;
            }

            :deep(.ant-tree-node-selected) {
                background-color: #E5F0EF;
                color: #036b64;
            }

            .content-left {
                display: flex;

                .expand-item {
                    width: 40%;
                    padding: 5px;
                    border: 1px solid #ccc;
                    border-left: none;
                    border-radius: 6px
                }
            }
        }

        .expense-content-left,
        .expense-content-right {
            width: 50%;
        }

        .expense-content-right {
            flex: 1;
            margin-left: 20px;
            height: 100px;

            .expense-right-title {
                display: flex;
                align-items: center;
                justify-content: space-between;
                margin-bottom: 10px;

                li {
                    color: #036b64;

                    &:nth-child(2) {
                        cursor: pointer;
                        background-color: #036b64;
                        color: #fff;
                        padding: 4px 10px;
                        border-radius: 4px;
                    }
                }
            }

            .select-list {
                border: 1px solid #ccc;
                padding: 5px;
                height: calc(60vh);
                overflow-y: auto;

                li {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
            }
        }
    }
}
</style>