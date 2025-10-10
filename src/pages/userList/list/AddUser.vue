<template>
    <div class="add-user-component">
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
                        :name="`companyName`"
                        label="客户主体名称"
                        :rules="[{ required: true, message: '请输入客户主体名称' }]"
                    >
                        <a-input
                            v-model:value="formState['companyName']"
                            placeholder="请输入客户主体名称"
                        ></a-input>
                    </a-form-item>
                    <a-form-item
                        :name="`companyType`"
                        label="客户类型"
                        :rules="[{ required: true, trigger: 'change', message: '请选择客户类型' }]"
                    >
                        <a-select
                            ref="select"
                            :getPopupContainer="trigger => trigger.parentNode"
                            v-model:value="formState['companyType']"
                            style="width: 100%; box-shadow: none !important"
                            placeholder="请选择客户类型"
                            @change="changeCompanyTypeEvent"
                        >
                            <a-select-option
                                v-for="item in customerTypeOptions"
                                :value="item.value"
                                >{{ item.label }}</a-select-option
                            >
                        </a-select>
                        <p class="illustrate" style="visibility:hidden">纯属是占位</p>
                    </a-form-item>
                    <a-form-item
                        :name="`useType`"
                        label="使用方式"
                        :rules="[{ required: true, message: 'input something' }]"
                    >
                        <a-radio-group
                            v-model:value="formState['useType']"
                            :options="customerUseOptions"
                        />
                    </a-form-item>
                    <a-form-item :name="`systemContact`" label="系统管理员">
                        <a-input-group>
                            <a-row :gutter="16">
                                <a-col :span="6">
                                    <a-input
                                        placeholder="姓名"
                                        v-model:value="formState['systemContact']['contactName']"
                                    />
                                </a-col>
                               <a-form-item-rest>
                                    <a-col :span="6">
                                        <a-input
                                            @blur="(e)=>{validateContent(e,'systemContact')}"
                                            maxLength="11"
                                            style="width: 100%"
                                            placeholder="联系电话"
                                            v-model:value="formState['systemContact']['contactPhone']"
                                        />
                                    </a-col>
                               </a-form-item-rest>
                               <a-form-item-rest>
                                    <a-col :span="6">
                                        <a-input
                                            style="width: 100%"
                                            placeholder="部门"
                                            v-model:value="formState['systemContact']['dept']"
                                        />
                                    </a-col>
                               </a-form-item-rest>
                               <a-form-item-rest>
                                    <a-col :span="6">
                                        <a-input
                                            style="width: 100%"
                                            placeholder="职务"
                                            v-model:value="formState['systemContact']['job']"
                                        />
                                    </a-col>
                               </a-form-item-rest>
                            </a-row>
                        </a-input-group>
                    </a-form-item>
                    <a-form-item :name="`address`" label="客户地址">
                        <a-input-group>
                            <a-row :gutter="16">
                                <a-col :span="8">
                                    <a-cascader
                                        :fieldNames="{
                                            label: 'regionName',
                                            value: 'regionCode',
                                            children: 'subList',
                                        }"
                                        :getPopupContainer="trigger => trigger.parentNode"
                                        style="width: 100%"
                                        v-model:value="formState['address']['areaCode']"
                                        :options="customerAddressOptions"
                                        placeholder="请选择省市区"

                                        
                                    />
                                </a-col>
                                <a-form-item-rest>
                                    <a-col :span="16">
                                        <a-input
                                            @blur="(e)=>{validateContent(e,'address')}"
                                            placeholder="请输入详细地址"
                                            v-model:value="formState['address']['companyAddress']"
                                        />
                                    </a-col>
                                </a-form-item-rest>
                            </a-row>
                        </a-input-group>
                    </a-form-item>
                    <a-form-item
                        :name="`agentName`"
                        label="代理方"
                        :rules="[{ required: false, message: '请输入代理方' }]"
                    >
                        <a-input
                            :disabled="isEditClueFlag || isEditFlag"
                            v-model:value="formState['agentName']"
                            placeholder="请输入代理方"
                        ></a-input>
                    </a-form-item>
                    <a-form-item :name="`companyProfile`" label="客户简介">
                        <a-textarea
                            v-model:value="formState['companyProfile']"
                            placeholder="请输入客户简介"
                            showCount
                            :maxlength="1000"
                            :rows="4"
                        />
                    </a-form-item>
                </a-col>
                <a-col :span="10" :offset="1">
                    <a-form-item :name="`companyEnName`" label="英文简称">
                        <a-input
                            v-model:value="formState['companyEnName']"
                            placeholder="请输入英文简称-省份简称，如，HD-JX"
                        ></a-input>
                    </a-form-item>
                    <a-form-item :name="`companyAccount`" label="用户账号">
                        <a-input
                            :disabled="isEditFlag"
                            v-model:value="formState['companyAccount']"
                            placeholder="请输入客户账号，使用英文字母字符区分大小写"
                        ></a-input>
                        <p class="illustrate">保存成功系统会自动生成密码，以短信发送至管理员</p>
                    </a-form-item>
                    <a-form-item
                        :name="`companyLevel`"
                        label="公司类别"
                        :rules="[{ required: true, trigger: 'change', message: '请选择公司类别' }]"
                        v-if="formState['companyType'] !== 4"
                    >
                        <a-radio-group
                            v-model:value="formState['companyLevel']"
                            :options="enterpriseTypeOptions"
                        />
                    </a-form-item>
                    <a-form-item :name="`parentId`" label="所属上级公司"
                      v-if="formState.companyLevel !==1"
                      :rules="[{ required: formState.companyLevel ==1? false:true, trigger: 'change', message: '请选择所属上级公司' }]"
                    >
                        <a-select
                            v-model:value="formState['parentId']"
                            style="width: 100%; box-shadow: none !important"
                            placeholder="请选择所属上级公司"
                        >
                            <a-select-option
                                v-for="item in parentCompanyOptions"
                                :value="item.id"
                                >{{ item.companyName }}</a-select-option
                            >
                        </a-select>
                    </a-form-item>    
                    <div v-for="(item, itemIndex) in formState.companyContactList">
                        <a-row :gutter="16">
                            <a-col :span="6">
                                <a-form-item
                                    :name="['companyContactList', itemIndex, 'contactName']"
                                    :label="itemIndex == 0 ? '企业联系人' : ''"
                                    :rules="[
                                        { required: false, trigger: 'blur', message: '请输入姓名' },
                                    ]"
                                >
                                    <a-input placeholder="姓名" v-model:value="item.contactName" />
                                </a-form-item>
                            </a-col>
                            <a-col :span="6">
                                <a-form-item
                                    class="contact-tel"
                                    :name="['companyContactList', itemIndex, 'contactPhone']"
                                    :rules="[
                                        {
                                            required: false,
                                            trigger: 'blur',
                                            validator: validateTel,
                                        },
                                    ]"
                                    :label="itemIndex == 0 ? '.' : ''"
                                >
                                    <a-input
                                        style="width: 100%"
                                        placeholder="联系电话"
                                        maxLength="11"
                                        v-model:value="item.contactPhone"
                                    />
                                </a-form-item>
                            </a-col>
                            <a-col :span="6">
                                <a-form-item
                                    class="contact-tel"
                                    :name="['companyContactList', itemIndex, 'dept']"
                                    :rules="[
                                        {
                                            required: false,
                                            trigger: 'blur',
                                        },
                                    ]"
                                    :label="itemIndex == 0 ? '.' : ''"
                                >
                                    <a-input
                                        style="width: 100%"
                                        placeholder="请输入部门"
                                        v-model:value="item.dept"
                                    />
                                </a-form-item>
                            </a-col>
                            <a-col :span="6">
                                <a-form-item
                                    class="contact-tel"
                                    :name="['companyContactList', itemIndex, 'job']"
                                    :rules="[
                                        {
                                            required: false,
                                            trigger: 'blur',
                                        },
                                    ]"
                                    :label="itemIndex == 0 ? '.' : ''"
                                >
                                    <a-input
                                        style="width: 100%"
                                        placeholder="请输入职务"
                                        v-model:value="item.job"
                                    />
                                </a-form-item>
                            </a-col>
                            <a-col class="right-group" :style="{'margin-top': itemIndex == 0 ? '30px' : '0'}">
                                <iconpark-icon
                                    v-show="formState.companyContactList.length > 1"
                                    @click="delContact(itemIndex)"
                                    :size="16"
                                    name="shanjian"
                                ></iconpark-icon>
                                <iconpark-icon
                                    v-show="
                                        itemIndex == formState.companyContactList.length - 1 &&
                                        formState.companyContactList.length < 5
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
                                        v-model:value="formState['customer']['accountManagerName']"
                                    />
                                </a-col>
                                <a-form-item-rest>
                                     <a-col :span="14">
                                        <a-input
                                            @blur="(e)=>{validateContent(e,'customer')}"
                                            maxLength="11"
                                            style="width: 100%"
                                            placeholder="联系电话"
                                            v-model:value="formState['customer']['accountManagerTel']"
                                        />
                                    </a-col>
                                </a-form-item-rest>
                            </a-row>
                        </a-input-group>
                    </a-form-item>

                    <a-form-item
                        :name="`designName`"
                        label="设计单位"
                        :rules="[{ required: false, message: '请输入设计单位名称' }]"
                    >
                        <a-input
                            v-model:value="formState['designName']"
                            placeholder="请输入设计单位名称，不填写默认我们平台"
                        ></a-input>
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
        <!-- 设备绑定 -->
        <tips-modal
            :width="'490px'"
            tipType="success" 
            class="tip-content-modal"
            :title="requireTipsTitle"
            :okText="okText"  
            :openTipsModal.sync="openTipsManageModal" 
            @handleChangeFileModal="handleSaveModal" >
            <template #contentBody>
                <p class="require-modal-tip">{{ requireTipsContent }}</p> 
                <p class="require-modal-tip" v-if="isSameName">
                    系统监测到您修改了用户主体名称，修改为：<span>{{ formState.companyName }}</span>
                </p> 
            </template>
        </tips-modal>
    </div>
</template>
<script setup>
    import { useRouter, useRoute } from 'vue-router';
    import { onMounted,onBeforeMount,onUnmounted} from 'vue';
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
    import{createUser,getCompanyDetail,getCompanySimpleList,updateCompany} from '@/api/modules/user';
    import {getCustomerPotentialById } from '@/api/modules/clue';
    import { message } from 'ant-design-vue';
    import { COMPANY_TYPE_OPTIONS} from '../user'
    import TipsModal from './components/TipsModal.vue';
    const router = useRouter();
    const route = useRoute();
    const uploadImgEle = ref();
    const openTipsManageModal = ref(false)
    const requireTipsTitle = ref('新增用户')
    const okText = ref('确定新增')
    const requireTipsContent = ref('确定当前账号信息么?')
    const oldCompanyName = ref('')
    const isSameName = ref(false)
    const isEditFlag = ref(false)
    const isEditClueFlag = ref(false)
    onBeforeMount(async() => {
        isEditFlag.value = route.query.id ? true: false
        isEditClueFlag.value = route.query.clueId ? true: false
        sessionStorage.setItem('obsPath', 'company/user/');
        await getProvince().then(res => {
            if(res.code === 200) {
                customerAddressOptions.value =  res.data?.subList;
            }
        }).catch(err => {});
        await getCompanySimpleList().then(res => {
            if(res.code === 200) {
                parentCompanyOptions.value = res.data;
            }else {
                parentCompanyOptions.value = [];
            }
        }).catch(err => {});
        if(isEditFlag.value) {
            getCompanyDetailFn(route.query.id);
        }
        if(route.query.clueId){
            getClueDetailFn()
        }
    }),
    onMounted( async() => {

    });
    onUnmounted(() => {
        sessionStorage.removeItem('obsPath');
    });
    // 正则
    // 1.只包含英文字母和中划线
    const reg1 = /^[a-zA-Z-]+$/;
    // 2.只包含英文字母（又TM要字符_-）
    const reg2 = /^[a-zA-Z-_]+$/;
    // 3.手机号验证
    const reg3 = /^1[3456789]\d{9}$/;
    // 4.固定电话验证
    // const reg4 = /^(\+\d{1,3}[-. ]?)?\d{1,3}[-. ]?\d{4,5}[-. ]?\d{3}[-. ]?\d{4}$/;
    // 验证logo文件是否上传
    const validateLogo = async (_rult, value) => {
        // console.log(uploadImgEle.value.getData());
        if (uploadImgEle.value.getData().length) {
            console.log(uploadImgEle.value.getData());
            return Promise.resolve();
        } else {
            return Promise.reject('请选择要上传的公司logo');
        }
    };
    // 验证客户地址
    const validateAddress = async (_rult, value) => {
        if (formState.value['companyType'] == 4) {
            return Promise.resolve();
        }
        if (value['areaCode'] && value['companyAddress']) {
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
    // 验证企业联系人信息
    const validateContact = async (_rult, value) => {
        if (value.contactName) {
            if (value.contactPhone) {
                if (reg3.test(value.contactPhone)) {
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
    const validateTel = async (_rult, value) => {
        if(!value){
            return Promise.resolve();
        }
        if (reg3.test(value)) {
                return Promise.resolve();
            } else {
                return Promise.reject('请输入正确格式的联系电话');
            }
    };

    // 表单验证规格
    const rules = {
        logo: [
            {
                required: false,
                // validator: validateLogo,
                trigger: 'change',
            },
        ],
        systemContact: [
            {
                required: true,
                validator: validateCommonInfo,
                // 映射字段
                mappingData:{
                    name:'contactName',
                    tel:'contactPhone'
                },
                trigger: [ 'change','blur'],
            },
        ],
        address: [
            {
                required: false,
                validator: validateAddress,
                trigger: 'change',
            },
        ],
        companyEnName: [
            {
                required: true,
                validator: validateAbbreviation,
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
        companyContactList: [
            {
                required: false,
                // validator: validateContact,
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
                mappingData:{
                    name:'accountManagerName',
                    tel:'accountManagerTel'
                },
                trigger: 'blur',
            },
        ]
    };
    // 客户类型选项常量
    const customerTypeOptions = COMPANY_TYPE_OPTIONS;
    const changeCompanyTypeEvent = () => {
        if (formState.value.companyType == 4) {
            // 客户类型为个体4时，英文简称固定为“GTH”
            formState.value.companyEnName = 'GTH';
        }
    }
    // 客户使用方式选项常量
    const customerUseOptions = reactive([
    {
            label: '公有云',
            value: 1,
        },
        {
            label: '私有部署',
            value: 2,
        },
    ]);
    // 所属上级公司
    const parentCompanyOptions = ref([]);
    // 客户地址省级联动常量
    const customerAddressOptions = ref([]);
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
    // 上级企业查询常量
    
    // 添加企业联系人
    const addContact = () => {
        formState.value.companyContactList.push({
            contactName: '',
            contactPhone: '',
            dept:'',
            job:'',
            type:2
        });
    };
    // 删除企业联系人
    const delContact = (index) => {
        formState.value.companyContactList.splice(index, 1);
    };
    // 表单元素
    const formRef = ref();
    // 表单初始化
    const formState = ref({
        companyName:'', // 公司名称
        useType: 1, // 客户类型
        systemContact: {
            contactName: '',
            contactPhone: '',
            dept:'',
            job:'',
            type:1
        },
        address: {
            areaCode: '',
            companyAddress: '',
        },
        companyProfile: '', // 公司简介
        companyEnName:'', // 公司英文简称
        companyAccount: '', // 公司账号
        companyType: 1, // 公司类型
        companyLevel: 1, // 公司级别
        parentId:null, // 上级公司 
        companyContactList: [
            {
                contactName: '',
                contactPhone: '',
                dept:'',
                job:'',
                type:2
            },
        ],
        // contactTel: [{ name: '', tel: '' }],
        customer: {
            accountManagerName: '屈付鹏',
            accountManagerTel: '15562598617',
        },
        designCompany: 1,
        designName	: '',
        agentName: '', // 代理方名称
        agentRelaId: '', // 代理方id
         
    });
    // 确认窗口
    const handleSaveModal = (val)=> {
        if(val) {
            submitData()
        }else {
            openTipsManageModal.value = false
        }
        console.log('------',val);
        
    }
    const onFinish = async(values) => {
        // console.log(uploadImgEle.value.fileList);
        console.log('Received values of form: ', values);
        // console.log('formState: ', formState);
        requireTipsTitle.value = route.query.id? '修改用户' : '新增用户';
        okText.value = route.query.id? '确定保存' : '确定新增';
        requireTipsContent.value = route.query.id? '确定保存已修改的用户信息么？' : '确定当前用户账号信息么？';
        if(oldCompanyName.value !== formState.value.companyName && route.query.id) {
            isSameName.value = true;
        }else {
            isSameName.value = false;
        }
        openTipsManageModal.value = !openTipsManageModal.value
        
    };
    // 提交数据
    const submitData = async()=> {
        // const matchResult = uploadImgEle.value.getData()[0]['filePath'].match(regex);
        console.log('我就是看看',uploadImgEle.value.getData());
        let logo = uploadImgEle.value.getData()
        const matchResult = logo && logo.length ? logo[0]['filePath'] : '';
        let  [provinceCode, cityCode, districtCode,] = [...formState.value.address.areaCode];
        let {
            accountManagerName,
            accountManagerTel,
            companyAccount,
            companyContactList,
            companyEnName,
            companyLevel,
            companyType,
            parentId,
            companyName,
            companyProfile,
            useType,
            systemContact,
            designName,
            agentRelaId,
        } = {...formState.value,...formState.value.customer};
        console.log(accountManagerName);
        console.log(formState.value.customer);
        let data = {
            provinceCode,
            cityCode,
            districtCode,
            // accountManagerName: formState.value.customer.accountManagerName,
            // accountManagerTel: formState.value.customer.accountManagerTel,
            accountManagerName,
            accountManagerTel,
            companyAddress: formState.value.address.companyAddress,
            companyAccount,
            companyContactList,
            companyEnName,
            companyLevel,
            companyType,
            parentId,
            companyName,
            companyProfile,
            // logo: matchResult && matchResult[1]||'',
            logo: matchResult,
            useType,
            systemContact,
            designName:designName?designName:'五环绿能(北京)工程科技有限公司',
            agentRelaId,
        }
        if(route.query.id) {
            data.id = formState.value.companyId;
            delete data.agentName
        }
        try {
            const res = route.query.id? await updateCompany(data) : await createUser(data);
            if(res.code === 200) {
                openTipsManageModal.value = false;
                let msg = route.query.id? '修改成功' : '添加成功';
                message.success(msg);
                router.go(-1);
            }
        }catch(err) {
            // console.log(err);
        }
    }
    // 取消表单操作
    const cancel = () => {
        formRef.value.resetFields();
        router.go(-1);
    }
    // 校验部分字段
    const validateContent = (e,type)=>{
        formRef.value.validateFields([`${type}`]);
    
    }
    // 获取账号详情
    const getCompanyDetailFn = async(id)=>{
        try {
            await getCompanyDetail(id).then(res => {
                if(res.code === 200) {
                    formState.value = res.data;
                    oldCompanyName.value = res.data.companyName;
                    formState.value.customer = {
                        accountManagerName: res.data.accountManagerName,
                        accountManagerTel: res.data.accountManagerTel
                    };
                    formState.value.agentName = res.data.agentName
                    formState.value.agentRelaId = res.data.agentRelaId
                    
                    formState.value.address = {
                        areaCode:[ res.data.provinceCode, res.data.cityCode, res.data.districtCode],
                        companyAddress: res.data.companyAddress,
                    }
                    if (res.data.companyType == 4) {
                        // 个人类型
                        if (!res.data.provinceCode && !res.data.cityCode && !res.data.districtCode) {
                            formState.value.address = {
                                areaCode: '',
                                companyAddress: '',
                            }
                        }
                    }
                    formState.value.parentId = res.data.parentId ? res.data.parentId : null
                    formState.value.id = res.data.companyId
                    formState.value.systemContact = res.data.administrator? res.data.administrator:{contactName: '',contactPhone: '',dept:'',job:'',type:1};
                    if(res.data.logo){
                        uploadImgEle.value.updateFileData([res.data.logo]);
                    }
                    formState.value.companyContactList = res.data.contactList.length? res.data.contactList: [{contactName: '',contactPhone: '',dept:'',job:'',type:2}];
                    console.log('详情',formState.value);
                }
            }).catch(err => {});
        } catch (error) {
            
        }
    }
    // 获取线索详情,拼装数据
    const getClueDetailFn = async() => {
        let params = {
            potentialId: route.query.clueId
        }
        try {
            let res = await getCustomerPotentialById(params)
            if(res.data) {
                    let {
                        companyName,
                        companyProfile,
                        customerDept:dept,
                        customerName:contactName,
                        customerPost:job,
                        enterpriseNature:companyType,
                        phoneNum:contactPhone,
                        agentName,
                        agentRelaId
                    } = res.data
                    formState.value = {
                        ...formState.value,
                        companyName,
                        companyProfile,
                        companyType,
                        agentName,
                        agentRelaId,
                    }
                    oldCompanyName.value = res.data.companyName;
                    formState.value.companyContactList =[ {contactName: '',contactPhone: '',dept:'',job:'',type:2}];
                    formState.value.systemContact =  {
                        contactName,
                        contactPhone,
                        dept,
                        job,
                        type:1
                    };
                    if(formState.value.companyType == 4) {
                        formState.value.companyEnName = 'GTH';
                        formState.value.companyName = contactName;
                    }
            }
            // console.log(formState.value,'详情接口',res);
        } catch(err) {

        }
    }
</script>
<style lang="scss" scoped>
    @import './AddUser.scss';
</style>
