<template>
    <div class="menu-permissions-template">
        <template v-for="(item, itemIndex) in allMenu">
            <div class="menu-permissions-item">
                <p>
                    <a-checkbox
                        v-model:checked="item['allChecked']"
                        @change="onCheckAllChange(item)"
                    >
                        {{ item['title'] }}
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
        {
            title: '模块二',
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
            padding: 16px;
            background: #f2f7f7;
            margin-bottom: 20px;
            p{
                border-bottom: 1px solid #e8ebf6;
                padding-bottom: 16px;
                margin-bottom: 16px;
            }
            .ant-checkbox-group{
                margin-left: 24px;
            }
        }
    }
</style>
