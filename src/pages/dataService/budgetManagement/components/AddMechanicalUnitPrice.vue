<template>
    <div class="add-mc-content">
        <tips-modal :width="'900px'" :title="title" :tipType="'success'" :okText="'保存'" class="add-mc-modal"
            v-model:openTipsModal="openTipsImportFileModal" @handleChangeFileModal="handleChangeClose">
            <template #contentBody>
                <a-form class="sort-form" ref="openFormRef" :model="openFormData" :labelCol="labelCol" :rules="rules"
                    labelAlign="left">
                    <a-form-item label="所属分类" name="selectPricetName">
                        <span>{{ openFormData.selectPricetName }}</span>
                    </a-form-item>
                    <a-form-item label="编号" name="code">
                        <template v-if="!editDataId">
                            <a-row>
                                <a-col :span="24">
                                    <a-radio-group v-model:value="openFormData.code" name="radioGroup">
                                        <a-radio :disabled="item.disabled" :value="item.value"
                                            v-for="item in ADD_CODE_OPTIONS" :key="item.value">{{ item.label
                                            }}</a-radio>
                                    </a-radio-group>
                                </a-col>
                            </a-row>
                            <a-row>
                                <a-col :span="24">
                                    <a-form-item-rest>
                                        <a-input v-if="openFormData.code == 2" :placeholder="'请输入名称'"
                                            v-model:value="openFormData.codeInput" style="width: 50%;margin-top: 10px;" />
                                    </a-form-item-rest>
                                </a-col>
                            </a-row>

                        </template>
                        <span v-else>{{ openFormData.code }}</span>
                    </a-form-item>
                    <a-form-item label="名称" name="unitPriceName">
                        <a-input :placeholder="'请输入名称'" v-model:value="openFormData.unitPriceName" style="width: 50%" />
                    </a-form-item>
                    <a-form-item label="计量单位" name="unit">
                        <a-select style="width: 50%" :placeholder="'请选择计量单位'" :options="UNIT_OPTIONS"
                            v-model:value="openFormData.unit">
                        </a-select>
                    </a-form-item>
                    <a-form-item label="型号" name="model">
                        <a-input :placeholder="'请输入型号'" v-model:value="openFormData.model" style="width: 50%" />
                    </a-form-item>
                    <a-form-item label="单价" name="unitPrice">
                        <a-input :placeholder="'自动计算'" disabled v-model:value="openFormData.unitPrice"
                            style="width: 50%" />
                    </a-form-item>
                    <a-form-item label="关联费用" name="relatedExpenses">
                        <a-form-item-rest>
                            <a-table :data-source="openFormData.relatedExpenses" :columns="columns" bordered
                                :pagination="false" style="width: 100%;" :customRow="(record, index) => ({
                                    key: record.code,
                                })">
                                <template #bodyCell="{ column, record, index }">
                                    <div class="cell-wrapper">
                                        <a-input-number v-if="column.dataIndex === 'quantity'"
                                            v-model:value="record.quantity" placeholder="请输入数量" :min="column.min"
                                            :precision="2" style="width: 120px" />
                                        <span v-else>{{ record[column.dataIndex] }}</span>
                                    </div>
                                </template>
                            </a-table>
                        </a-form-item-rest>

                    </a-form-item>
                </a-form>
            </template>
        </tips-modal>
    </div>
</template>

<script setup>
import { ref, reactive, watch, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
import TipsModal from '@/components/tipsDialog/TipsModal.vue';
import { ADD_CODE_OPTIONS, UNIT_OPTIONS } from '../budget'
import { useRoute } from 'vue-router';
const route = useRoute();
const props = defineProps({
    addMechanicalUnitPriceFlg: {
        type: Boolean,
        default: false,
    },
    selectPricetName: {
        type: String,
    },
    editDataId: {
        type: Object,
        default: () => ({})
    }

});
const emits = defineEmits(['update:addMechanicalUnitPriceFlg','getAddMechanicalData']);
// 校验输入code的情况
const validatorCode = (rule, value, callback) => {
    return new Promise((resolve, reject) => {
        if ((openFormData.code == 2) && !openFormData.codeInput) {
            reject('请输入编号');
        } else {
            resolve();
        }
    });
}
// 校验表格中的数据
const validatorNumber = (rule, value, callback) => {
    return new Promise((resolve, reject) => {
        const invalidItem = value.find(item => {
            const quantity = item.quantity;
            return (
                quantity === null ||
                quantity === undefined ||
                quantity === '' ||
                isNaN(Number(quantity)) ||
                Number(quantity) <= 0
            );
        });

        if (invalidItem) {
            reject('请为所有费用输入有效的数量');
        } else {
            resolve();
        }
    });
}
const RELATED_EXPENSES = [
    { type: '第一类费用', code: 'JXQT0001', name: '折旧费', unit: '元' },
    { type: '第一类费用', code: 'JXQT0002', name: '设备修理费', unit: '元' },
    { type: '第一类费用', code: 'JXQT0003', name: '安装拆卸费', unit: '元' },
    { type: '第二类费用', code: 'RG0001', name: '高级技工', unit: '工日' },
    { type: '第二类费用', code: 'RG0002', name: '技工', unit: '工日' },
    { type: '第二类费用', code: 'CL0187', name: '汽油', unit: 'kg' },
    { type: '第二类费用', code: 'CL0019', name: '柴油', unit: 'kg' },
    { type: '第二类费用', code: 'ZHDJ0001', name: '电', unit: 'kWh' },
    { type: '第二类费用', code: 'SJ0001', name: '水', unit: 'm³' },
    { type: '其他费用', code: 'JXQT0008', name: '其他费用', unit: '元' },
];
const columns = [
    {
        title: '费用类型', dataIndex: 'type', align: 'center', customCell: (_, index) => {
            return {
                rowSpan: nameRowSpan.value[index],
            };
        },
    },
    { title: '费用编号', dataIndex: 'code', align: 'center' },
    { title: '费用名称', dataIndex: 'name', align: 'center' },
    { title: '单位', dataIndex: 'unit', align: 'center' },
    {
        title: '数量',
        dataIndex: 'quantity',
        align: 'center',
        min: 0,
    },
];
const title = ref('新增数据')
const openTipsImportFileModal = ref(props.addMechanicalUnitPriceFlg);
const openFormRef = ref(null);
const openFormData = reactive({
    selectPricetName: null,
    code: 1,
    codeInput: '',
    unit: null,
    model: '',
    unitPrice: '',
    relatedExpenses: RELATED_EXPENSES.map(item => ({ ...item, quantity: '' }))
})
const rules = {
    selectPricetName: [{ required: true, trigger: 'blur' }],
    code: [{ required: true, trigger: 'blur', validator: validatorCode }],
    unitPriceName: [{ required: true, message: '请输入名称', trigger: 'blur' }],
    unit: [{ required: true, message: '请选择单位', trigger: 'blur' }],
    model: [{ required: true, message: '请输入型号', trigger: 'blur' }],
    relatedExpenses: [{ required: true, trigger: ['blur'], validator: validatorNumber }],
}
// 计算合并规则
const computedRowSpan = (data, key) => {
    // console.log(data);
    const rowSpanData = Array(data.length).fill(1);
    let i = 0;
    while (i < data.length) {
        let count = 1;
        while (i + count < data.length && data[i][key] === data[i + count][key]) {
            rowSpanData[i + count] = 0;
            count++;
        }
        rowSpanData[i] = count;
        i += count;
    }
    return rowSpanData;
};
const nameRowSpan = ref([]);
nameRowSpan.value = computedRowSpan(
    openFormData.relatedExpenses,
    'type',
);
const labelCol = {
    style: {
        width: '100px',
        marginRight: '6px',
    },
};
const handleChangeClose = async (val) => {
    if (val) {
        openFormRef.value.validateFields().then(() => {
            emits('getAddMechanicalData',openFormData)
            emits('update:addMechanicalUnitPriceFlg', false);
            console.log('检验成功', openFormData);
        }).catch((error) => {
            console.log('错误', error);
        })

    } else {
        emits('update:addMechanicalUnitPriceFlg', false);
    }
};
watch([() => props.addMechanicalUnitPriceFlg], ([valFlg, oldFlg]) => {
    openTipsImportFileModal.value = valFlg;
});

onBeforeMount(() => {
    openFormData.selectPricetName = props.selectPricetName || 'sssss';
    if (props.editDataId) {
        title.value = '编辑数据'
        // Todo需要调详情接口
        Object.assign(openFormData, props.editDataId);
        openFormData.relatedExpenses = RELATED_EXPENSES.map(item => ({ ...item, quantity: '' }))
        console.log('获取详情', props.editDataId, route.query.id);

    }
})
onMounted(() => {
})
watchEffect(() => {
})

</script>
<style scoped lang='scss'>
.add-mc-content {
    .add-mc-modal {
        // height: 600px;
        // overflow: hidden;
        // :deep(.ant-modal) {
        //     height: 800px;
        //     overflow-y: auto;
        // }
    }
}
</style>