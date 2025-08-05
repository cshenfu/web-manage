<template>
    <div class="template-set">
        <div class="template-set-left">
            <ul class="template-set-left-ul">
                <li :class="leftActive === item.value ? 'active' : ''" v-for="(item) in LEFT_MENU" :key="item.value"
                    @click="chnageMenu(item)">{{ item.label }}</li>
            </ul>
        </div>
        <div class="template-set-right">
            <a-table :dataSource="dataInfo" :columns="computedColumns" bordered size="small" :pagination="false">
                <template #headerCell="{ column }">
                    <p class="self_table_title">{{ column.title }}</p>
                </template>
                <template #bodyCell="{ column, record, index }">
                    <div class="cell-wrapper">
                        <a-input v-if="column.type === 'input'" :placeholder="column.placeholder"
                            v-model:value="record[column.dataIndex]" />
                        <span v-if="column.type === 'text'">{{ record[column.dataIndex] }}</span>
                    </div>
                </template>
            </a-table>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import {
    CONSTRUCTION_AUXILIARY_WORKS,
    EQUIPMENT_AND_INSTALLATION_WORKS,
    OTHER_EXPENSES
} from '../budget';
const route = useRoute();
const router = useRouter();

// 左侧菜单
const LEFT_MENU = [
    {
        label: '施工辅助工程',
        value: 1,
        columns: []
    },
    {
        label: '设备及安装工程',
        value: 2,
        columns: []
    },
    {
        label: '建筑工程',
        value: 3,
        columns: []
    },
    {
        label: '施工辅助工程',
        value: 4,
        columns: []
    },
]
// 左侧菜单选中
const leftActive = ref(1)
// 左侧菜单选择
const chnageMenu = (val) => {
    leftActive.value = val.value
}
// 右侧表格数据
const dataInfo = ref([])
const computedColumns = computed(() => {
    let result = LEFT_MENU.filter((m) => m.value === leftActive.value)
    return result[0].columns
})
onBeforeMount(() => {
})
onMounted(() => {
})

</script>
<style scoped lang='scss'>
.template-set {
    display: flex;

    .template-set-left {
        width: 15%;
        background-color: #fff;
        padding: 24px;
        margin-right: 20px;

        .template-set-left-ul {
            li {
                padding: 10px;
                cursor: pointer;
                margin-bottom: 10px;

                &:hover {
                    background-color: #E5F0EF;
                    color: #036b64;
                }
            }

            .active {
                background-color: #E5F0EF;
                color: #036b64;
            }
        }
    }

    .template-set-right {
        height: calc(100vh - 120px);
        flex: 1;
        background-color: #fff;
        padding: 24px;
    }
}
</style>