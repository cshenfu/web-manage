<template>
    <div>
        <!-- 设备绑定 -->
        <tips-modal
            :width="'490px'"
            tipType="success"
            class="tip-content-modal"
            :okText="'保存'"
            :openTipsModal.sync="openTipsManageModal"
            @handleChangeFileModal="handleBindDeviceModal"
        >
            <template #customTitle>绑定设备</template>
            <template #contentBody>
                <a-form
                    :colon="false"
                    class="bind-form"
                    ref="bindDeviceFormRef"
                    :model="bindDeviceformState"
                    :labelCol="labelCol"
                    labelAlign="left"
                >
                    <a-form-item label="选择客户" name="customer">
                        <div class="name-detail">
                            <p>{{ bindDeviceformState.companyName }}</p>
                            <p>账号：{{ bindDeviceformState.companyCode }}</p>
                        </div>
                        <div class="name-tip" v-if="bindDeviceformState.operationType == 'add'"
                            >当前主体无绑定设备</div
                        >
                        <div class="name-tip has-bind-clor" v-else>当前主体已绑定设备</div>
                    </a-form-item>
                    <a-form-item label="操作类型">
                        <div class="operation-type">
                            <p>{{
                                bindDeviceformState.operationType == 'add' ? '初次绑定' : '更换设备'
                            }}</p>
                        </div>
                    </a-form-item>
                    <a-form-item
                        label="选择设备"
                        name="ukeyId"
                        :rules="[{ required: true, trigger: 'blur', validator: validateUkeyId }]"
                    >
                        <a-select
                            v-model:value="bindDeviceformState.ukeyId"
                            style="width: 358px"
                            @change="changeDevice"
                            placeholder="请选择设备"
                        >
                            <a-select-option
                                :value="item.ukeyId"
                                v-for="(item, index) in deviceList"
                                :key="index"
                                :channel="item"
                                >{{ item.ukeyId }}</a-select-option
                            >
                        </a-select>
                    </a-form-item>
                    <a-form-item label="原因" name="reason">
                        <a-textarea
                            style="width: 358px"
                            :auto-size="{ minRows: 2, maxRows: 5 }"
                            v-model:value="bindDeviceformState.reason"
                            placeholder="请输入原因"
                        />
                    </a-form-item>
                </a-form>
            </template>
        </tips-modal>
    </div>
</template>

<script setup>
    import {
        ref,
        reactive,
        toRefs,
        onBeforeMount,
        onMounted,
        watch,
        computed,
        nextTick,
    } from 'vue';
    import { useRoute, useRouter } from 'vue-router';
    import { message } from 'ant-design-vue';
    import dayjs from 'dayjs';
    import TipsModal from './TipsModal.vue';
    import {
        getCompanyDevice,
        getDeviceIsBind,
        companyBindDevice,
        getNoRelaListDevice,
    } from '@/api/modules/user';
    const props = defineProps({
        openTipsManageModal: {
            type: Boolean,
            default: false,
        },
        selectData: {
            type: Object,
            default: () => {},
        },
    });
    const emits = defineEmits(['update:openTipsManageModal']);
    // 校验
    const validateUkeyId = (rule, value, callback) => {
        if (!value) {
            return Promise.reject('请选择设备');
        } else {
            if (!bindDeviceformState.value.isBind) {
                console.log('bindDeviceformState.value.isBind', bindDeviceformState.value.isBind);
                if (bindDeviceformState.value.hasBind == value) {
                    return Promise.resolve();
                } else {
                    return Promise.reject('该设备已绑定其他账号，请重新选择');
                }
            } else {
                return Promise.resolve();
            }
        }
    };
    const bindDeviceFormRef = ref(null);
    // 绑定设备表单
    const bindDeviceformState = ref({
        companyId: '',
        companyName: '',
        companyCode: '',
        operationType: 'add',
        isBind: false,
        ukeyId: null,
        pubKey: null,
        reason: '',
        hasBind: null,
    });
    const labelCol = {
        style: {
            width: '70px',
            marginRight: '6px',
        },
    };
    const deviceList = ref([]);
    // 查询绑定设备
    const getCompanyDeviceResult = async (id) => {
        try {
            const res = await getCompanyDevice(id);
            if (res.code == 200) {
                // 兼容没有数据的情况
                if(res.data) {
                    bindDeviceformState.value.operationType = res.data.ukeyId ? 'update' : 'add';
                    (bindDeviceformState.value.ukeyId = res.data.ukeyId || null),
                    (bindDeviceformState.value.pubKey = res.data.pubKey || null),
                    (bindDeviceformState.value.isBind = res.data.ukeyId ? true : false),
                    (bindDeviceformState.value.hasBind = res.data.ukeyId);
                }
                console.log('bindDeviceformState', bindDeviceformState.value);
                if (res.data?.pubKey) {
                    // 如果有绑定设备，要把当前数据手动添加到未绑定设备数据里面
                    deviceList.value.push(res.data);
                    bindDeviceformState.value.ukeyId = res.data.ukeyId;
                }
            }
        } catch (err) {
            console.log(err);
        }
    };
    // 选择的设备进行校验是否被绑定
    const changeDevice = (val, options) => {
        bindDeviceformState.value.pubKey = options.channel.value;
        getDeviceIDIsBind(val);
    };
    // 查询设备是否被绑定
    const getDeviceIDIsBind = async (id) => {
        try {
            const res = await getDeviceIsBind({ ukey_id: id });
            if (res.code == 200) {
                bindDeviceformState.value.isBind = res.data;
                bindDeviceFormRef.value.validateFields(['ukeyId']);
            }
        } catch (err) {
            console.log(err);
        }
    };
    // 获取绑定设备数据
    const handleBindDeviceModal = (val) => {
        if (val) {
            bindDeviceFormRef.value
                .validateFields()
                .then(() => {
                    companyBindDeviceSubmit();
                })
                .catch((error) => {
                    console.log('错误', error);
                    return;
                });
        } else {
            emits('update:openTipsManageModal', val);
            bindDeviceFormRef.value.resetFields();
        }
    };
    // 获取未绑定设备数据
    const getNoRelaList = () => {
        deviceList.value = [];
        getNoRelaListDevice().then((res) => {
            if (res.code == 200 && res.data) {
                deviceList.value = res.data;
                getCompanyDeviceResult({ companyId: props.selectData.companyId });
            }
        });
    };
    // 获取用户选择的设备keyId,pubKey
    const getKeyId = (value) => {
        console.log(value);
        const index = deviceList.value.findIndex(ele => ele.ukeyId == value);
        console.log(index);
        if (index > -1) {
            return {keyId: deviceList.value[index].id, pubKey: deviceList.value[index].pubKey};
        } else {
            return null;
        }
    }
    // 客户添加绑定设备
    const companyBindDeviceSubmit = async () => {
        let { companyId, operationType, ukeyId, reason } = bindDeviceformState.value;
        let { pubKey, keyId } = getKeyId(bindDeviceformState.value.ukeyId);
        let data = {
            companyId,
            pubKey,
            // operationType,
            ukeyId,
            reason,
            type: bindDeviceformState.value.operationType === 'update' ? 2 : 1,
            keyId: keyId
        };
        console.log(data);
        // debugger
        try {
            const res = await companyBindDevice(data);
            if (res.code == 200) {
                bindDeviceFormRef.value.resetFields();
                emits('update:openTipsManageModal', !props.openTipsManageModal);
                message.success('绑定设备成功');
            } 
        } catch (err) {
            console.log(err);
        }
    };

    onBeforeMount(() => {
        //console.log('2.组件挂载页面之前执行----onBeforeMount')
    });
    onMounted(() => {
        //console.log('3.-组件挂载到页面之后执行-------onMounted')
    });
    watch(
        () => props.openTipsManageModal,
        (ol, nl) => {
            if (props.openTipsManageModal) {
                bindDeviceformState.value.companyId = props.selectData.companyId;
                bindDeviceformState.value.companyName = props.selectData.companyName;
                bindDeviceformState.value.companyCode = props.selectData.companyCode;
                
                getNoRelaList();
            } else {
                nextTick(() => {
                    bindDeviceFormRef.value.resetFields();
                });
            }
        },
    );
</script>
<style scoped lang="scss">
    .name-detail {
        width: 358px;
        background: #ffffff;
        border-radius: 4px;
        padding: 5px 12px;
        border: 1px solid #d2d5e1;
        p {
            font-size: 12px;
            color: #363b4d;
            line-height: 20px;
        }
    }
    .name-tip {
        font-size: 12px;
        color: #7c8294;
        line-height: 12px;
        margin-top: 8px;
    }
    .has-bind-clor {
        color: #036b64;
    }
    .operation-type {
        font-size: 12px;
        color: #363b4d;
        line-height: 12px;
    }
    .manage-detail {
        border: none;
    }
</style>
