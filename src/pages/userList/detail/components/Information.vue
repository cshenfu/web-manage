<template>
    <div class="detail-header">
        <div class="header-info">
            <div class="logo">
                <a-image :src="dataInfoDetail.logo"></a-image>
                <!-- <img :src="dataInfoDetail.logo" alt="" /> -->
            </div>
            <div class="info">
                <h3>
                    <span>{{
                       dataInfoDetail.companyName ? dataInfoDetail.companyName : '--'
                    }}</span>
                    <!-- 个人账户 -->
                    <span v-if="dataInfoDetail.companyType == 4">
                        {{ dataInfoDetail?.companyEnName }}
                    </span>
                    <div>
                        <p>
                            <iconpark-icon size="20" name="kehujingli"></iconpark-icon>
                            <span
                                >客户经理：<i
                                    >{{ dataInfoDetail.accountManagerName }}/{{
                                        dataInfoDetail.accountManagerTel
                                    }}</i
                                ></span
                            >
                            
                        </p>
                        <p v-if="props.showMore">
                            <iconpark-icon size="20" name="dailiguanli" style="color: #036b64"></iconpark-icon>
                            <span
                                >代理名称：<i
                                    >{{ dataInfoDetail.agentName?dataInfoDetail.agentName :'--' }}</i
                                ></span
                            >
                            
                        </p>
                    </div>
                </h3>
                <h5>
                    <a-tag color="#1CAF6B">{{ getCompanyType(dataInfoDetail.companyType) }}</a-tag>
                    <a-tag color="#6E8EFC">{{ getCompanyLevel(dataInfoDetail.companyLevel) }}</a-tag>
                    <a-tag color="#60A1FF">{{ getUseType(dataInfoDetail.useType) }}</a-tag>
                </h5>
                <p>
                    <!-- <span
                        >管理员：
                        <i>
                            {{ dataInfoDetail.administrator?.contactName }}/
                            {{
                                dataInfoDetail.administrator?.contactPhone
                            }}
                        </i>
                    </span> -->
                    <span>公司联系人：
                        <template v-for="(item, index) in dataInfoDetail.contactList" :key="index">
                            <i>{{ item.contactName }} / {{ item.contactPhone }}</i>
                            <span v-if="index !== dataInfoDetail.contactList.length - 1"></span>
                        </template>
                    </span>
                </p>
                <p>
                    <span>设计公司：
                        <i>{{ dataInfoDetail.designName? dataInfoDetail.designName : '五环绿能(北京)工程科技有限公司'}}</i>
                    </span>
                </p>
                <p v-if="props.showMore">
                    <!-- <span>平台地址：
                        <i class="special">{{ dataInfoDetail.link ? dataInfoDetail.link : '--'}}</i>
                    </span> -->
                    <span>客户地址：
                        <i>{{dataInfoDetail.completeAdress}} {{ dataInfoDetail.companyAddress }}</i>
                    </span>
                </p>
                <p v-if="props.showMore">
                    <span>{{dataInfoDetail.companyProfile}}</span>
                </p>
                <div v-if="props.showMore" class="handle-icon" @click="goJumpEdit">
                    <iconpark-icon class="edit-icon" name="baibianji"></iconpark-icon>
                </div>
            </div>
        </div>
    </div>
</template>
<style scoped lang="scss">
    @import './Information.scss';
</style>
<script setup>
    import {getAreaName} from '../../../../utils/utils'
    import { watch,ref,onBeforeMount } from 'vue';
    import { useRouter, useRoute } from 'vue-router';
    import { getProvince, } from '@/api/modules/public';
    import {
        STOP_USER_STATUS_OPTIONS,
        COMPANY_TYPE_OPTIONS,
        COMPANY_LEVEL_OPTIONS,
        PACKAGE_TYPE_OPTIONS,
        USE_TYPE_OPTIONS,
    } from '../../user';
    const props = defineProps({
        showMore: {
            type: Boolean,
            default: true,
        },
        dataInfo: {
            type: Object,
            default: () => {},
        },
    });
    const dataInfoDetail = ref(props.dataInfo);
    const getCompanyLevel = (level) => {
        return COMPANY_LEVEL_OPTIONS.find((item) => item.value === level)?.label || '--';
    };
    // 获取使用方式
    const getUseType = (type) => {
        return USE_TYPE_OPTIONS.find((item) => item.value === type)?.label || '--';
    };
    const getCompanyType = (type) => {
        return COMPANY_TYPE_OPTIONS.find((item) => item.value === type)?.label || '--';
    };
    watch(
        () => props.dataInfo,
        (val) => {
            console.log(val);
            if(val) {
                dataInfoDetail.value = val;
                // getLogoUrl(val.logo);
            }
        },
        {
            immediate: true,
            deep: true,
        },
    );
    const router = useRouter();
    const route = useRoute();
    // 跳转到编辑账户页面
    const goJumpEdit = () => {
        router.push({
            path: '/user/add',
            query: {
                id: route.query.id,
            },
        });
        console.log('用户信息编辑页面');
    };
    onBeforeMount(async() => {
        try {
            const res = await getProvince();
            if(res.code === 200){
                let codes =[ dataInfoDetail.value.provinceCode,dataInfoDetail.value.cityCode,dataInfoDetail.value.districtCode]
                dataInfoDetail.value.completeAdress = getAreaName(codes,res.data?.subList)
            }
        }catch (e) {
            console.log(e);
        }
    })
</script>
