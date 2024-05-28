<template>
    <a-modal
        v-model:visible="props.isVisibile"
        :title="props.isEdit ? '编辑部门' : '添加部门'"
        :confirm-loading="confirmLoading"
        @ok="handleOk"
        @cancel="handleCancel"
        :okText="'保存'"
    >
        <a-form
            :model="formState"
            name="basic"
            :label-col="{ span: 5 }"
            :wrapper-col="{ span: 19, offset: 1 }"
            autocomplete="off"
            ref="confirmFormRef"
            @finish="onFinish"
            @finishFailed="onFinishFailed"
            style="margin-top: 20px"
            class="confirm-form-template"
        >
            <a-form-item
                label="选择父级部门"
                name="department"
                :rules="[{ required: false, message: 'Please input your username!' }]"
            >
                <a-tree-select
                    v-model:value="formState.department"
                    show-search
                    style="width: 100%"
                    :dropdown-style="{ maxHeight: '400px', overflow: 'auto' }"
                    placeholder="请选择"
                    allow-clear
                    tree-default-expand-all
                    :tree-data="treeData"
                    tree-node-filter-prop="label"
                >
                    <template #title="{ value: val, label }">
                        <b v-if="val === 'parent 1-1'" style="color: #08c">sss</b>
                        <template v-else>{{ label }}</template>
                    </template>
                </a-tree-select>
            </a-form-item>
            <a-form-item
                label="部门名称"
                name="name"
                :rules="[{ required: true, message: '请输入部门名称!' }]"
            >
                <a-input
                    placeholder="请输入，最多10个字"
                    :maxlength="10"
                    v-model:value="formState.name"
                />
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
    const treeData = ref([
        {
            label: 'root 1',
            value: 'root 1',
            children: [
                {
                    label: 'parent 1',
                    value: 'parent 1',
                    children: [
                        {
                            label: 'parent 1-0',
                            value: 'parent 1-0',
                            children: [
                                {
                                    label: 'my leaf',
                                    value: 'leaf1',
                                },
                                {
                                    label: 'your leaf',
                                    value: 'leaf2',
                                },
                            ],
                        },
                        {
                            label: 'parent 1-1',
                            value: 'parent 1-1',
                        },
                    ],
                },
                {
                    label: 'parent 2',
                    value: 'parent 2',
                },
            ],
        },
    ]);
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
