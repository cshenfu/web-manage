<template>
    <div class="add-user-component">
        <!-- 新增账户
        <button @click="Jump">回退</button> -->
        <a-form
            ref="formRef"
            name="advanced_search"
            class="ant-advanced-search-form"
            :model="formState"
            autocomplete="off"
            layout="vertical"
            :rules="rules"
            @finish="onFinish"
        >
            <a-row :gutter="24">
                <a-col :span="24">
                    <a-form-item name="logo" label="客户公司logo">
                        <div class="flex-horizontal">
                            <uploadImg ref="uploadImgEle" :maxFileLength="1"></uploadImg>
                            <span class="illustrate">支持png、jpg格式，最大5M</span>
                        </div>
                    </a-form-item>
                </a-col>
                <a-col :span="10">
                    <a-form-item
                        :name="`name`"
                        label="客户主体名称"
                        :rules="[{ required: true, message: '请输入客户主体名称' }]"
                    >
                        <a-input
                            v-model:value="formState['name']"
                            placeholder="请输入客户主体名称"
                        ></a-input>
                    </a-form-item>
                    <a-form-item
                        :name="`classify`"
                        label="客户类型"
                        :rules="[{ required: true, trigger: 'change', message: '请选择客户类型' }]"
                    >
                        <a-select
                            ref="select"
                            v-model:value="formState['classify']"
                            style="width: 100%; box-shadow: none !important"
                            placeholder="请选择客户类型"
                        >
                            <a-select-option
                                v-for="item in customerTypeOptions"
                                :value="item.value"
                                >{{ item.label }}</a-select-option
                            >
                        </a-select>
                    </a-form-item>
                    <!-- <a-form-item
                        :name="`field`"
                        label="使用方式"
                        :rules="[{ required: true, message: 'input something' }]"
                    >
                        <a-input
                            v-model:value="formState['a']"
                            placeholder="请输入客户主体名称"
                        ></a-input>
                    </a-form-item> -->
                    <a-form-item :name="`administrator`" label="系统管理员">
                        <a-input-group>
                            <a-row :gutter="16">
                                <a-col :span="10">
                                    <a-input
                                        placeholder="姓名"
                                        v-model:value="formState['administrator']['name']"
                                    />
                                </a-col>
                                <a-col :span="14">
                                    <a-input
                                        style="width: 100%"
                                        placeholder="联系电话"
                                        v-model:value="formState['administrator']['tel']"
                                    />
                                </a-col>
                            </a-row>
                        </a-input-group>
                    </a-form-item>
                    <a-form-item :name="`address`" label="客户地址">
                        <a-input-group>
                            <a-row :gutter="16">
                                <a-col :span="8">
                                    <a-cascader
                                        style="width: 100%"
                                        :fieldNames="{ label: 'name', value: 'code' }"
                                        fiel
                                        v-model:value="formState['address']['region']"
                                        :options="customerAddressOptions"
                                        placeholder="请选择省市区"
                                    />
                                </a-col>
                                <a-col :span="16">
                                    <a-input
                                        placeholder="请输入详细地址"
                                        v-model:value="formState['address']['position']"
                                    />
                                </a-col>
                            </a-row>
                        </a-input-group>
                    </a-form-item>
                    <a-form-item :name="`intro`" label="客户简介">
                        <a-textarea
                            v-model:value="formState['a']"
                            placeholder="请输入客户简介"
                            :rows="4"
                        />
                    </a-form-item>
                </a-col>
                <a-col :span="10" :offset="1">
                    <a-form-item :name="`abbreviation`" label="英文简称">
                        <a-input
                            v-model:value="formState['abbreviation']"
                            placeholder="请输入英文简称-省份简称，如，HD-JX"
                        ></a-input>
                    </a-form-item>
                    <a-form-item :name="`account`" label="用户账号">
                        <a-input
                            v-model:value="formState['account']"
                            placeholder="请输入客户账号，使用英文字母字符区分大小写"
                        ></a-input>
                        <p class="illustrate">保存成功系统会自动生成密码，以短信发送至管理员</p>
                    </a-form-item>
                    <a-form-item
                        :name="`enterpriseType`"
                        label="公司类别"
                        :rules="[{ required: true, trigger: 'change', message: '请选择公司类别' }]"
                    >
                        <a-radio-group
                            v-model:value="formState['enterpriseType']"
                            :options="enterpriseTypeOptions"
                        />
                    </a-form-item>
                    <div v-for="(item, itemIndex) in formState.contact">
                        <a-row :gutter="16">
                            <a-col :span="10">
                                <a-form-item
                                    :name="['contact', itemIndex, 'name']"
                                    :label="itemIndex == 0 ? '企业联系人' : ''"
                                    :rules="[
                                        { required: true, trigger: 'blur', message: '请输入姓名' },
                                    ]"
                                >
                                    <a-input placeholder="姓名" v-model:value="item.name" />
                                </a-form-item>
                            </a-col>
                            <a-col :span="14">
                                <a-form-item
                                    class="contact-tel"
                                    :name="['contact', itemIndex, 'tel']"
                                    :rules="[
                                        {
                                            required: true,
                                            trigger: 'blur',
                                            validator: validateContactTel,
                                        },
                                    ]"
                                    :label="itemIndex == 0 ? '.' : ''"
                                >
                                    <a-input
                                        style="width: 100%"
                                        placeholder="联系电话"
                                        v-model:value="item.tel"
                                    />
                                </a-form-item>
                            </a-col>
                            <a-col class="right-group" :style="{'margin-top': itemIndex == 0 ? '30px' : '0'}">
                                <iconpark-icon
                                    v-show="formState.contact.length > 1"
                                    @click="delContact(itemIndex)"
                                    :size="16"
                                    name="shanjian"
                                ></iconpark-icon>
                                <iconpark-icon
                                    v-show="
                                        itemIndex == formState.contact.length - 1 &&
                                        formState.contact.length < 5
                                    "
                                    @click="addContact"
                                    :size="16"
                                    name="tianjia"
                                ></iconpark-icon>
                            </a-col>
                        </a-row>
                    </div>
                    <a-form-item :name="`customer`" label="客户经理">
                        <a-input-group>
                            <a-row :gutter="16">
                                <a-col :span="10">
                                    <a-input
                                        placeholder="姓名"
                                        v-model:value="formState['customer']['name']"
                                    />
                                </a-col>
                                <a-col :span="14">
                                    <a-input
                                        style="width: 100%"
                                        placeholder="联系电话"
                                        v-model:value="formState['customer']['tel']"
                                    />
                                </a-col>
                            </a-row>
                        </a-input-group>
                    </a-form-item>
                </a-col>
            </a-row>
            <a-row>
                <a-col :span="18" :offset="2" style="text-align: center">
                    <a-button class="form-button" @click="cancel"
                        >取消</a-button
                    >
                    <a-button
                        class="form-button form-button-submit"
                        type="primary"
                        html-type="submit"
                        >保存</a-button
                    >
                </a-col>
            </a-row>
        </a-form>
    </div>
</template>
<script setup>
    import { useRouter, useRoute } from 'vue-router';
    import { onMounted } from 'vue';
    // const Jump = () => {
    //    router.push({
    //     path: '/userList'
    //    })
    // }
    import { getProvince } from '@/api/modules/public';
    import { reactive, ref } from 'vue';
    import { DownOutlined, UpOutlined } from '@ant-design/icons-vue';
    import uploadImg from '@/components/uploadImg/uploadImg.vue';
    import pcaCode from '@/assets/json/pca-code.json';
    const router = useRouter();
    const route = useRoute();
    const uploadImgEle = ref();
    onMounted( async() => {
        await getProvince().then(res => {
            console.log(res);
        }).catch(err => {});
        // console.log(router);
        // console.log(route);
        // console.log(pcaCode);
        // console.log(uploadImgEle.value.fileList);
    });
    // 正则
    // 1.只包含英文字母和中划线
    const reg1 = /^[a-zA-Z-]+$/;
    // 2.只包含英文字母
    const reg2 = /^[a-zA-Z]+$/;
    // 3.手机号验证
    const reg3 = /^1[3456789]\d{9}$/;
    // 4.固定电话验证
    // const reg4 = /^(\+\d{1,3}[-. ]?)?\d{1,3}[-. ]?\d{4,5}[-. ]?\d{3}[-. ]?\d{4}$/;
    // 验证logo文件是否上传
    const validateLogo = async (_rult, value) => {
        console.log(uploadImgEle.value.getData());
        if (uploadImgEle.value.getData().length) {
            return Promise.resolve();
        } else {
            return Promise.reject('请选择要上传的公司logo');
        }
    };
    // 验证客户地址
    const validateAddress = async (_rult, value) => {
        if (value['region'] && value['position']) {
            return Promise.resolve();
        } else {
            return Promise.reject('请完整填写客户地址');
        }
    };
    // 验证英文简称
    const validateAbbreviation = async (_rult, value) => {
        if (value) {
            if (reg1.test(value)) {
                return Promise.resolve();
            } else {
                return Promise.reject('请输入正确格式的英文简称');
            }
        } else {
            return Promise.reject('请输入英文简称');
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
    
        if (value.name) {
            if (value.tel) {
                if (reg3.test(value.tel)) {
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
    // 验证企业联系人信息
    const validateContact = async (_rult, value) => {
        console.log(enterpriseContact);
        if (value.name) {
            if (value.tel) {
                if (reg3.test(value.tel)) {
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

    // 验证企业联系人手机号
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

    // 表单验证规格
    const rules = {
        logo: [
            {
                required: true,
                validator: validateLogo,
                trigger: 'change',
            },
        ],
        administrator: [
            {
                required: true,
                validator: validateCommonInfo,
                trigger: 'blur',
            },
        ],
        address: [
            {
                required: true,
                validator: validateAddress,
                trigger: 'blur',
            },
        ],
        abbreviation: [
            {
                required: true,
                validator: validateAbbreviation,
                trigger: 'blur',
            },
        ],
        account: [
            {
                required: true,
                validator: validateAccount,
                trigger: 'blur',
            },
        ],
        contact: [
            {
                required: true,
                validator: validateContact,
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
                trigger: 'blur',
            },
        ],
    };
    // 客户类型选项常量
    const customerTypeOptions = reactive([
        {
            label: '公有云',
            value: 1,
        },
        {
            label: '私有部署',
            value: 2,
        },
    ]);
    // 客户地址省级联动常量
    const customerAddressOptions = reactive(pcaCode);
    // 公司类别选项常量
    const enterpriseTypeOptions = reactive([
        {
            label: '总公司',
            value: 1,
        },
        {
            label: '二级公司',
            value: 2,
        },
        {
            label: '三级公司',
            value: 3,
        },
        {
            label: '四级公司',
            value: 4,
        },
    ]);
    // 企业联系人数据常量
    const enterpriseContact = reactive([
        {
            name: '',
            tel: '',
        },
    ]);
    // 添加企业联系人
    const addContact = () => {
        formState.value.contact.push({
            name: '',
            tel: '',
        });
    };
    // 删除企业联系人
    const delContact = (index) => {
        formState.value.contact.splice(index, 1);
    };
    // 表单元素
    const formRef = ref();
    // 表单初始化
    const formState = ref({
        contact: [
            {
                name: '',
                tel: '',
            },
        ],
        contactTel: [{ name: '', tel: '' }],
        customer: {
            name: '',
            tel: '',
        },
        administrator: {
            name: '',
            tel: '',
        },
        address: {
            region: '',
            position: '',
        },
    });
    const onFinish = (values) => {
        console.log(uploadImgEle.value.fileList);
        console.log('Received values of form: ', values);
        console.log('formState: ', formState);
        const params = {
            avatar: '', // 用户头像
            username: '', // 用户账号
            password: '', // 用户密码
        }
    };
    // 取消表单操作
    const cancel = () => {
        formRef.value.resetFields();
        router.go(-1);
    }
</script>
<style lang="scss" scoped>
    @import './AddUser.scss';
</style>
