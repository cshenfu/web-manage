<template>
    <div class="slide-components">
        <span v-for="item in content">
            {{ item['text'] }}
        </span>
    </div>
</template>
<script setup>
import { reactive } from 'vue';

const content = reactive([{
    text: '数据长期订正'
},{
    text: '全年风速/风功率密度月变化'
}])
</script>
<style scoped lang="scss">
.slide-components{
    display: flex;
    flex-wrap: nowrap;
    >span{
        flex: none;
        margin-right: 16px;
        width: 116px;
        height: 78px;
        background: #F2F7F7;
        border-radius: 4px;
    }
}
</style>