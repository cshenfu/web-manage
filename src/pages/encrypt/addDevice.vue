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
                label="厂商系列号"
                name="number"
                :rules="[{ required: true, message: '请输入加密设备的厂商系列号' }]"
            >
                <a-input style="width: 520px;" v-model:value="formState.number" />
            </a-form-item>

            <a-form-item class="position-bottom">
                <a-button @click="goEncryptList">取消</a-button>
                <a-button type="primary" html-type="submit">保存</a-button>
            </a-form-item>
        </a-form>
    </div>
</template>
<script setup>
    import { reactive } from 'vue';
    import { useRouter } from 'vue-router';

    const router = useRouter();
    const formState = reactive({});
    const goEncryptList = () => {
        router.push({
            path: '/encrypt'
        })
    }
    const onFinish = () => {
        // 添加设备接口逻辑
    }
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
