<template>
    <div class="add-device-components">
        <a-form
            :model="formState"
            name="basic"
            :layout="'vertical'"
            autocomplete="off"
            @finish="onFinish"
        >
            <a-form-item
                label="厂商序列号"
                name="ukeyId"
                :rules="[{ required: true, message: '请输入加密设备的厂商序列号' }]"
            >
                <a-input style="width: 520px;" v-model:value="formState.ukeyId" />
            </a-form-item>

            <a-form-item class="position-bottom">
                <a-button @click="goEncryptList">取消</a-button>
                <a-button type="primary" html-type="submit">保存</a-button>
            </a-form-item>
        </a-form>
    </div>
</template>
<script setup>
    import { onBeforeUnmount, reactive } from 'vue';
    import { useRouter } from 'vue-router';
    import { onBeforeMount } from 'vue';
    import { addBindDevice } from '@/api/modules/user';
import { message } from 'ant-design-vue';

    const router = useRouter();
    const formState = reactive({
        ukeyId: '',
        pubKey: ''
    });
    const goEncryptList = () => {
        router.push({
            path: '/encrypt'
        })
    }
    const onFinish = () => {
        // 添加设备接口逻辑
        addBindDevice({
            ukeyId: formState.ukeyId,
            pubKey: formState.pubKey
        }).then(res => {
            if (res.code == 200) {
                message.success('添加成功');
            }
        })
    }
    onBeforeMount(() => {
        if (sessionStorage.getItem('ukeyInfo')) {
            const { ukeyId, pubKey } = JSON.parse(sessionStorage.getItem('ukeyInfo'));
            formState.ukeyId = ukeyId;
            formState.pubKey = pubKey;
        }
    })
    onBeforeUnmount(() => {
        sessionStorage.removeItem('ukeyInfo');
    })
</script>
<style scoped lang="scss">
    .add-device-components {
        position: relative;
        padding: 24px;
        background: #fff;
        height: calc(100vh - 102px);
        .position-bottom{
            position: absolute;
            left: 0;
            right: 0;
            text-align: center;
            bottom: 20px;
            button{
                &:first-child{
                    margin-right: 24px;
                }
            }
        }
    }
</style>
