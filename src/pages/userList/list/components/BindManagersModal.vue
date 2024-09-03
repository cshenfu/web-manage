<template>
    <!-- 管理员设置 -->
    <tips-modal
        tipType="success"
        class="tip-content-modal"
        :okText="'保存'"
        :openTipsModal.sync="openManageSetModal"
        @handleChangeFileModal="handleManageModal"
        :width="'490px'"
    >
        <template #customTitle>{{ tipMangeTitle }}</template>
        <template #contentBody>
            <a-form
                :colon="false"
                class="manage-form"
                ref="manageFormRef"
                :model="manageformState"
                :labelCol="labelCol"
                labelAlign="left"
            >
                <a-form-item label="当前客户" name="customer">
                    <div class="name-detail manage-detail">
                        <p>{{ manageformState.companyName }}</p>
                        <p>账号：{{ manageformState.companyAccount }}</p>
                    </div>
                </a-form-item>
                <a-form-item
                    label="姓名"
                    name="contactName"
                    :rules="[{ required: true, message: '请输入管理员姓名', trigger: 'blur' }]"
                >
                    <a-input
                        v-model:value="manageformState.contactName"
                        placeholder="请输入管理员姓名"
                    />
                </a-form-item>
                <a-form-item
                    label="手机号码"
                    name="contactPhone"
                    :rules="[{ required: true, trigger: 'change', validator: validatePhone }]"
                >
                    <a-input
                        v-model:value="manageformState.contactPhone"
                        :maxlength="11"
                        placeholder="请输入管理员手机号码"
                    />
                </a-form-item>
                <a-form-item
                    label="部门"
                    name="dept"
                    :rules="[{ required: false, trigger: 'change',}]"
                >
                    <a-input
                        v-model:value="manageformState.dept"
                        placeholder="请输入部门"
                    />
                </a-form-item>
                <a-form-item
                    label="职位"
                    name="job"
                    :rules="[{ required: false, trigger: 'change',}]"
                >
                    <a-input
                        v-model:value="manageformState.job"
                        placeholder="请输入职位"
                    />
                </a-form-item>
                <a-form-item label="原因" name="reason">
                    <a-textarea
                        :auto-size="{ minRows: 2, maxRows: 5 }"
                        v-model:value="manageformState.reason"
                        placeholder="请输入原因"
                    />
                </a-form-item>
            </a-form>
        </template>
    </tips-modal>
</template>

<script setup>
import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
import TipsModal from './TipsModal.vue';
import {getAdminList,bindAdmin} from '@/api/modules/user'
import { message } from 'ant-design-vue';
const props = defineProps({
    openManageSetModal: {
        type: Boolean,
        default: false
    },
    companyData: {
        type: Object,
        default: () => {}
    
    }
})
const emits = defineEmits(["update:openManageSetModal","refreshList"])
const labelCol = {
    style: {
        width: '70px',
        marginRight: '6px',
    },
};
    // 管理员表单
    const manageFormRef = ref(null);
    const tipMangeTitle = '管理员设置';
    const manageformState = ref({
        id:null,
        companyName:'',
        companyAccount:'',
        contactName:'',
        contactPhone:'',
        dept:'',
        job:'',
        reason:'',

    })
    const validatePhone = (rule, value) => { 
        if(!value)return  Promise.reject('请输入管理员手机号码');
        const reg = /^((13[0-9])|(14[5|7])|(15([0-3]|[5-9]))|(16[6])|(17[0,5-6])|(18[0-9])|(19[8|9]))\d{8}$/; // 正则表达式，校验手机号          
        if (!reg.test(value)) {
            return Promise.reject('请输入正确的手机号');
        }
        return Promise.resolve();
    };
    // 提交管理设置
    const submitManageSet = async() => {
        let {contactName,contactPhone,reason,id,job,dept} = manageformState.value
        let data = {
            id,
            companyId:manageformState.value.companyId,
            contactName,contactPhone,reason,job,dept
        }
        try {
            let res = await bindAdmin(data)
            if(res.data) {
                message.success("设置管理员成功");
                emits('update:openManageSetModal',!props.openManageSetModal)
                manageFormRef.value.resetFields()
                emits('refreshList')
            }
        } catch (err) {
            console.log('提交管理设置', err);
        }
    };
    // 校验数据
    const handleManageModal = (val) => {
        if (val) {
            manageFormRef.value
                .validateFields()
                .then(() => {
                    submitManageSet();
                })
                .catch((error) => {
                    console.log('错误', error);
                });
        } else {
            manageFormRef.value.resetFields();
            emits('update:openManageSetModal', val);
        }
        console.log('管理员设置', val);
    };
    // 查询系统管理员
    const getAdminListHandle = async (val) => {
        // 接口返回信息不全（没有管理员信息）；
        const res = await getAdminList(val);
        if (res.data) {
            console.log('查询系统管理员', res);
            manageformState.value = res.data;
        }
    };
    onBeforeMount(() => {});
    onMounted(() => {});
    watchEffect(() => {
        if (props.openManageSetModal) {
            console.log('ssssss', props.companyData);
            getAdminListHandle(props.companyData.companyId)
            // manageformState.value = props.companyData;
            // manageformState.value.contactName = props.companyData.accountManagerName;
            // manageformState.value.contactPhone = props.companyData.accountManagerTel;
        }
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
    .manage-detail {
        border: none;
    }
</style>
