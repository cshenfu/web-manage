<template>
    <div class="content-desc">
        <template v-for="(card, cardIndex) in data" :key="cardIndex">
            <div class="content-card" v-show="!showMoreKey || (showMoreKey && cardIndex < 4)">
                <h4>
                    <span
                        >创建时间：<i>{{ card['createTime'] }}</i></span
                    >
                    <div
                        class="card-state"
                        :style="{
                            color: stateData[card['state']]['color'],
                            background: stateData[card['state']]['bg'],
                        }"
                    >
                        <iconpark-icon
                            :size="22"
                            :name="stateData[card['state']]['icon']"
                        ></iconpark-icon>
                        {{ stateData[card['state']]['text'] }}
                    </div>
                </h4>
                <p>
                    <span
                        >服务类型：<i>{{ typeData[card['type']] }}</i></span
                    >
                </p>
                <p>
                    <span
                        >订购功能：<i>{{ typeNameData[card['typeName']] }}</i></span
                    >
                </p>
                <p>
                    <span
                        >服务期限：<i>{{ card['rangeDate'] }}</i></span
                    >
                </p>
                <p>
                    <span
                        >剩余额度：<i>{{ card['limit'] }}</i></span
                    >
                </p>
                <div class="handle-group-button" v-show="card['state'] == 1 || card['state'] == 2">
                    <a-button v-show="card['state'] == 2" @click="$emit('cancelPackage', card)"
                        >取消服务</a-button
                    >
                    <a-button class="submit" @click="$emit('goJumpPackage', card)"
                        >服务续约</a-button
                    >
                </div>
            </div>
        </template>
    </div>
    <template v-if="data.length > 4">
        <div class="show-more" v-if="showMoreKey" @click="showMoreKey = false"
            >查看更多服务（{{ data.length - 4 }}）
            <iconpark-icon :size="11" name="shuangjiantouxiala"></iconpark-icon
        ></div>
        <div class="show-more" v-else @click="showMoreKey = true"
            >收起 <iconpark-icon :size="11" name="shuangjiantoushouqi"></iconpark-icon
        ></div>
    </template>
</template>
<script setup>
    import { onMounted, reactive, ref, watch } from 'vue';
    import { packageDetail } from '@/api/modules/package';
    import { useRouter, useRoute } from 'vue-router';
    const emit = defineEmits(['cancelPackage', 'goJumpPackage']);
    const route = useRoute();
    const props = defineProps({
        itemType: {
            type: Number,
            default: 1,
        },
    });
    // 用户服务数据
    const data = ref([
        {
            createTime: '2023-09-10',
            type: 1, // 1 按年付费 2 按半年付 3 按季付费 4 按次付费 5 试用一个月
            typeName: 1,
            rangeDate: '2023-09-10~2024-09-10',
            limit: '1年',
            state: 1, // 1 已生效 2 待生效 3 已取消 4 已结束
        },
        {
            createTime: '2023-09-10',
            type: 2, // 1 按年付费 2 按半年付 3 按季付费 4 按次付费 5 试用一个月
            typeName: 2,
            rangeDate: '2023-09-10~2024-09-10',
            limit: '1年',
            state: 2, // 1 已生效 2 待生效 3 已取消 4 已结束
        },
        {
            createTime: '2023-09-10',
            type: 3, // 1 按年付费 2 按半年付 3 按季付费 4 按次付费 5 试用一个月
            typeName: 3,
            rangeDate: '2023-09-10~2024-09-10',
            limit: '1年',
            state: 3, // 1 已生效 2 待生效 3 已取消 4 已结束
        },
        {
            createTime: '2023-09-10',
            type: 4, // 1 按年付费 2 按半年付 3 按季付费 4 按次付费 5 试用一个月
            typeName: 1,
            rangeDate: '2023-09-10~2024-09-10',
            limit: '1年',
            state: 4, // 1 已生效 2 待生效 3 已取消 4 已结束
        },
        {
            createTime: '2023-09-10',
            type: 4, // 1 按年付费 2 按半年付 3 按季付费 4 按次付费 5 试用一个月
            typeName: 1,
            rangeDate: '2023-09-10~2024-09-10',
            limit: '1年',
            state: 4, // 1 已生效 2 待生效 3 已取消 4 已结束
        },
    ]);
    // 控制服务是否显示更多
    let showMoreKey = ref(false);
    const typeData = reactive({
        1: '按年付费',
        2: '按半年付',
        3: '按季付费',
        4: '按次付费',
        5: '试用一个月',
    });
    const typeNameData = reactive({
        1: '风电可研-陆上',
        2: '光伏可研-陆上',
        3: '风电可研-陆上，光伏可研-陆上',
    });
    const stateData = reactive({
        1: {
            icon: 'yishengxiao',
            text: '已生效',
            color: '#50B72A',
            bg: '#E8F7E3',
        },
        2: {
            icon: 'daishengxiao',
            text: '待生效',
            color: '#FF8411',
            bg: '#FEF1DF',
        },
        3: {
            icon: 'yiquxiao',
            text: '已取消',
            color: '#363B4D',
            bg: '#EEEFF2',
        },
        4: {
            icon: 'yijieshu',
            text: '已结束',
            color: '#7C8294',
            bg: '#EEEFF2',
        },
    });
    const getUserPackage = () => {
        console.log(1111111, '------------');
        console.log(route.query.id);
        packageDetail({
            itemType: props.itemType, // 第一期只有一键风电可研
            companyId: route.query.id,
        }).then((res) => {
            console.log(res);
        });
    };

    onMounted(() => {
        showMoreKey.value = data.length > 4;
        
    });
    watch(
        () => props.itemType,
        (newVal) => {
            // Todo 需要重置一下数据
            if (newVal) {
                getUserPackage();
                // data.value = newVal
                // data.value = []
            }
        },
        { immediate: true, deep: true },
    );
</script>
<style scoped lang="scss">
    @import './Package.scss';
</style>
