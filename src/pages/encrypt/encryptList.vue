<template>
    <div class="fixed-group">
        <a-button type="primary" @click="addDevice">
            <iconpark-icon name="xinzeng"></iconpark-icon>
            添加设备
        </a-button>
        <a-button @click="delCustom">删除自定义key</a-button>
    </div>
    <div class="encrypt-list-content">
        <div class="encrypt-tabs">
            <ul class="encrypt-tabs-ul">
                <li
                    class="encrypt-tabs-li"
                    @click="chooseTabs(1)"
                    :class="activeKey == 1 ? 'active' : ''"
                    >全部</li
                >
                <li
                    class="encrypt-tabs-li"
                    @click="chooseTabs(2)"
                    :class="activeKey == 2 ? 'active' : ''"
                    >未绑定</li
                >
                <li
                    class="encrypt-tabs-li"
                    @click="chooseTabs(3)"
                    :class="activeKey == 3 ? 'active' : ''"
                    >已绑定</li
                >
                <li
                    class="encrypt-tabs-li"
                    @click="chooseTabs(4)"
                    :class="activeKey == 4 ? 'active' : ''"
                    >已停用</li
                >
            </ul>
        </div>
        <div class="encrypt-content">
            <AllencryptList ref="allEncryptListRef" :activeKey="activeKey"></AllencryptList>
        </div>
        <tips-modal
            :width="'490px'"
            :tipType="'success'"
            class="tip-content-modal"
            :openTipsModal.sync="openTipsOpenModal"
            @handleChangeFileModal="handleChangeOpenModal"
        >
            <template #customTitle>添加设备</template>
            <template #contentBody>
                <div class="add-content">
                    <p class="empty-title">{{ addObjData.title }}</p>
                    <img
                        :src="addComputedImg"
                        alt=""
                        :class="addEncryptStatus == 1 ? 'empty-img' : ''"
                    />
                    <p class="empty-title">{{ addObjData.memo }}</p>
                </div>
            </template>
            <template #footerSlot>
                <div class="footer-content" v-if="addEncryptStatus == 3 || addEncryptStatus == 4">
                    <div
                        class="footer-btn-ok footer-btn-success"
                        @click="(addEncryptStatus = 1), checkEncry()"
                        >{{addEncryptStatus == 3 ? '再添加一个' : '请重新添加一个'}}</div
                    >
                </div>
            </template>
        </tips-modal>
    </div>
</template>
<script setup>
    import AllencryptList from './components/AllencryptList.vue';
    import { ref, reactive, onMounted, computed, watch, nextTick, onUnmounted } from 'vue';
    import { useRouter } from 'vue-router';
    import TipsModal from '@/components/tipsDialog/TipsModal.vue';
    import {
        getSerialNumber,
        getECCSignData,
        getWriteKeyValue,
        setWriteKeyValue,
        delWriteKeyValue,
        getECCPublicKey
    } from './deviceAuthentication';
    import { message } from 'ant-design-vue';
    import { addBindDevice } from '@/api/modules/user';
    import {strAndNumRandom} from '@/utils/random';
    const allEncryptListRef = ref(null);
    const activeKey = ref(1);
    const router = useRouter();
    const emits = defineEmits(['regetListData']);
    const arr = ref([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    const chooseTabs = (index) => {
        activeKey.value = index;
    };
    const openTipsOpenModal = ref(false);

    const handleChangeOpenModal = (val) => {
        if (val) {
        } else {
            openTipsOpenModal.value = !openTipsOpenModal.value;
        }
        console.log('handleChangeOpenModal', val);
    };
    // 读取到的设备序列号
    const encryKey = ref('');
    const timer = ref(null);
    const addEncryptStatus = ref(1);
    // 添加设备
    const addDevice = () => {
        addEncryptStatus.value = 1;
        openTipsOpenModal.value = !openTipsOpenModal.value;
        //   router.push({
        //     path: '/encrypt/addDevice'
        //   })
    };
    const addObjData = ref({
        title: '请插入USBKey',
        memo: '插入USBKey后，系统会自动识别添加',
        img: '1.png',
    });
    const addComputedImg = computed(() => {
        return new URL(`../../assets/img/user/${addObjData.value.img}`, import.meta.url).href;
    });
    const checkEncry = async () => {
        let countNum = 0;
        timer.value = setInterval(async () => {
            try {
                countNum++;
                let res = await getSerialNumber();
                if (res.code === 9002) {
                    // encryKey.value = res.data.result
                    if (countNum > 10) {
                        clearInterval(timer.value);
                        timer.value = null;
                    }
                    // handleCheckEncry()
                    console.log(res, '查询成功', timer.value);
                } else if (res.code == 0) {
                    clearInterval(timer.value);
                    timer.value = null;
                    // let req = await getECCSignData({
                    //     pbData: res.data.result,
                    // });
                    let req = await getECCPublicKey();
                    // debugger;
                    console.log(req);
                    if (req.status == 200 && req.data.code == 0) {
                        getWriteKeyValue({
                            Key: 'onlyId',
                        }).then((rew) => {
                            console.log(rew);
                            if (rew.status == 200 && rew.data.code == 0) {
                                // 代表已经存在自定义字段
                                addEncryptStatus.value = 4;
                                encryKey.value = rew.data.data.Value;
                            } else if (rew.status == 200 && rew.data.code == 9040) {
                                // 代表自定义字段不存在是新设备
                                const onlyId = `${new Date().getTime()}` + strAndNumRandom();
                                setWriteKeyValue({
                                    Key: 'onlyId',
                                    Value: onlyId,
                                }).then((rek) => {
                                    console.log(rek);
                                    if (rek.status == 200 && rek.data.code == 0) {
                                        handleCheckEncry({
                                            ukeyId: res.data.result,
                                            pubKey: req.data.data.ECCPublicKey,
                                            onlyId: onlyId,
                                        });
                                    }
                                });
                            }
                        });
                    }
                }
            } catch (err) {
                console.log('etrr', err);
            }
        }, 1000);
    };
    // 删除自定义字段
    const delCustom = () => {
        delWriteKeyValue({
            Key: 'onlyId',
        }).then((res) => {
            if (res.status == 200 && res.data.code == 0) {
                console.log('删除成功');
            }
        });
    };
    // 校验设备序列号
    const handleCheckEncry = (data) => {
        const { ukeyId, pubKey, onlyId } = data;
        console.log(ukeyId, pubKey, onlyId);
        addEncryptStatus.value = 2;
        console.log('需要调后台接口校验设备序列号');
        encryKey.value = onlyId;
        // debugger
        try {
            addBindDevice({
                ukeyId: onlyId,
                pubKey: pubKey,
            }).then((res) => {
                console.log(res);
                if (res.code == 200) {
                    addEncryptStatus.value = 3;
                    allEncryptListRef.value.getDeviceListData();
                } else {
                    addEncryptStatus.value = 4;
                }
            });
        } catch (error) {
            addEncryptStatus.value = 4;
        }

        // try {
        //     // 成功之后需要
        //     setTimeout(()=> {
        //         addEncryptStatus.value = 3
        //         console.log('校验成功',encryKey.value);
        //         // checkEncry()
        //     },5000)

        //     // 失败之后
        //     // addEncryptStatus.value = 4
        // }catch(err) {
        //     console.log('err',err)
        // }
    };
    // 更改弹窗里面的字段内容
    const changeAddEncryModal = () => {
        switch (addEncryptStatus.value) {
            case 1:
                addObjData.value = {
                    title: '请插入USBKey',
                    memo: '插入USBKey后，系统会自动识别添加',
                    img: '1.png',
                };
                break;
            case 2:
                addObjData.value = {
                    title: '系统校验中…',
                    memo: '',
                    img: '2.png',
                };
                break;
            case 3:
                addObjData.value = {
                    title: '添加成功！',
                    memo: '设备序列号：' + encryKey.value,
                    img: '3.png',
                };
                break;
            case 4:
                addObjData.value = {
                    title: '该设备已存在库中！',
                    memo: '设备序列号：' + encryKey.value,
                    img: '4.png',
                };
                break;
            default:
                break;
        }
    };
    onUnmounted(() => {
        clearInterval(timer.value);
        timer.value = null;
    });
    watch(
        () => openTipsOpenModal.value,
        (nl, ol) => {
            console.log(nl, '弹窗');
            if (nl) {
                checkEncry();
            } else {
                clearInterval(timer.value);
                timer.value = null;
            }
        },
    );
    watch(
        () => addEncryptStatus.value,
        (nl, ol) => {
            console.log(nl, '状态');
            if (nl) {
                changeAddEncryModal();
            }
        },
    );
</script>
<style scoped lang="scss">
    @import '@/assets/css/fixedGroup.scss';
    @import './encryptList.scss';
    .add-content {
        margin-top: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        .empty-title {
            font-size: 14px;
            color: #363b4d;
            line-height: 26px;
        }
        img {
            width: 87px;
            height: 48px;
            margin: 24px 0;
        }
        .empty-img {
            width: 136px;
            height: 48px;
        }
    }
    .footer-content {
        display: flex;
        justify-content: flex-end;
        line-height: 32px;
        font-size: 14px;
        text-align: center;
        .footer-btn-ok {
            // width: 108px;
            padding: 0 10px;
            height: 32px;
            border-radius: 4px;
            font-size: 14px;
            line-height: 32px;
            margin-left: 16px;
            cursor: pointer;
            // margin: 0 auto;
        }
        .footer-btn-success {
            background: #036b64;
            color: #fff;
        }
    }
</style>
