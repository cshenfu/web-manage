<template>
    <div class="climate-list-content">
        <div class="fixed-group">
            <a-button type="primary" ghost @click="importFile">
                <iconpark-icon name="daoru"></iconpark-icon>
                导入数据
            </a-button>
            <a-button type="primary" style="margin-left: 16px" @click="add">
                <iconpark-icon name="xinzeng"></iconpark-icon>
                新增数据
            </a-button>
        </div>
        <div class="user-tabs">
            <ul class="user-tabs-ul">
                <li
                    class="user-tabs-li"
                    @click="chooseTabs(1)"
                    :class="activeKey == 1 ? 'active' : ''"
                    >雷暴</li
                >
                <!-- <li
                    class="user-tabs-li"
                    @click="chooseTabs(2)"
                    :class="activeKey == 2 ? 'active' : ''"
                    >覆冰</li
                > -->
                <li
                    class="user-tabs-li"
                    @click="chooseTabs(2)"
                    :class="activeKey == 2 ? 'active' : ''"
                    >酸雨</li
                >
                <li
                    class="user-tabs-li"
                    @click="chooseTabs(3)"
                    :class="activeKey == 3 ? 'active' : ''"
                    >温度</li
                >
                <li
                    class="user-tabs-li"
                    @click="chooseTabs(4)"
                    :class="activeKey == 4 ? 'active' : ''"
                    >风压</li
                >
            </ul>
        </div>
        <div class="climate-content">
            <searchBar ref="climateListRef" @getModeType="getModeType"></searchBar>
            <climateMap v-if="modeType =='a'"></climateMap>
            <List :activeKey="activeKey" v-if="modeType =='b'"></List>
        </div>
    </div>
    <!-- 导入数据 -->
    <import-climate-file v-model:importFileFlg="openAddClimateTipsModal"></import-climate-file>
    <!-- 新增 -->
    <tips-modal
        :width="'490px'"
        :tipType="'success'"
        class="tip-content-modal"
        okText="确定"
        :openTipsModal.sync="openTipsOpenModal"
        @handleChangeFileModal="handleChangeOpenModal"
    >
        <template #customTitle>{{ tipTitle }}</template>
        <template #contentBody>
            <div class="tuning-tip">
                <!-- <iconpark-icon name="jinggao" size="18" class="success"></iconpark-icon>
                <span class="tuning-tip-title">{{ contentTip }}</span> -->
            </div>
            <a-form
                :colon="false"
                class="sort-form"
                ref="openFormRef"
                :model="openFormData"
                labelAlign="left"
            >
                <a-form-item
                    label="数据类型"
                    name="type"
                    :rules="[
                        { required: true, message: '请输入要新增的数据类型', trigger: 'blur' },
                    ]"
                >
                    <a-radio-group v-model:value="openFormData.type" name="radioGroup">
                        <a-radio :value="1">雷暴</a-radio>
                        <!-- <a-radio value="2">覆冰</a-radio> -->
                        <a-radio :value="2">酸雨</a-radio>
                        <a-radio :value="3">温度</a-radio>
                        <a-radio :value="4">风压</a-radio>
                    </a-radio-group>
                </a-form-item>
            </a-form>
        </template>
    </tips-modal>
</template>

<script setup>
    import List from './components/allList.vue';
    import searchBar from './components/searchBar.vue';
    import climateMap from './climateMap.vue';
    import { ref, reactive,onBeforeMount, onMounted,onUnmounted, computed, watch, nextTick } from 'vue';
    import { useRouter } from 'vue-router';
    import TipsModal from '@/components/tipsDialog/TipsModal.vue';
    import { trigger } from '@vue/reactivity';
    import ImportClimateFile from './components/ImportClimateFile.vue';
    const activeKey = ref(1);
    const arr = ref([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    const chooseTabs = (index) => {
        activeKey.value = index;
    };
    const modeType = ref('');
    const climateListRef = ref(null)
    onMounted(()=> {
        console.log('ssssss',climateListRef.value.searchKey);
        
        modeType.value = climateListRef.value.searchKey.modeType
    })
    // 获取模式
    const getModeType=(val)=> {
        modeType.value = val;
        console.log('模式',val);
        
    }
    const router = useRouter();
    // 新增导入
    const openAddClimateTipsModal = ref(false);
    // 关闭导入数据
    const handleChangeAddClimateModal = (val) => {
        console.log('关闭新增', val);
    };
    const importFile =()=> {
        openAddClimateTipsModal.value = true;
    }
    // 新增操作
    const openFormRef = ref(null);
    let tipTitle = ref('');
    let openTipsOpenModal = ref(false);
    let openFormData = reactive({
        type: '1',
    });
    const handleChangeOpenModal = (value) => {
        if (value) {
            router.push({
                path: '/climate/edit',
                query: {
                    type: openFormData.type,
                },
            });
        } 
        openFormRef.value.resetFields();
        openTipsOpenModal.value = false;
    };
    const add = () => {
        openTipsOpenModal.value = true;
        tipTitle.value = '新增数据';
    };
    onBeforeMount(() => {
        sessionStorage.setItem('obsPath','climate/')
        console.log('beforeMount');
    });
    onUnmounted(() => {
        sessionStorage.removeItem('obsPath')
    })
</script>
<style scoped lang="scss">
    @import '@/assets/css/fixedGroup.scss';
    @import '@/assets/css/tabs.scss';
    .climate-list-content {
        padding: 24px;
        background: #ffffff;
        max-height: calc(100vh - 100px);
        overflow: auto;
    }
    .climate-content{
        padding: 24px 0;
    }
    
</style>
