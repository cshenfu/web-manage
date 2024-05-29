<template>
    <div class="content-desc">
        <template v-for="(card, cardIndex) in data" :key="cardIndex">
            <div class="content-card" v-show="!showMoreKey || (showMoreKey && cardIndex < 3)">
                <h4>
                    <span
                        ><i>{{ card.title }}</i></span
                    >
                </h4>
                <p>
                    <span
                        >服务总次数 / 剩余次数：<i>{{ card['totalNum'] }} / {{ card['residueNum'] }}</i></span
                    >
                </p>
                <p>
                    <span>服务类型：<i>
                        {{ card['type'] == 1 ? '试用服务' : '按次付费' }}
                    </i></span>
                </p>
                <p>
                    <span
                        >服务期限：<i>{{ card['rangeDate'] }}</i></span
                    >
                </p>

                <div class="handle-group-button">
                    <span @click="goDetail(card)">服务详情</span>
                    <span @click="$emit('goJumpPackage')">服务续约</span>
                </div>
            </div>
        </template>
    </div>
    <div class="nullPackage" v-if="!data.length">
        <img src="@/assets/img/no-result-bg.png" alt="">
        <p>暂无服务信息</p> 
    </div>
    <template v-if="data.length > 3">
        <div class="show-more" v-if="showMoreKey" @click="showMoreKey = false"
            >查看更多服务（{{ data.length - 3 }}）
            <iconpark-icon :size="11" name="shuangjiantouxiala"></iconpark-icon
        ></div>
        <div class="show-more" v-else @click="showMoreKey = true"
            >收起 <iconpark-icon :size="11" name="shuangjiantoushouqi"></iconpark-icon
        ></div>
    </template>
</template>
<script setup>
    import { onMounted, reactive, ref, watch } from 'vue';
    import { useRouter, useRoute } from 'vue-router';
    import { packageDetail } from '@/api/modules/package';
    import dayjs from 'dayjs';
    const router = useRouter();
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
        // {
        //     title: '一键风电可研',
        //     type: 1, // 1 按年付费 2 按半年付 3 按季付费 4 按次付费 5 试用一个月
        //     typeName: 1,
        //     rangeDate: '2023-09-10~2024-09-10',
        //     limit: '1年',
        //     state: 1, // 1 已生效 2 待生效 3 已取消 4 已结束
        // },
        // {
        //     title: '一键风电可研',
        //     type: 1, // 1 按年付费 2 按半年付 3 按季付费 4 按次付费 5 试用一个月
        //     typeName: 1,
        //     rangeDate: '2023-09-10~2024-09-10',
        //     limit: '1年',
        //     state: 1, // 1 已生效 2 待生效 3 已取消 4 已结束
        // },
        // {
        //     title: '风电场项目建议书',
        //     type: 2, // 1 按年付费 2 按半年付 3 按季付费 4 按次付费 5 试用一个月
        //     typeName: 2,
        //     rangeDate: '2023-09-10~2024-09-10',
        //     limit: '1年',
        //     state: 2, // 1 已生效 2 待生效 3 已取消 4 已结束
        // },
        // {
        //     title: '风电场资源评价',
        //     type: 3, // 1 按年付费 2 按半年付 3 按季付费 4 按次付费 5 试用一个月
        //     typeName: 3,
        //     rangeDate: '2023-09-10~2024-09-10',
        //     limit: '1年',
        //     state: 3, // 1 已生效 2 待生效 3 已取消 4 已结束
        // },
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
    const goDetail = (card) => {
        router.push({
            path: '/user/packageDetail',
            query: {
                companyId: route.query.id
            }
        });
    };
    const getUserPackage = () => {
        console.log(1111111, '------------');
        console.log(route.query.id);
        packageDetail({
            itemType: props.itemType, // 第一期只有一键风电可研
            companyId: route.query.id,
        }).then((res) => {
            console.log(res);
            if (res['code'] == 200) {
                data.value = [{
                    id: res.data.id,
                    title: res.data.itemName,
                    type: res.data.payWay || 1, // 1 按年付费 2 按半年付 3 按季付费 4 按次付费 5 试用一个月
                    rangeDate: `${dayjs(res.data.startTime).format('YYYY-MM-DD')}~${dayjs(res.data.endTime).format('YYYY-MM-DD')}`,
                    state: 1, // 1 已生效 2 待生效 3 已取消 4 已结束
                    residueNum: res.data.residueNum, // 剩余次数
                    totalNum: res.data.totalNum, // 套餐总次数
                }]
            }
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
                // data.value = newVal
                // data.value = []
                getUserPackage()
            }
        },
        { immediate: true, deep: true },
    );
</script>
<style scoped lang="scss">
    @import './PackageNew.scss';
</style>
