<template>
    <div class="custom-range-number">
        <a-form
            ref="formRef"
            :model="formState"
            name="basic"
            :label-col="{ span: 8 }"
            :wrapper-col="{ span: 16 }"
            autocomplete="off"
        >
            <a-form-item
                label="数值范围"
                :name="['number']"
                :rules="[
                    {
                        required: true,
                        message: '请输入合理数值范围!',
                        trigger: 'blur',
                        validator: validatorNumber,
                    },
                ]"
            >
                <div
                    class="range-number-cont"
                    :class="isError ? 'error' : isActive ? 'active' : 'unActive'"
                >
                <a-form-item
                class="range-number-input"
                >
                    <a-input-number
                        @mouseover="mouseover"
                        @mouseout="mouseout"
                        @focus="(isActive = true), (isFocus = true)"
                        @blur="blur"
                        :controls="false"
                        placeholder="最小值"
                        :min="0"
                        v-model:value="formState.number.min"
                    ></a-input-number>
                </a-form-item>
                    <span class="custom-icon">~</span>
                    <a-form-item
                    class="range-number-input"
                    >
                        <a-input-number
                        @mouseover="mouseover"
                        @mouseout="mouseout"
                        @focus="(isActive = true), (isFocus = true)"
                        @blur="blur"
                        :controls="false"
                        placeholder="最大值"
                        v-model:value="formState.number.max"
                    ></a-input-number>
                    </a-form-item>
                   
                </div>
            </a-form-item>

            <a-form-item :wrapper-col="{ offset: 8, span: 16 }">
                <a-button type="primary" html-type="submit">Submit</a-button>
            </a-form-item>
        </a-form>
    </div>
</template>
<script setup>
    import { reactive, ref } from 'vue';
    const formState = reactive({ number: {} });
    const isActive = ref(false);
    const isError = ref(false);
    const isFocus = ref(false);
    const mouseover = () => {
        isActive.value = true;
    };
    const mouseout = () => {
        isActive.value = isFocus.value;
    };
    const formRef  =ref(null)
    const blur = ()=>{
        isActive.value = false
        isFocus.value = false
        formRef.value.validateFields(['number'])
    }
    const validatorNumber = (rule, value) => {
        if (value.max != null && value.min != null && value.max >= value.min) {
            isError.value = false;
            return Promise.resolve();
        } else {
            isError.value = true;
            return Promise.reject('请输入正确数值范围！');
        }
    };
</script>
<style scoped lang="scss">
    .custom-range-number {
        width: 500px;
        height: 32px;
        .range-number-cont {
            display: flex;
            justify-content: space-between;
            z-index: 1;
            white-space: nowrap;
            border: 1px solid #ccc;
            box-sizing: border-box;
            border-radius: 6px;
            align-items: center;
            background-color: #fff;
            transition: all linear 0.1s;
            .custom-icon {
                flex: none;
                width: 12px;
                text-align: center;
            }
            &.unActive {
                border-color: #ccc;
            }
            &.active {
                border-color: #036b64;
            }
            &.error {
                border-color: red;
            }
            :deep(.ant-input-number) {
                flex: 1;
                position: relative;
                z-index: 11;
                border-color: transparent;
                background-color: transparent;
                box-shadow: none;
                &:first-child {
                    border-radius: 6px 0 0 6px;
                    border-right: none;
                }
                &:last-child {
                    border-radius: 0 6px 6px 0;
                    border-left: none;
                }
            }
            :deep(
                    .ant-input-number-status-error:not(.ant-input-number-disabled):not(
                            .ant-input-number-borderless
                        ).ant-input-number:hover
                ) {
                border-color: transparent;
                box-shadow: none;
            }
            :deep(
                    .ant-input-number-status-error:not(.ant-input-number-disabled):not(
                            .ant-input-number-borderless
                        ).ant-input-number:focus
                ) {
                border-color: transparent;
                box-shadow: none;
            }
        }
        .range-number-input{
            margin-bottom: 0;
        }
    }
</style>
