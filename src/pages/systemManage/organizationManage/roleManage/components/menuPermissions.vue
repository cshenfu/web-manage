<template>
    <div class="menu-permissions-template">
        <template v-for="(item, itemIndex) in allMenu">
            <div class="menu-permissions-item">
                <p>
                    <a-checkbox
                        v-model:checked="item['allChecked']"
                        :indeterminate="item['checkedList']"
                        @change="onCheckAllChange(item)"
                    >
                        功能模块
                    </a-checkbox>
                </p>
                <a-checkbox-group
                    @change="onCheckItemChange(item, itemIndex)"
                    v-model:value="item['checkedList']"
                    :options="item['list']"
                />
            </div>
        </template>
    </div>
</template>
<script setup>
    import { ref, watch, toRefs, reactive } from 'vue';
    const allMenu = ref([
        {
            title: '模块一',
            allChecked: false,
            checkedList: [],
            list: [
                {
                    label: '功能1',
                    value: 1,
                },
                {
                    label: '功能2',
                    value: 2,
                },
                {
                    label: '功能3',
                    value: 3,
                },
            ],
        },
    ]);
    // 控制全选、取消全选
    const onCheckAllChange = (item) => {
        if (item['allChecked']) {
            item['checkedList'] = item['list'].map((item) => item.value);
        } else {
            item['checkedList'] = [];
        }
    };
    // 单个radioGroup选择事件
    const onCheckItemChange = (item) => {
        item['allChecked'] = item['checkedList'].length == item['list'].length;
    };
</script>
<style scoped lang="scss">
    .menu-permissions-template {
        .menu-permissions-item {
            background: #f2f7f7;
        }
    }
</style>
