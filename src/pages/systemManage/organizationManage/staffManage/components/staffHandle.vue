<template>
    <a-modal
        v-model:visible="props.isVisibile"
        :title="props.isEdit ? '编辑员工' : '添加员工'"
        :confirm-loading="confirmLoading"
        @ok="handleOk"
        @cancel="handleCancel"
        :okText="'保存'"
    >
        <a-form
            :model="formState"
            name="basic"
            :label-col="{ span: 4 }"
            :wrapper-col="{ span: 19, offset: 1 }"
            autocomplete="off"
            ref="confirmFormRef"
            @finish="onFinish"
            @finishFailed="onFinishFailed"
            style="margin-top: 20px"
            class="confirm-form-template"
        >
            <a-form-item
                label="选择部门"
                name="department"
                :rules="[{ required: true, message: 'Please input your username!' }]"
            >
                <a-select
                    v-model:value="formState.department"
                    show-search
                    placeholder=""
                    style="width: 100%"
                    :options="[
                        {
                            value: 1,
                            label: '管理员',
                        },
                    ]"
                    :filter-option="filterOption"
                ></a-select>
            </a-form-item>
            <a-form-item
                label="员工姓名"
                name="username"
                :rules="[{ required: true, message: 'Please input your username!' }]"
            >
                <a-input v-model:value="formState.username" />
            </a-form-item>
            <a-form-item
                label="员工账号"
                name="username"
                class="form-item-relative"
                :rules="[{ required: true, message: 'Please input your username!' }]"
            >
                <a-input disabled v-model:value="formState.username" />
                <span class="form-item-absolute">{{ props.isEdit ? '重置' : '自动生成' }}</span>
            </a-form-item>
            <a-form-item
                label="账号密码"
                name="password"
                class="form-item-relative"
                v-if="props.isEdit"
                :rules="[{ required: true, message: 'Please input your password!' }]"
            >
                <a-input disabled v-model:value="formState.password" />
                <span class="form-item-absolute">重置</span>
            </a-form-item>
            <a-form-item
                label="手机号码"
                name="username"
                class="form-item-relative"
                :rules="[{ required: true, message: '请输入手机号码!' }]"
            >
                <a-input-number
                    :disabled="!!props.isEdit"
                    style="width: 100%"
                    :controls="false"
                    v-model:value="formState.username"
                />
                <span class="form-item-absolute" v-if="props.isEdit">解绑</span>
            </a-form-item>
        </a-form>
    </a-modal>
</template>
<script setup>
    import { ref, reactive } from 'vue';
    const emits = defineEmits(['changeVisibile']);
    const props = defineProps({
        isEdit: {
            type: Boolean,
            default: false,
        },
        isVisibile: {
            type: Boolean,
            default: false,
        },
    });
    const confirmFormRef = ref();
    const formState = reactive({
        username: '',
        password: '',
        remember: true,
        department: '',
    });
    const onFinish = (values) => {
        console.log('Success:', values);
    };
    const onFinishFailed = (errorInfo) => {
        console.log('Failed:', errorInfo);
    };
    const confirmLoading = ref(false);
    const handleOk = () => {
        emits('changeVisibile');
        confirmLoading.value = true;
        setTimeout(() => {
            confirmLoading.value = false;
        }, 2000);
    };
    const handleCancel = () => {
        confirmFormRef.value.resetFields();
        emits('changeVisibile');
    };
    const filterOption = (input, option) => {
        return option.value.toLowerCase().indexOf(input.toLowerCase()) >= 0;
    };
</script>
<style scoped lang="scss">
    .form-item-relative {
        position: relative;
        .form-item-absolute {
            position: absolute;
            height: 100%;
            right: 0;
            line-height: 32px;
            padding: 0 12px;
            font-size: 12px;
            color: #036b64;
            cursor: pointer;
        }
    }
    .confirm-form-template {
        :deep(.ant-input[disabled]) {
            background-color: #fff;
        }
        :deep(.ant-input-number-disabled) {
            background-color: #fff;
        }
    }
</style>
