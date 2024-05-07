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
                            v-model:value="formState['companyType']"
                            style="width: 100%; box-shadow: none !important"
                            placeholder="请选择客户类型"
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
                                <a-col :span="10">
                                    <a-input
                                        placeholder="姓名"
                                        v-model:value="formState['systemContact']['contactName']"
                                    />
                                </a-col>
                               <a-form-item-rest>
                                    <a-col :span="14">
                                        <a-input
                                            @blur="(e)=>{validateContent(e,'systemContact')}"
                                            maxLength="11"
                                            style="width: 100%"
                                            placeholder="联系电话"
                                            v-model:value="formState['systemContact']['contactPhone']"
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
                    <a-form-item :name="`companyProfile`" label="客户简介">
                        <a-textarea
                            v-model:value="formState['companyProfile']"
                            placeholder="请输入客户简介"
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
                            :disabled="route.query.id?true:false"
                            v-model:value="formState['companyAccount']"
                            placeholder="请输入客户账号，使用英文字母字符区分大小写"
                        ></a-input>
                        <p class="illustrate">保存成功系统会自动生成密码，以短信发送至管理员</p>
                    </a-form-item>
                    <a-form-item
                        :name="`companyLevel`"
                        label="公司类别"
                        :rules="[{ required: true, trigger: 'change', message: '请选择公司类别' }]"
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
                            <a-col :span="10">
                                <a-form-item
                                    :name="['companyContactList', itemIndex, 'contactName']"
                                    :label="itemIndex == 0 ? '企业联系人' : ''"
                                    :rules="[
                                        { required: true, trigger: 'blur', message: '请输入姓名' },
                                    ]"
                                >
                                    <a-input placeholder="姓名" v-model:value="item.contactName" />
                                </a-form-item>
                            </a-col>
                            <a-col :span="14">
                                <a-form-item
                                    class="contact-tel"
                                    :name="['companyContactList', itemIndex, 'contactPhone']"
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
                                        maxLength="11"
                                        v-model:value="item.contactPhone"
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
    import { onMounted,onBeforeMount} from 'vue';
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
    import { message } from 'ant-design-vue';
    import { COMPANY_TYPE_OPTIONS} from '../user'
    const router = useRouter();
    const route = useRoute();
    const uploadImgEle = ref();
    onBeforeMount(async() => {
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
        if(route.query.id) {
            await getCompanyDetail(route.query.id).then(res => {
                if(res.code === 200) {
                    formState.value = res.data;
                    formState.value.customer = {
                        accountManagerName: res.data.accountManagerName,
                        accountManagerTel: res.data.accountManagerTel
                    };
                    formState.value.address = {
                        areaCode:[ res.data.provinceCode, res.data.cityCode, res.data.districtCode],
                        companyAddress: res.data.companyAddress,
                    }
                    formState.value.id = res.data.companyId
                    formState.value.systemContact = res.data.administrator? res.data.administrator:{contactName: '',contactPhone: '',type:1};
                    uploadImgEle.value.updateFileData([res.data.logo]);
                    formState.value.companyContactList = res.data.contactList.length? res.data.contactList: [{contactName: '',contactPhone: '',type:2}];
                    console.log('详情',formState.value);
                }
            }).catch(err => {});
        }
    }),
    onMounted( async() => {
        // let str =`<p><span style="color: rgb(0, 0, 0); font-family: Arial;">220kV </span><span style="color: rgb(0, 0, 0); font-family: 宋体;">升压站总平面布置为 </span><span style="color: rgb(0, 0, 0); font-family: Arial;">220mX95m</span><span style="color: rgb(0, 0, 0); font-family: 宋体;">，围墙内占地面积为 </span><span style="color: rgb(0, 0, 0); font-family: Arial;">20900m2</span><span style="color: rgb(0, 0, 0); font-family: 宋体;">。华电金山 </span></p><p><span style="color: rgb(0, 0, 0); font-family: 宋体;">风电项目占升压站总平面布置为 </span><span style="color: rgb(0, 0, 0); font-family: Arial;">164mX95m</span><span style="color: rgb(0, 0, 0); font-family: 宋体;">，占地面积为 </span><span style="color: rgb(0, 0, 0); font-family: Arial;">15580m2</span><span style="color: rgb(0, 0, 0); font-family: 宋体;">；本项目占升压站 </span></p><p><span style="color: rgb(0, 0, 0); font-family: 宋体;">的总平面布置为 </span><span style="color: rgb(0, 0, 0); font-family: Arial;">56mX95m</span><span style="color: rgb(0, 0, 0); font-family: 宋体;">，占地面积为 </span><span style="color: rgb(0, 0, 0); font-family: Arial;">5320m2</span><span style="color: rgb(0, 0, 0); font-family: 宋体;">。</span></p><p>
        //     <img src="https://whln.obs.cn-north-4.myhuaweicloud.com:443/one-step2/point-file/custom/%E5%90%95%E6%A2%81%E5%B8%82-2025%E5%B9%B4%E5%85%A8%E7%A4%BE%E4%BC%9A%E7%94%A8%E7%94%B5%E9%87%8F%E9%A2%84%E6%B5%8B%E8%A1%A8.png?AccessKeyId=SS39I306QS7VQY6L45Z8&Expires=1715072694&x-obs-security-token=ggpjbi1ub3J0aC00TYp7ImFjY2VzcyI6IlNTMzlJMzA2UVM3VlFZNkw0NVo4IiwibWV0aG9kcyI6WyJ0b2tlbiJdLCJyb2xlIjpbXSwicm9sZXRhZ2VzIjpbXSwidGltZW91dF9hdCI6MTcxNTA3MDA4ODM5MCwidXNlciI6eyJkb21haW4iOnsiaWQiOiI4YWE3MDQzNGYyYzI0M2RhYTY1Y2M2OWU3YWU3ZWM3YSIsIm5hbWUiOiJ3dWh1YW5sdm5lbmcifSwiaWQiOiI0ZDNhYTQ5YmQwODk0MDhmOTcxOWZlMzkzNTg4OGVkOSIsIm5hbWUiOiJoaWRfcmlfMWYxbjNsMTQ5NF9jIiwicGFzc3dvcmRfZXhwaXJlc19hdCI6IiIsInVzZXJfdHlwZSI6MTZ9fUppCuSpWNfuiPWW8IHE01NyLt1aMVstrjcE8_UCY9j26xKMjTuPTy22OqTSpE-ibrhAViMuNO8b-U30HRoA0DM37PHy2iax0NUNEbFJy58rHE5RuwLyqdYAdooG_7D5orc8jAhfzi-nxLjQfHbYfIwa7bckv58_QaqnBKA82SZQZhd5-1lLOzEApHknFd1nVgIayg7fh2zSkhEvYJ522zhlsmPkDxNRLceUvS8sdzeD7TBaZbUwILcfnis3PzVfRNcxEPvaPvIBLBBM0LYQuNSi698lYJW8_0REgBhGi4DJuWcFWXvjY6gUvJyKKprMuxbZlVD-FyV_2PUrcXS7Ldc%3D&Signature=NTv8LYULG9ZC1QlblmAtGZChXZw%3D" alt="吕梁市-2025年全社会用电量预测表.png" data-href="" style=""/></p><p><span style="color: rgb(0, 0, 0); font-family: 宋体;">风电场项目场址距离苏尼特左旗直线距离约 </span><span style="color: rgb(0, 0, 0); font-family: Arial;">30km</span><span style="color: rgb(0, 0, 0); font-family: 宋体;">，场址南侧有省道 </span><span style="color: rgb(0, 0, 0); font-family: Arial;">S301 </span><span style="color: rgb(0, 0, 0); font-family: 宋体;">通过， </span></p><p><span style="color: rgb(0, 0, 0); font-family: 宋体;">西侧有县道 </span><span style="color: rgb(0, 0, 0); font-family: Arial;">X921 </span><span style="color: rgb(0, 0, 0); font-family: 宋体;">通过，交通运输较为便利。 </span></p><p><span style="color: rgb(0, 0, 0); font-family: 宋体;">华电金山风电项目在升压站附近布置施工临时场地。本项目在每台风电机组周围布 </span></p><p><span style="color: rgb(0, 0, 0); font-family: 宋体;">置 </span><span style="color: rgb(0, 0, 0); font-family: Arial;">40X50m </span><span style="color: rgb(0, 0, 0); font-family: 宋体;">的风机吊装平台</span></p><p>
        //     <img src="https://whln.obs.cn-north-4.myhuaweicloud.com:443/one-step2/point-file/custom/%E5%B1%B1%E8%A5%BF%E7%9C%81%E7%94%B5%E5%8A%9B%E7%BC%BA%E5%8F%A3-1.png?AccessKeyId=SS39I306QS7VQY6L45Z8&Expires=1715072721&x-obs-security-token=ggpjbi1ub3J0aC00TYp7ImFjY2VzcyI6IlNTMzlJMzA2UVM3VlFZNkw0NVo4IiwibWV0aG9kcyI6WyJ0b2tlbiJdLCJyb2xlIjpbXSwicm9sZXRhZ2VzIjpbXSwidGltZW91dF9hdCI6MTcxNTA3MDA4ODM5MCwidXNlciI6eyJkb21haW4iOnsiaWQiOiI4YWE3MDQzNGYyYzI0M2RhYTY1Y2M2OWU3YWU3ZWM3YSIsIm5hbWUiOiJ3dWh1YW5sdm5lbmcifSwiaWQiOiI0ZDNhYTQ5YmQwODk0MDhmOTcxOWZlMzkzNTg4OGVkOSIsIm5hbWUiOiJoaWRfcmlfMWYxbjNsMTQ5NF9jIiwicGFzc3dvcmRfZXhwaXJlc19hdCI6IiIsInVzZXJfdHlwZSI6MTZ9fUppCuSpWNfuiPWW8IHE01NyLt1aMVstrjcE8_UCY9j26xKMjTuPTy22OqTSpE-ibrhAViMuNO8b-U30HRoA0DM37PHy2iax0NUNEbFJy58rHE5RuwLyqdYAdooG_7D5orc8jAhfzi-nxLjQfHbYfIwa7bckv58_QaqnBKA82SZQZhd5-1lLOzEApHknFd1nVgIayg7fh2zSkhEvYJ522zhlsmPkDxNRLceUvS8sdzeD7TBaZbUwILcfnis3PzVfRNcxEPvaPvIBLBBM0LYQuNSi698lYJW8_0REgBhGi4DJuWcFWXvjY6gUvJyKKprMuxbZlVD-FyV_2PUrcXS7Ldc%3D&Signature=g3MqVpGO11qHqMbIEO6dAk290so%3D" alt="山西省电力缺口-1.png" data-href="" style=""/></p>`
        // // let str =`<p><span style="color: rgb(0, 0, 0); font-family: Arial;">220kV </span><span style="color: rgb(0, 0, 0); font-family: 宋体;">升压站总平面布置为 </span><span style="color: rgb(0, 0, 0); font-family: Arial;">220mX95m</span><span style="color: rgb(0, 0, 0); font-family: 宋体;">，围墙内占地面积为 </span><span style="color: rgb(0, 0, 0); font-family: Arial;">20900m2</span><span style="color: rgb(0, 0, 0); font-family: 宋体;">。华电金山 </span></p><p><span style="color: rgb(0, 0, 0); font-family: 宋体;">风电项目占升压站总平面布置为 </span><span style="color: rgb(0, 0, 0); font-family: Arial;">164mX95m</span><span style="color: rgb(0, 0, 0); font-family: 宋体;">，占地面积为 </span><span style="color: rgb(0, 0, 0); font-family: Arial;">15580m2</span><span style="color: rgb(0, 0, 0); font-family: 宋体;">；本项目占升压站 </span></p><p><span style="color: rgb(0, 0, 0); font-family: 宋体;">的总平面布置为 </span><span style="color: rgb(0, 0, 0); font-family: Arial;">56mX95m</span><span style="color: rgb(0, 0, 0); font-family: 宋体;">，占地面积为 </span><span style="color: rgb(0, 0, 0); font-family: Arial;">5320m2</span><span style="color: rgb(0, 0, 0); font-family: 宋体;">。</span></p><p></p>`
        // let result =processRichText(str)
        // console.log('result',result);
        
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
        // console.log(uploadImgEle.value.getData());
        if (uploadImgEle.value.getData().length) {
            return Promise.resolve();
        } else {
            return Promise.reject('请选择要上传的公司logo');
        }
    };
    // 验证客户地址
    const validateAddress = async (_rult, value) => {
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
                mappingData:{
                    name:'contactName',
                    tel:'contactPhone'
                },
                trigger: [ 'change','blur'],
            },
        ],
        address: [
            {
                required: true,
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
                mappingData:{
                    name:'accountManagerName',
                    tel:'accountManagerTel'
                },
                trigger: 'blur',
            },
        ],
    };
    // 客户类型选项常量
    const customerTypeOptions = COMPANY_TYPE_OPTIONS;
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
                type:2
            },
        ],
        // contactTel: [{ name: '', tel: '' }],
        customer: {
            customerName: '',
            customerTel: '',
        },
        
    });
    const onFinish = async(values) => {
        // console.log(uploadImgEle.value.fileList);
        // console.log('Received values of form: ', values);
        // console.log('formState: ', formState);
        const regex = /:443\/(.*?)\?/;
        const matchResult = uploadImgEle.value.getData()[0]['filePath'].match(regex);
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
            systemContact
        } = {...formState.value.customer, ...formState.value};
        let data = {
            provinceCode,
            cityCode,
            districtCode,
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
            logo: matchResult && matchResult[1]||'',
            useType,
            systemContact
        }
        if(route.query.id) {
            data.id = formState.value.companyId;
        }
        try {
            const res = route.query.id? await updateCompany(data) : await createUser(data);
            if(res.code === 200) {
                let msg = route.query.id? '修改成功' : '添加成功';
                message.success(msg);
                router.go(-1);
            }
        }catch(err) {
            // console.log(err);
        }
        
    };
    // 取消表单操作
    const cancel = () => {
        formRef.value.resetFields();
        router.go(-1);
    }
    // 校验部分字段
    const validateContent = (e,type)=>{
        formRef.value.validateFields([`${type}`]);
    
    }
</script>
<style lang="scss" scoped>
    @import './AddUser.scss';
</style>
