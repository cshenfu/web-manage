<!--  -->
<template>
    <div class="add-package-header">
        <div>
            <h2>中国新能源建设集团xxxx有限公司</h2>
            <h4>
                <span>用户账号：<i>AC288493</i></span>
                <span class="acount-tag">正常</span>
            </h4>
            <h6>
                <span class="classify">电力公司</span>
                <span class="type">总公司</span>
            </h6>
        </div>
        <div>
            <p class="package-state">当前生效中套餐</p>
            <p>
                <span>半年付费</span>
                <span>风电可研</span>
                <span>（2023-09-09~2024-03-09）</span>
            </p>
        </div>
        <!-- <a-button @click="goBack">返回</a-button> -->
    </div>
    <div class="add-package-content">
        <h4 class="content-title">
            <img src="../../../assets/img/user/detail-title.png" alt="" />
            新增套餐
        </h4>
        <a-form
            ref="formRef"
            name="advanced_search"
            class="ant-advanced-search-form"
            layout="vertical"
            :model="formState"
            @finish="onFinish"
        >
            <a-row>
                <a-col :span="24">
                    <a-form-item
                        name="feature"
                        label="包含功能"
                        :rules="[{ required: true, message: '请选择套餐包含功能' }]"
                    >
                        <a-checkbox-group
                            v-model:value="formState.feature"
                            name="checkboxgroup"
                            :options="featureOptions"
                        />
                    </a-form-item>
                </a-col>
            </a-row>
            <a-row :gutter="80">
                <a-col :span="11">
                    <a-form-item
                        name="packageType"
                        label="套餐类型"
                        :rules="[{ required: true, message: '请选择套餐类型' }]"
                    >
                        <a-select
                            ref="select"
                            placeholder="请选择套餐类型"
                            v-model:value="formState.packageType"
                            style="width: 100%"
                        >
                            <a-select-option
                                v-for="option in packageTypeOptions"
                                :value="option['value']"
                                >{{ option['label'] }}</a-select-option
                            >
                        </a-select>
                    </a-form-item>
                    <a-form-item
                        v-if="formState.packageType == 4"
                        name="packageCount"
                        label="套餐次数"
                        :rules="[{ required: true, message: '请输入套餐次数' }]"
                    >
                        <a-input-number
                            :controls="false"
                            style="width: 100%"
                            placeholder="请输入"
                            v-model:value="formState.packageCount"
                        >
                            <template #addonAfter>次</template>
                        </a-input-number>
                    </a-form-item>
                    <a-form-item
                        name="packageCount"
                        label="付款金额"
                        :rules="[{ required: true, message: '请输入付款金额' }]"
                    >
                        <a-input-number
                            :controls="false"
                            style="width: 100%"
                            placeholder="请输入"
                            v-model:value="formState.packageCount"
                        >
                            <template #addonAfter>元</template>
                        </a-input-number>
                    </a-form-item>
                    <a-form-item name="remark" label="说明备注">
                        <a-textarea
                            v-model:value="formState.remark"
                            :rows="4"
                            placeholder="请输入备注信息"
                            :maxlength="200"
                        />
                    </a-form-item>
                </a-col>
                <a-col :span="11">
                    <a-form-item
                        name="rangeDate"
                        label="套餐期限"
                        :rules="[{ required: true, message: '请选择套餐期限' }]"
                    >
                        <a-range-picker
                            :locale="locale"
                            style="width: 100%"
                            v-model:value="formState.rangeDate"
                        />
                    </a-form-item>
                    <a-form-item name="remark" label="附件">
                        <div class="upload-element-cont">
                            <UploadEle
                                :fileTypes="'jpg,png,doc,docx,pdf'"
                                :fileSize="50"
                                :fileSizeMessage="'文件大小不得超过50M'"
                                :fileTypeMessage="'请选择正确文件类型'"
                            >
                                <template #tip>
                                    <span>
                                        资料支持格式为
                                        JPG、PNG、doc、docx、pdf等类型上限1个，文件最大50M
                                    </span>
                                </template>
                            </UploadEle>
                        </div>
                    </a-form-item>
                </a-col>
            </a-row>
            <a-row>
                <a-col :span="24" style="text-align: center">
                    <a-button class="handle-button" @click="resetForm"> 取消 </a-button>
                    <a-button class="handle-button" type="primary" html-type="submit"
                        >保存</a-button
                    >
                </a-col>
            </a-row>
        </a-form>
    </div>
    <tips-modal
        :cancelKey="cancelKey"
        :tipType="modalType"
        class="tip-content-modal"
        :okText="okText"
        :openTipsModal.sync="openTipsModal"
        :width="'490px'"
        @handleChangeFileModal="handleChangeModal"
    >
        <template #customTitle>{{ modalTitleMsg }}</template>
        <template #contentBody>
            <p>{{ modalContMsg }}</p>
        </template>
    </tips-modal>
</template>
<style scoped lang="scss">
    @import './AddPackage.scss';
</style>
<script setup>
    import { reactive, ref, onMounted } from 'vue';
    import { useRouter, useRoute } from 'vue-router';
    import dayjs from 'dayjs';
    import 'dayjs/locale/zh-cn';
    import { Modal } from 'ant-design-vue';
    import locale from 'ant-design-vue/es/date-picker/locale/zh_CN';
    import UploadEle from '@/components/upload/Upload.vue';
    import TipsModal from './components/TipsModal.vue';
    dayjs.locale('zh-cn');
    const router = useRouter();
    const route = useRoute();
    console.log('新增套餐', route.query);
    onMounted(() => {
        errorPackage();
    });

    // 弹窗变量集合
    const openTipsModal = ref(false);
    const modalTitleMsg = ref('套餐保存提示');
    const modalContMsg = ref('确定保存新增的套餐信息吗？');
    const cancelKey = ref(true);
    const modalType = ref('success');
    const okText = ref('我知道了');

    const goBack = () => {
        router.go(-1);
    };
    // 套餐表单常量
    const formRef = ref();
    const formState = reactive({});
    const onFinish = (value) => {
        console.log(value);
        modalTitleMsg.value = '套餐保存提示';
        modalContMsg.value = '确定保存新增的套餐信息吗？';
        okText.value = '确定保存';
        modalType.value = 'success';
        cancelKey.value = true;
        openTipsModal.value = true;
    };
    // 包含功能常量
    const featureOptions = reactive([
        {
            label: '风电可研-陆上',
            value: 1,
        },
        {
            label: '光伏可研-陆上',
            value: 2,
        },
        {
            label: '其他后续扩展',
            value: 3,
        },
    ]);
    // 套餐类型常量
    const packageTypeOptions = reactive([
        {
            label: '按年付费',
            value: 1,
        },
        {
            label: '按半年付',
            value: 2,
        },
        {
            label: '按季付费',
            value: 3,
        },
        {
            label: '按次付费',
            value: 4,
        },
        {
            label: '试用一个月',
            value: 5,
        },
    ]);
    // 重置表单事件
    const resetForm = () => {
        formRef.value.resetFields();
        router.go(-1);
    };
    // 套餐有误事件
    const errorPackage = () => {
        modalTitleMsg.value = '套餐信息异常提示';
        modalContMsg.value =
            '系统检测到当前套餐中的【xxx】功能项时间周期与已有套餐的时间有重叠，请核对套餐信息进行时间调整并重新保存。';
        modalType.value = 'danger';
        cancelKey.value = false;
        okText.value = '我知道了';
        openTipsModal.value = true;
    };
    // 弹窗内容反馈
    const handleChangeModal = (value) => {
        console.log(value);
        if (value) {
            console.log('提交套餐信息');
            openTipsModal.value = false;
        } else {
            openTipsModal.value = false;
        }
    };
</script>
