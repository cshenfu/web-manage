<template>
    <div class="formCom-component">
        <a-form
            ref="formRef"
            name="advanced_search"
            :model="formState"
            autocomplete="off"
            layout="vertical"
            :rules="rules"
            @finish="onFinish"
        >
            <a-row>
                <a-col :span="11">
                    <a-form-item
                        :name="`enterpriseNature`"
                        label="企业性质"
                        :rules="[{ required: true, trigger: 'change', message: '请选择企业性质' }]"
                    >
                        <a-radio-group
                            v-model:value="formState['enterpriseNature']"
                            :options="NATURE_DATA"
                            @change="changeEnterpriseNatureEvent"
                        />
                    </a-form-item>
                    <a-form-item
                        :name="`infoSource`"
                        label="来源渠道"
                        :rules="[{ required: true, trigger: 'change', message: '请选择来源渠道' }]"
                    >
                        <a-radio-group
                            v-model:value="formState['infoSource']"
                            :options="INFO_SOURCE_DATA"
                        />
                    </a-form-item>
                    <a-form-item :name="`systemContact`" label="联系人/手机号">
                        <a-input-group>
                            <a-row :gutter="16">
                                <a-col :span="10">
                                    <a-input
                                        placeholder="姓名"
                                        v-model:value="formState['systemContact']['customerName']"
                                    />
                                </a-col>
                                <a-form-item-rest>
                                    <a-col :span="14">
                                        <a-input
                                            @blur="
                                                (e) => {
                                                    validateContent(e, 'systemContact');
                                                }
                                            "
                                            maxLength="11"
                                            style="width: 100%"
                                            placeholder="联系电话"
                                            v-model:value="formState['systemContact']['phoneNum']"
                                        />
                                    </a-col>
                                </a-form-item-rest>
                            </a-row>
                        </a-input-group>
                    </a-form-item>
                    <a-form-item
                        :name="`infos`"
                        label="所在部门/职务"
                        v-if="formState['enterpriseNature'] !== 4"
                    >
                        <a-input-group>
                            <a-row :gutter="16">
                                <a-col :span="10">
                                    <a-input
                                        v-model:value="formState['infos']['customerDept']"
                                        placeholder="请输入所在部门"
                                    ></a-input>
                                </a-col>
                                <a-form-item-rest>
                                    <a-col :span="14">
                                        <a-input
                                            @blur="
                                                (e) => {
                                                    validateContent(e, 'infos');
                                                }
                                            "
                                            v-model:value="formState['infos']['customerPost']"
                                            placeholder="请输入职务"
                                        ></a-input>
                                    </a-col>
                                </a-form-item-rest>
                            </a-row>
                        </a-input-group>
                    </a-form-item>
                    
                    <a-form-item
                        name="logo"
                        label="营业执照"
                        v-if="formState['enterpriseNature'] !== 4"
                    >
                        <div class="flex-horizontal">
                            <uploadImg
                                ref="uploadImgEle"
                                :isImgOrPdf="true"
                                :maxFileLength="1"
                                :fileType="'.png,.jpg,.jpge,.pdf'"
                            >
                                <template #selfContent>
                                    <div>
                                        <iconpark-icon size="26" name="shangchuan"></iconpark-icon>
                                        <p class="shangchuanDsc">点击上传</p>
                                    </div>
                                </template>
                            </uploadImg>
                            <span class="illustrate"
                                >说明：支持JPG、PNG、PDF类型，上限1个，文件最大50M</span
                            >
                        </div>
                    </a-form-item>
                </a-col>
                <a-col :span="11" :offset="2">
                    <a-form-item
                        :name="`infoType`"
                        label="试用产品"
                        :rules="[{ required: true, trigger: 'change', message: '请选择试用产品' }]"
                    >
                        <a-checkbox-group
                            v-model:value="formState.infoType"
                            :options="
                                formState['enterpriseNature'] !== 4
                                    ? TRIAL_PRODUCT_OPTIONS
                                    : TRIAL_PRODUCT_OPTIONS.filter((item) => item.value > 1)
                            "
                        />
                    </a-form-item>
                    
                    <a-form-item :name="`agentName`" label="代理方">
                        <a-input
                            disabled
                            v-model:value="formState['agentName']"
                            placeholder="请输入代理方"
                        ></a-input>
                    </a-form-item>
                    <a-form-item
                        :name="`companyName`"
                        label="企业名称"
                        :rules="[{ required: true, trigger: 'blur', message: '请输入企业名称' }]"
                        v-if="formState['enterpriseNature'] !== 4"
                    >
                        <a-input
                            v-model:value="formState['companyName']"
                            placeholder="请输入企业名称，与营业执照一致"
                        ></a-input>
                    </a-form-item>

                    <a-form-item
                        :name="`companyMail`"
                        label="企业邮箱"
                        v-if="formState['enterpriseNature'] !== 4"
                    >
                        <a-input
                            v-model:value="formState['companyMail']"
                            placeholder="请输入企业邮箱"
                        ></a-input>
                    </a-form-item>

                    <a-form-item
                        :name="`companyProfile`"
                        label="客户简介"
                        :rules="[{ required: true, trigger: 'blur', message: '请输入客户简介' }]"
                        v-if="formState['enterpriseNature'] !== 4"
                    >
                        <a-textarea
                            :autoSize="false"
                            :maxlength="1000"
                            showCount
                            v-model:value="formState['companyProfile']"
                            placeholder="请输入客户简介"
                            :rows="4"
                        />
                    </a-form-item>
                </a-col>
            </a-row>
            <a-row>
                <a-col :span="18" :offset="2" style="text-align: center">
                    <a-button class="form-button" @click="handleReset"> 取消 </a-button>
                    <a-button
                        class="form-button form-button-submit"
                        type="primary"
                        html-type="submit"
                        :disabled="uploadImgEle && uploadImgEle.spinning"
                    >
                        提交
                    </a-button>
                </a-col>
            </a-row>
        </a-form>
    </div>
</template>
<script setup>
    import { useRoute, useRouter } from 'vue-router';
    import { onMounted, onBeforeMount, onUnmounted } from 'vue';
    import { reactive, ref } from 'vue';
    import uploadImg from '@/components/uploadImg/uploadImg.vue';
    import { createPotentialUser, getCustomerPotentialById, updateClue } from '@/api/modules/clue';
    import { message } from 'ant-design-vue';
    import { NATURE_DATA, TRIAL_PRODUCT_OPTIONS, INFO_SOURCE_DATA } from './clue';
    const route = useRoute();
    const router = useRouter();
    const uploadImgEle = ref();
    const isMobileKey = ref(false);
    onBeforeMount(async () => {
        isMobileKey.value = window.innerWidth <= 1024;
    }),
        onMounted(async () => {});
    onUnmounted(() => {});
    // 正则
    // 1.只包含英文字母和中划线
    const reg1 = /^[a-zA-Z-]+$/;
    // 2.只包含英文字母（又TM要字符_-）
    const reg2 = /^[a-zA-Z-_]+$/;
    // 3.手机号验证
    const reg3 = /^1[3456789]\d{9}$/;
    // 4.固定电话验证
    // const reg4 = /^(\+\d{1,3}[-. ]?)?\d{1,3}[-. ]?\d{4,5}[-. ]?\d{3}[-. ]?\d{4}$/;
    // 5.邮箱验证
    const reg5 = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    // const reg5 = /^(\w+((-\w+)|(\.\w+))*)\+\w+((-\w+)|(\.\w+))*\@[A-Za-z0-9]+((\.|-)[A-Za-z0-9]+)*\.[A-Za-z0-9]+$/;
    // 验证logo文件是否上传
    const validateLogo = async (_rult, value) => {
        // console.log(uploadImgEle.value.getData());
        if (uploadImgEle.value.getData().length) {
            return Promise.resolve();
        } else {
            return Promise.reject('请选择要上传的公司营业执照');
        }
    };
    // 验证用户账号
    const validateAccount = async (_rult, value) => {
        if (value) {
            if (reg2.test(value)) {
                return Promise.resolve();
            } else {
                return Promise.reject('请输入正确格式的用户账号');
            }
        } else {
            return Promise.reject('请输入用户账号');
        }
    };
    // 客户经理信息、管理员信息
    const validateCommonInfo = async (_rult, value) => {
        if (formState.value[_rult.field][_rult.mappingData.name]) {
            if (formState.value[_rult.field][_rult.mappingData.tel]) {
                if (reg3.test(formState.value[_rult.field][_rult.mappingData.tel])) {
                    return Promise.resolve();
                } else {
                    return Promise.reject('请输入正确格式的联系电话');
                }
            } else {
                return Promise.reject('请输入联系电话');
            }
        } else {
            return Promise.reject('请输入姓名');
        }
    };
    // 客户所属部门、职务
    const validateInfos = async (_rult, value) => {
        if (formState.value[_rult.field][_rult.mappingData.customerDept]) {
            if (formState.value[_rult.field][_rult.mappingData.customerPost]) {
                return Promise.resolve();
            } else {
                return Promise.reject('请输入职务');
            }
        } else {
            return Promise.reject('请输入部门');
        }
    };

    // 验证联系人手机号
    const validateContactTel = async (_rult, value) => {
        if (value) {
            if (reg3.test(value)) {
                return Promise.resolve();
            } else {
                return Promise.reject('请输入正确格式的联系电话');
            }
        } else {
            return Promise.reject('请输入联系电话');
        }
    };
    // 验证企业邮箱
    const validateMail = async (_rult, value) => {
        if (value) {
            if (reg5.test(value)) {
                return Promise.resolve();
            } else {
                return Promise.reject('请输入正确格式的邮箱地址');
            }
        } else {
            return Promise.reject('请输入企业邮箱');
        }
    };

    // 表单验证规格
    const rules = {
        logo: [
            {
                required: true,
                validator: validateLogo,
                trigger: 'change',
            },
        ],
        systemContact: [
            {
                required: true,
                validator: validateCommonInfo,
                // 映射字段
                mappingData: {
                    name: 'customerName',
                    tel: 'phoneNum',
                },
                trigger: ['change', 'blur'],
            },
        ],
        infos: [
            {
                required: true,
                validator: validateInfos,
                // 映射字段
                mappingData: {
                    customerDept: 'customerDept',
                    customerPost: 'customerPost',
                },
                trigger: ['change', 'blur'],
            },
        ],
        companyMail: [
            {
                required: true,
                validator: validateMail,
                trigger: 'blur',
            },
        ],
        companyAccount: [
            {
                required: true,
                validator: validateAccount,
                trigger: 'blur',
            },
        ],
        contactTel: [
            {
                required: true,
                validator: validateContactTel,
                trigger: 'blur',
            },
        ],
        customer: [
            {
                required: true,
                validator: validateCommonInfo,
                mappingData: {
                    name: 'accountManagerName',
                    tel: 'accountManagerTel',
                },
                trigger: 'blur',
            },
        ],
    };
    // 表单元素
    const formRef = ref();
    // 表单初始化
    const formState = ref({
        infoType: [], // 试用产品
        infoSource: 1, // 信息来源
        companyName: '', // 公司名称
        enterpriseNature: 1, // 企业性质
        useType: 1, // 客户类型
        companyMail: '', // 企业邮箱'
        systemContact: {
            customerName: '',
            phoneNum: '',
        },
        infos: {
            customerDept: '',
            customerPost: '',
        },
        companyProfile: '', // 公司简介
        agentName: '', // 代理方
        agentRelaId: '', // 代理方id
    });
    const onFinish = async (values) => {
        // console.log(uploadImgEle.value.fileList);
        // console.log('Received values of form: ', values);
        // console.log('formState: ', formState);
        submitData();
    };
    const changeEnterpriseNatureEvent = () => {
        if (formState.value.enterpriseNature === 4) {
            if (formState.value.infoType.length) {
                formState.value.infoType = [];
            }
        }
    };
    // 提交数据
    const submitData = async () => {
        // message.success(`恭喜您，已成功提交我们会尽快联系您！`);
        // const matchResult = uploadImgEle.value.getData()[0]['filePath'].match(regex);
        const matchResult = uploadImgEle.value ? uploadImgEle.value.getData()[0]['filePath'] : '';
        let {
            companyName,
            enterpriseNature,
            companyMail,
            phoneNum,
            customerName,
            customerDept,
            customerPost,
            companyProfile,
            infoSource,
            infoType,
            agentRelaId,
        } = { ...formState.value, ...formState.value.systemContact, ...formState.value.infos };
        let data = {
            companyName,
            enterpriseNature,
            companyMail,
            phoneNum,
            customerName,
            customerDept,
            customerPost,
            companyProfile,
            infoSource,
            businessLicensePath: matchResult,
            infoType: infoType.length > 1 ? infoType.join(',') : infoType[0],
            agentRelaId,
        };
        data.infoType = infoType.join(',');
        if (route.query.id) {
            (data.potentialId = route.query.id), delete data.agentName;
        }
        console.log('-提交数据', data);
        try {
            let msg = route.query.id ? '编辑线索成功' : '新增线索成功';
            const res = route.query.id ? await updateClue(data) : await createPotentialUser(data);
            if (res.code === 200) {
                router.push({
                    path: '/clue/list',
                });
                message.success(msg);
                // Modal.success({
                //     title: '恭喜您，已成功提交',
                //     content: h('div', {}, [h('p', '我们会尽快联系您！')]),
                // });
            }
        } catch (err) {
            // console.log(err);
        }
    };
    // 校验部分字段
    const validateContent = (e, type) => {
        formRef.value.validateFields([`${type}`]);
    };
    const handleReset = () => {
        router.push({
            path: '/clue/list',
        });
    };
    // 获取详情
    const getClueDetail = async () => {
        let params = {
            potentialId: route.query.id,
        };
        try {
            let res = await getCustomerPotentialById(params);
            if (res.data) {
                formState.value = { ...res.data };
                formState.value.infoType = res.data.infoType
                    ? `${res.data.infoType}`.split(',').map(Number)
                    : [];
                let { phoneNum, customerName, customerDept, customerPost } = res.data;
                formState.value.systemContact = {
                    phoneNum,
                    customerName,
                };
                formState.value.infos = { customerDept, customerPost };
                uploadImgEle.value.updateFileData([res.data.businessLicensePath]);
            }
        } catch (err) {}
    };
    onBeforeMount(() => {
        if (route.query.id) {
            getClueDetail();
        }
    });
</script>
<style lang="scss" scoped>
    .formCom-component {
        width: 100%;
        height: 100vh;
        background-color: #fff;
        padding: 24px 36px;
        // display: flex;
        // justify-content: center;
        :deep(input) {
            box-shadow: none !important;
        }
        :deep(textarea) {
            box-shadow: none !important;
        }
        :deep(.ant-form-vertical .ant-form-item-label > label) {
            // font-size: 16.8px;
            color: #5c6170;
        }
        :deep(.ant-form-item) {
            margin-bottom: 20px;
        }
        :deep(.ant-radio-wrapper) {
            margin-right: 16px;
        }
        :deep(.ant-form-item-explain-error) {
            font-size: 13px;
        }
        :deep(.ant-btn-primary:disabled) {
            opacity: 0.6;
            color: #f1f1f1;
        }
    }

    .form-button-submit {
        background: #036b64;
        color: #fff;
        margin: 0 16px;
        border: none;
    }
    .flex-horizontal {
        display: flex;
        align-items: center;
        .illustrate {
            font-size: 14px;
            color: #7c8294;
        }
        .shangchuanDsc {
            color: #7c8294;
            font-size: 13px;
            margin: 0;
            line-height: 0.9;
        }
    }
    :deep(.ant-upload-wrapper.ant-upload-picture-card-wrapper .ant-upload.ant-upload-select) {
        width: 86px;
        height: 86px;
        margin: 0;
        border-radius: 4px;
        background-color: #fff;
    }
    :deep(.ant-upload-wrapper.ant-upload-picture-card-wrapper) {
        width: auto;
        margin-right: 12px;
    }
</style>
