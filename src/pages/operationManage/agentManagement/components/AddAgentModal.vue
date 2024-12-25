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
            <template #customTitle>添加代理</template>
            <template #contentBody>
                <a-form
                    :colon="false"
                    class="agent-form"
                    ref="addAgentFormRef"
                    :model="addAgentForm"
                    :labelCol="labelCol"
                    :rules="rules"
                    labelAlign="left"
                >
                    <a-form-item
                        label="代理名称"
                        name="name"
                    >
                        <a-input
                            v-model:value="addAgentForm['name']"
                            placeholder="请输入代理名称"
                        ></a-input>
                    </a-form-item>
                    <a-form-item
                        label="代理账号"
                        name="account"
                    >
                        <a-input
                            v-model:value="addAgentForm['account']"
                            placeholder="请输入代理账号"
                        ></a-input>
                    </a-form-item>
                    <a-form-item
                        label="联系人"
                        name="contactName"
                    >
                        <a-input
                            v-model:value="addAgentForm['contactName']"
                            placeholder="请输入联系人姓名"
                        ></a-input>
                    </a-form-item>
                    <a-form-item
                        label="手机号码"
                        name="contactTel"
                    >
                        <a-input
                            v-model:value="addAgentForm['contactTel']"
                            placeholder="请输入联系人手机号码"
                            maxLength="11"
                        ></a-input>
                    </a-form-item>
                    <a-form-item
                        label="邮箱"
                        name="email"
                    >
                        <a-input
                            v-model:value="addAgentForm['email']"
                            placeholder="请输入联系人邮箱"
                        ></a-input>
                    </a-form-item>
                    <a-form-item
                        label="部门"
                        name="dept"
                    >
                        <a-input
                            v-model:value="addAgentForm['dept']"
                            placeholder="请输入联系人所在部门"
                        ></a-input>
                    </a-form-item>
                    <a-form-item
                        label="职务"
                        name="post"
                    >
                        <a-input
                            v-model:value="addAgentForm['post']"
                            placeholder="请输入联系人职务"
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
    import { isPhone,isEamil} from '@/utils/regular'
    const props = defineProps({
        openTipsManageModal: {
            type: Boolean,
            default: false,
        },
        selectDataId: {
            type: Number,
        },
    });
    const emits = defineEmits(['update:openTipsManageModal','updateAgentList']);

    const validateContactTel = async (_rult, value) => {
        if (value) {
            if (isPhone(value)) {
                return Promise.resolve();
            } else {
                return Promise.reject('请输入正确格式的联系电话');
            }
        } else {
            return Promise.reject('请输入联系电话');
        }
    };

    const validateContactEmail= async (_rult, value) => {
        if (value) {
            if (isEamil(value)) {
                return Promise.resolve();
            } else {
                return Promise.reject('请输入正确格式的邮箱');
            }
        } else {
            return Promise.resolve();
        }
    };

    const addAgentFormRef = ref(null);
    const agentId = ref(null);
    const rules = {
        name: [{ required: true, message: '请输入代理名称', trigger: 'blur' }],
        account: [{ required: true, message: '请输入代理账号', trigger: 'blur' }],
        contactName: [{ required: true, message: '请输入联系人姓名', trigger: 'blur' }],
        contactTel: [{ required: true, validator: validateContactTel, trigger: 'blur' }],
        email: [{ required: false, validator: validateContactEmail,trigger: 'blur' }],
        dept: [{ required: false, message: '请输入联系人所在部门', trigger: 'blur' }],
        post: [{ required: false, message: '请输入联系人职务', trigger: 'blur' }],
    }
    // 添加代理
    const addAgentForm = ref({
        name:'',
        account:'',
        contactName:'',
        contactTel:'',
        email:'',
        dept:'',
        post:'',
    });
    const labelCol = {
        style: {
            width: '70px',
            marginRight: '6px',
        },
    };
    // 提交校验新增代理
    const handleBindDeviceModal = (val) => {
        if (val) {
            addAgentFormRef.value
                .validateFields()
                .then(async() => {
                    let data = {
                        ...addAgentForm.value,
                    }
                    let messageStr= '添加代理成功',res

                    if (agentId.value) {
                        data.id = agentId.value;
                        messageStr = '编辑代理成功'
                    }
                    agentId.value? res = await updateAgent(data) : res = await addAgent(data)
                    if(res.data) {
                        message.success(messageStr)
                        emits('update:openTipsManageModal', false);
                        emits('updateAgentList')
                        addAgentFormRef.value.resetFields();
                    }
                })
                .catch((error) => {
                    console.log('错误', error);
                    return;
                });
        } else {
            emits('update:openTipsManageModal', val);
            addAgentFormRef.value.resetFields();
        }
    };
    // 获取代理详情
    const getData = async() => {
        try {
            let res = await getAgentDetail(props.selectDataId)
            if(res.code ==200 && res.data) {
                addAgentForm.value = {...res.data}
            }
        } catch (error) {
            
        }
    }
    onBeforeMount(() => {
        agentId.value = props.selectDataId;
        if(agentId.value) {
            getData()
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
