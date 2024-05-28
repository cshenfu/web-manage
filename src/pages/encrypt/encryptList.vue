<template>
    <div class="fixed-group">
        <a-button type="primary" @click="addDevice">
            <iconpark-icon name="xinzeng"></iconpark-icon>
            添加设备
        </a-button>
    </div>
    <div class="encrypt-list-content">
        <div class="encrypt-tabs">
            <ul class="encrypt-tabs-ul">
                <li
                    class="encrypt-tabs-li"
                    @click="chooseTabs(1)"
                    :class="activeKey == 1 ? 'active' : ''"
                    >全部({{ arr.length }})</li
                >
                <li
                    class="encrypt-tabs-li"
                    @click="chooseTabs(2)"
                    :class="activeKey == 2 ? 'active' : ''"
                    >未绑定({{ arr.length }})</li
                >
                <li
                    class="encrypt-tabs-li"
                    @click="chooseTabs(3)"
                    :class="activeKey == 3 ? 'active' : ''"
                    >已绑定({{ arr.length }})</li
                >
                <li
                    class="encrypt-tabs-li"
                    @click="chooseTabs(4)"
                    :class="activeKey == 4 ? 'active' : ''"
                    >已停用({{ arr.length }})</li
                >
            </ul>
        </div>
        <div class="encrypt-content">
            <AllencryptList :activeKey="activeKey"></AllencryptList>
        </div>
        <tips-modal  :width="'490px'" :tipType="'success'" class="tip-content-modal"
            :openTipsModal.sync="openTipsOpenModal"
            @handleChangeFileModal="handleChangeOpenModal">
            <template #customTitle>添加设备</template>
            <template #contentBody>
                <p @click="checkEncry">查询</p>
            </template>
        </tips-modal>
    </div>
</template>
<script setup>
    import AllencryptList from './components/AllencryptList.vue';
    import { ref, reactive, onMounted, computed, watch, nextTick,onUnmounted } from 'vue';
    import { useRouter } from 'vue-router';
    import TipsModal from '@/components/tipsDialog/TipsModal.vue'
    import {getSerialNumber} from './deviceAuthentication'
    const activeKey = ref(1);
    const router = useRouter();
    const arr = ref([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    const chooseTabs = (index) => {
        activeKey.value = index;
    };
    const openTipsOpenModal = ref(false)
    // 添加设备
    const addDevice = () => {
        openTipsOpenModal.value = !openTipsOpenModal.value
    //   router.push({
    //     path: '/encrypt/addDevice'
    //   })
    };
    const handleChangeOpenModal= (val)=> {
        if (val) {
        } else {
            openTipsOpenModal.value = !openTipsOpenModal.value;
        }
        console.log('handleChangeOpenModal', val);
    }
    watch(() => openTipsOpenModal.value, (nl, ol) => {
        if (nl) {
            checkEncry()
        }else {
            clearInterval(timer.value)
            timer.value = null
        }
    })
    const timer = ref(null)
    const checkEncry = async()=> {
        timer.value = setInterval(async()=> {
            try {
                let res = await getSerialNumber()
                if(res.code === 0) {
                    clearInterval(timer.value)
                    timer.value = null
                    console.log(res,'查询成功',timer.value);
                }
                
            }
            catch(err){
                console.log('etrr',err)
            }
        },1000)

    }
    onUnmounted(() => {
        clearInterval(timer.value)
        timer.value = null
    })
</script>
<style scoped lang="scss">
    @import '@/assets/css/fixedGroup.scss';
    @import './encryptList.scss';
</style>
