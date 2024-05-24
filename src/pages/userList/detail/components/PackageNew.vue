<template>
    <div class="content-desc">
        <template v-for="(card, cardIndex) in data" :key="cardIndex">
            <div class="content-card" v-show="!showMoreKey || (showMoreKey && cardIndex < 4)">
                <h4>
                    <span
                        ><i>{{ card.title }}</i></span
                    >
                    <!-- <div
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
                    </div> -->
                </h4>
                <p>
                    <span
                        >服务总次数/剩余次数：<i>{{ card['limit'] }} / 20</i></span
                    >
                </p>
                <p>
                    <span
                        >服务类型：<i>按次付费</i></span
                    >
                </p>
                <!-- <p>
                    <span
                        >订购功能：<i>{{ typeNameData[card['typeName']] }}</i></span
                    >
                </p> -->
                <p>
                    <span
                        >服务期限：<i>{{ card['rangeDate'] }}</i></span
                    >
                </p>
           
                <div class="handle-group-button">
                    <!-- <a-button v-show="card['state'] == 2" @click="$emit('cancelPackage',card)">取消服务</a-button>
                    <a-button class="submit" @click="$emit('goJumpPackage',card)">服务续约</a-button> -->
                    <span>服务详情</span>
                    <span @click="$emit('goJumpPackage',card)">服务续约</span>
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
            >收起
            <iconpark-icon :size="11" name="shuangjiantoushouqi"></iconpark-icon
        ></div>
    </template>
</template>
<script setup>
import { onMounted, reactive, ref,watch } from 'vue';
    const emit = defineEmits(['cancelPackage', 'goJumpPackage']);
    const props = defineProps({
        detailInfo: {
            type: Object,
            default: () => {},
        }
    });
    // 用户服务数据
    const data = ref([
        {
            title: '一键风电可研',
            type: 1, // 1 按年付费 2 按半年付 3 按季付费 4 按次付费 5 试用一个月
            typeName: 1,
            rangeDate: '2023-09-10~2024-09-10',
            limit: '1年',
            state: 1, // 1 已生效 2 待生效 3 已取消 4 已结束
        },
        {
            title: '风电场项目建议书',
            type: 2, // 1 按年付费 2 按半年付 3 按季付费 4 按次付费 5 试用一个月
            typeName: 2,
            rangeDate: '2023-09-10~2024-09-10',
            limit: '1年',
            state: 2, // 1 已生效 2 待生效 3 已取消 4 已结束
        },
        {
            title: '风电场资源评价',
            type: 3, // 1 按年付费 2 按半年付 3 按季付费 4 按次付费 5 试用一个月
            typeName: 3,
            rangeDate: '2023-09-10~2024-09-10',
            limit: '1年',
            state: 3, // 1 已生效 2 待生效 3 已取消 4 已结束
        }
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

    onMounted(() => {
        showMoreKey.value = data.length > 4;
    })
    watch(()=>props.detailInfo,(newVal)=>{
        // Todo 需要重置一下数据
        if(newVal){
            // data.value = newVal
            // data.value = []
        }
    },{immediate:true,deep:true})
</script>
<style scoped lang="scss">
    @import './Package.scss';
</style>
