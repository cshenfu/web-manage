<template>
    <div class="climate-list-content">
        <div class="fixed-group">
            <a-button type="primary" ghost>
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
                <li
                    class="user-tabs-li"
                    @click="chooseTabs(2)"
                    :class="activeKey == 2 ? 'active' : ''"
                    >覆冰</li
                >
                <li
                    class="user-tabs-li"
                    @click="chooseTabs(3)"
                    :class="activeKey == 3 ? 'active' : ''"
                    >酸雨</li
                >
                <li
                    class="user-tabs-li"
                    @click="chooseTabs(4)"
                    :class="activeKey == 4 ? 'active' : ''"
                    >温度</li
                >
            </ul>
        </div>
        <div class="user-content">
            <List :activeKey="activeKey"></List>
        </div>
    </div>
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
                <iconpark-icon name="jinggao" size="18" class="success"></iconpark-icon>
                <span class="tuning-tip-title">{{ contentTip }}</span>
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
                    name="reason"
                    :rules="[
                        { required: true, message: '请输入要新增的数据类型', trigger: 'blur' },
                    ]"
                >
                    <a-radio-group v-model:value="openFormData.reason" name="radioGroup">
                        <a-radio value="1">雷暴</a-radio>
                        <a-radio value="2">覆冰</a-radio>
                        <a-radio value="3">酸雨</a-radio>
                        <a-radio value="4">温度</a-radio>
                    </a-radio-group>
                </a-form-item>
            </a-form>
        </template>
    </tips-modal>
</template>

<script setup>
    import List from './components/allList.vue';
    import { ref, reactive, onMounted, computed, watch, nextTick } from 'vue';
    import { useRouter } from 'vue-router';
    import TipsModal from '@/components/tipsDialog/TipsModal.vue';
    import { trigger } from '@vue/reactivity';
    const activeKey = ref(1);
    const arr = ref([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    const chooseTabs = (index) => {
        activeKey.value = index;
    };
    const router = useRouter();
    // 新增操作
    const openFormRef = ref(null);
    let tipTitle = ref('');
    let openTipsOpenModal = ref(false);
    let openFormData = reactive({});
    const handleChangeOpenModal = (value) => {
        if (value) {
            openFormRef.value.validateFields().then(() => {
                console.log(openFormData.reason);
                router.push({
                    path: '/climate/edit',
                    query: {
                        type: openFormData.reason
                    }
                })
            });
        } else {
            openFormRef.value.resetFields();
            openTipsOpenModal.value = false;
        }
    };
    const add = () => {
        openTipsOpenModal.value = true;
        tipTitle.value = '新增数据';
    };
</script>
<style scoped lang="scss">
    @import '@/assets/css/fixedGroup.scss';
    @import '@/assets/css/tabs.scss';
    .climate-list-content {
        padding: 24px;
        background: #ffffff;
    }
</style>
