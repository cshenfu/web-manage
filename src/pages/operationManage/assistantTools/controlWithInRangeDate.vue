<!-- 控制用户端拦截用户创建任务的时间范围 -->
<template>
    <div class="control-withInRangeDate-template">
        <header>暂停运行设置——针对天机、天同用户端平台</header>
        <a-form
            :layout="'vertical'"
            :model="formState"
            style="width: 500px"
            name="basic"
            autocomplete="off"
            @finish="onFinish"
        >
            <a-form-item
                label="暂停运行时间段"
                name="rangeDate"
                :rules="[{ required: true, message: '请选择暂停运行时间段!' }]"
            >
                <a-range-picker
                    :valueFormat="'YYYY-MM-DD HH:mm:ss'"
                    v-model:value="formState.rangeDate"
                    show-time
                    size="large"
                    style="width: 100%;"
                />
            </a-form-item>

            <a-form-item
                label="暂停运行原因"
                name="stopReason"
                :rules="[{ required: true, message: '请输入暂停运行原因!' }]"
            >
                <a-textarea size="large" v-model:value="formState.stopReason" placeholder="原因说明" :auto-size="{ minRows: 3, maxRows: 6 }" />
            </a-form-item>

            <a-form-item
                label="特殊账号"
                name="accountList"
                :rules="[{ required: true, message: '请输入不受限制运行的账号名称', trigger: 'blur' , validator: checkSpecialAccount }]"
            >
                <a-input
                    size="large"
                    v-model:value="formState.accountList"
                    placeholder="输入账号名称以“,”隔开（可不受暂停时间限制）!"
                />
            </a-form-item>

            <a-form-item
                label="暂停运行设置"
                name="status"
                :rules="[{ required: true, message: '请选择是否启用暂停功能' }]"
            >
                <a-radio-group v-model:value="formState.status">
                    <a-radio :value="1">启用</a-radio>
                    <a-radio :value="2">关闭</a-radio>
                </a-radio-group>
            </a-form-item>

            <a-form-item :wrapper-col="{ offset: 6, span: 16 }">
                <a-button style="width: 60%;box-shadow: none;" type="primary" html-type="submit">保存</a-button>
            </a-form-item>
        </a-form>
    </div>
</template>
<script setup>
    import { ref, onBeforeMount } from 'vue';
    import { message } from 'ant-design-vue';
    import {pauseOperation, getPauseOperation} from '@/api/modules/tools';
    const formState = ref({
        rangeDate: null,
        stopReason: '',
        accountList: '',
        status: 2,
    });
    const checkSpecialAccount = (rule, value) => {
        if (!value) {
            return Promise.reject(new Error('请输入账号名称以“,”隔开（可不受暂停时间限制）!'));
        } else {
            const processString = (str) => {
                return str
                // 1. 去除所有空格
                .replace(/\s+/g, '')
                // 2. 中英文逗号统一为英文逗号
                .replace(/，/g, ',') || '';
            }
            let formatValue = value ? processString(value) : '';
            if (formatValue) {
                let formatValueArr = formatValue.split(',');
                formatValueArr = [...new Set(formatValueArr)];
                formState.value.accountList = formatValueArr.join(',');
                return Promise.resolve();
            } else {
                formState.value.accountList = '';
                return Promise.reject(new Error('请输入账号名称以“,”隔开（可不受暂停时间限制）!'));
            }
        }
    };
    const onFinish = (values) => {
        console.log('Success:', values);
        const params = {
            accountList: formState.value.accountList.split(','),
            endTime: formState.value.rangeDate[1],
            startTime: formState.value.rangeDate[0],
            status: formState.value.status,
            stopReason: formState.value.stopReason,
        }
        console.log(params, '参数');
        pauseOperation(params).then((res) => { 
            if (res.code == 200) {
                message.success('操作成功');
            }
        });
    };
    onBeforeMount(() => {
        getPauseOperation().then(res => {
            if (res.code == 200) {
                formState.value.rangeDate = [res.data.startTime, res.data.endTime];
                formState.value.stopReason = res.data.stopReason;
                formState.value.accountList = res.data.accountList.join(',');
                formState.value.status = res.data.status;
            }
        })
    })
</script>
<style scoped lang="scss">
    .control-withInRangeDate-template {
        height: calc(100vh - 102px);
        width: 100%;
        padding: 20px;
        background-color: #fff;
        position: relative;
        header {
            font-size: 16px;
            font-weight: bold;
            margin-bottom: 24px;
        }
        :deep(.ant-picker .ant-picker-input >input) {
            font-size: 13px;
        }
    }
</style>
