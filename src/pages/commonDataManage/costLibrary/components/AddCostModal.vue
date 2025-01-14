<template>
    <div>
        <tips-modal
            :width="'490px'"
            tipType="success"
            class="tip-content-modal"
            :okText="'保存'"
            :openTipsModal.sync="openTipsManageModal"
            @handleChangeFileModal="handleBindDeviceModal"
        >
            <template #customTitle>{{ modalTitle }}</template>
            <template #contentBody>
                <a-form
                    :colon="false"
                    class="agent-form"
                    ref="addCostFormRef"
                    :model="addCostForm"
                    :labelCol="labelCol"
                    :rules="rules"
                    labelAlign="left"
                >
                <a-form-item  
                    label="类型"
                    name="type">
                    <a-radio-group v-model:value="addCostForm['type']" :options="typeOptions" />
                </a-form-item>
                    <a-form-item
                        label="费用名称"
                        name="name"
                    >
                        <a-input
                            :disabled="costDefaultData?.id?true:false"
                            @blur="checkCostName"
                            v-model:value="addCostForm['name']"
                            placeholder="请输入费用名称"
                        ></a-input>
                    </a-form-item>
                    <a-form-item
                        label="单位"
                        name="unit"
                    >
                        <a-input
                            :disabled="costDefaultData?.id?true:false"
                            v-model:value="addCostForm['unit']"
                            placeholder="请输入单位"
                        ></a-input>
                    </a-form-item>
                    <a-form-item
                        label="默认值"
                        name="default"
                    >
                        <a-input
                            v-model:value="addCostForm['default']"
                            placeholder="请输入默认值"
                        ></a-input>
                    </a-form-item>
                    <a-form-item
                        label="最大值"
                        name="max"
                    >
                        <a-input
                            v-model:value="addCostForm['max']"
                            placeholder="请输入最大值"
                        ></a-input>
                    </a-form-item>
                    <a-form-item
                        label="最小值"
                        name="min"
                    >
                        <a-input
                            v-model:value="addCostForm['min']"
                            placeholder="请输入最小值"
                        ></a-input>
                    </a-form-item>
                </a-form>
            </template>
        </tips-modal>
    </div>
</template>

<script setup>
    import {
        ref,
        reactive,
        toRefs,
        onBeforeMount,
        onMounted,
        watch,
        computed,
        nextTick,
    } from 'vue';
    import { useRoute, useRouter } from 'vue-router';
    import { message } from 'ant-design-vue';
    import dayjs from 'dayjs';
    import TipsModal from '@/components/tipsDialog/TipsModal.vue';
    import {addAgent,updateAgent,getAgentDetail} from '@/api/modules/agentManagement/agentList'
    const props = defineProps({
        openTipsManageModal: {
            type: Boolean,
            default: false,
        },
        selectData: {
            type: Object,
        },
    });
    const emits = defineEmits(['update:openTipsManageModal','updateCostList']);
    // 类型选项
    const typeOptions = [
        {
            label:'通用',
            value: 1,
        },
        {
            label:'风电',
            value: 2,
        },
        {
            label:'光伏',
            value: 3,
        }
    ]
    const modalTitle = ref('新增')
    const addCostFormRef = ref(null);
    const costDefaultData = ref(null);
    const rules = {
        type: [{ required: true, message: '请选择类型', trigger: 'change' }],
        name: [{ required: true, message: '请输入费用名称', trigger: 'blur' }],
        unit: [{ required: true, message: '请输入单位', trigger: 'blur' }],
        default: [{ required: true, message: '请输入默认值', trigger: 'blur' }],
        max: [{ required: true, message: '请输入最大值',  trigger: 'blur' }],
        min: [{ required: true,message: '请输入最小值',trigger: 'blur' }],
    }
    // 添加代理
    const addCostForm = ref({
        type:'',
        name:'',
        unit:'',
        default:'',
        max:'',
        min:''
    });
    const labelCol = {
        style: {
            width: '70px',
            marginRight: '6px',
        },
    };
    // 校验费用名称
    const checkCostName = (e)=> {
        console.log('校验名称',e.target.value);
        
    }
    // 提交校验数据
    const handleBindDeviceModal = (val) => {
        console.log('----',val);
        if (val) {
            addCostFormRef.value
                .validateFields()
                .then(async() => {
                    let data = {
                        ...addCostForm.value,
                    }
                    let messageStr= '添加代理成功',res

                    if (costDefaultData.value.id) {
                        data.id = costDefaultData.value;
                        messageStr = '编辑代理成功'
                    }
                    costDefaultData.value.id? res = await updateAgent(data) : res = await addAgent(data)
                    if(res.data) {
                        message.success(messageStr)
                        emits('update:openTipsManageModal', false);
                        emits('updateCostList')
                        addCostFormRef.value.resetFields();
                    }
                })
                .catch((error) => {
                    console.log('错误', error);
                });
        } else {
            emits('update:openTipsManageModal', val);
            addCostFormRef.value.resetFields();
        }
    };
    // 获取代理详情
    const getData = async() => {
        try {
            let res = await getAgentDetail(props.selectData.id)
            if(res.code ==200 && res.data) {
                addCostForm.value = {...res.data}
            }
        } catch (error) {
            
        }
    }
    onBeforeMount(() => {
        costDefaultData.value = props.selectData;
        if(costDefaultData.value) {
            modalTitle.value=   "更新"
            // getData()
        }
    });
    onMounted(() => {
        //console.log('3.-组件挂载到页面之后执行-------onMounted')
    });
</script>
<style scoped lang="scss">
    .name-detail {
        width: 358px;
        background: #ffffff;
        border-radius: 4px;
        padding: 5px 12px;
        border: 1px solid #d2d5e1;
        p {
            font-size: 12px;
            color: #363b4d;
            line-height: 20px;
        }
    }
    .name-tip {
        font-size: 12px;
        color: #7c8294;
        line-height: 12px;
        margin-top: 8px;
    }
    .has-bind-clor {
        color: #036b64;
    }
    .operation-type {
        font-size: 12px;
        color: #363b4d;
        line-height: 12px;
    }
    .manage-detail {
        border: none;
    }
</style>
