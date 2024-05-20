<template>
    <div class="add-current-power">
        <linkage></linkage>
        <component class="component-content" :is="addComponents[addType]"></component>
    </div>
</template>

<script setup>
    import { ref, reactive, toRefs, onBeforeMount, onMounted,shallowRef , watchEffect, computed } from 'vue';
    import { useRoute, useRouter } from 'vue-router';
    import linkage from '@/components/linkage/linkage.vue';
    import CommonAddDataHeader from '@/components/linkage/CommonAddDataHeader';
    import AddThunder from './components/add/AddThunderData.vue';
    import AddCing from './components/add/AddCingData.vue';
    import AddAcidRain from './components/add/AddAcidRain.vue';
    import AddTemperature from './components/add/AddTemperature.vue';
    import AddWindPressure from './components/add/AddWindPressure.vue';

    const route = useRoute();
    const router = useRouter();
    const addType= ref(1);
    const addComponents= reactive({
        '1':shallowRef(AddThunder),
        // '2':shallowRef(AddCing),
        '2':shallowRef(AddAcidRain),
        '3':shallowRef(AddTemperature),
        '4':shallowRef(AddWindPressure)
    });
    onBeforeMount(()=> {
        addType.value = route.query.type;
    })
    const selectData = ref({
        provice: '天津',
        num: 12,
        noNum: 0,
    });
    const fileTypes = 'jpg,jpeg,png,pdf,doc,docx';
    const currentPowerFormRef = ref(null);
    const formState = reactive({
        range: '1',
        attachmentReport: [],
        power: '',
        supply: '',
        electricity: '',
        powerGrid: '',
        powerProblem: '',
    });
    // 获取文件
    const getUploadFile = (val) => {
        formState.attachmentReport = val;
        console.log('--或缺文件--', val);
        currentPowerFormRef.value.validateFields(['attachmentReport']);
    };
    const powerEditor = ref(null);

    // 重置表单
    const resetForm = () => {
        currentPowerFormRef.value.resetFields();
        // powerEditor.value.editorRef.clear()
        router.go(-1);
        console.log('--重置表单--', formState);
    };
    const onFinish = () => {
        console.log('表单', formState);
    };
    onMounted(() => {
        // setTimeout(() => {
        //     formState.value.power= '<p>qwrqwrqwr </p>'
        //     formState.value.powerProblem= '<p>这时候色剂 </p>'
        //     console.log('=====',formState.value.power);
        // }, 5000);
    });
    const checkRequire = (vla, name) => {
        currentPowerFormRef.value.validateFields([name]);
    };
</script>
<style scoped lang="scss">
    .add-current-power {
        background-color: #fff;
        padding: 24px 0 24px 24px;
        display: flex;
        .component-content {
            margin-left: 26px;
            flex: 1;
            .add-power-right-content {
                height: calc(100vh - 190px);
                overflow: auto;
                .content-title {
                    color: #3d435d;
                    display: flex;
                    align-items: center;
                    margin: 24px 0 20px 0;

                    img {
                        height: 14px;
                        margin-right: 8px;
                    }
                    button {
                        margin-left: auto;
                        display: flex;
                        align-items: center;

                        iconpark-icon {
                            margin-right: 5px;
                        }
                    }
                }
                .require-item {
                    span {
                        &::before {
                            display: inline-block;
                            margin-inline-end: 4px;
                            color: #ff4d4f;
                            font-size: 14px;
                            font-family: SimSun, sans-serif;
                            line-height: 1;
                            content: '*';
                        }
                    }
                }
                .self-label {
                    font-size: 14px;
                    color: #5c6170;
                    line-height: 12px;
                    &::before {
                        display: inline-block;
                        margin-inline-end: 4px;
                        color: #ff4d4f;
                        font-size: 14px;
                        font-family: SimSun, sans-serif;
                        line-height: 1;
                        content: '*';
                    }
                }
            }
            .handle-button {
                margin: 0 16px;
                width: 80px;
            }
        }
    }
</style>
