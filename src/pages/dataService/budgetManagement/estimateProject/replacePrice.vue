<template>
    <div class="replace-price-flex">
        <ul class="replace-price-list">
            <li @click="changeMenu(item, itemIndex)" v-for="(item, itemIndex) in replacePriceList" :class="itemIndex == activeIndex ? 'active' : ''">
                {{ item.label }}
            </li>
        </ul>
        <div>
            <a-table
                :rowKey="'id'"
                :customRow="customRow"
                :scroll="{ y: 550 }"
                :row-selection="{
                    selectedRowKeys: replacePriceList[activeIndex]['selectedRowKeys'],
                    type: 'radio',
                    onSelect: onSelectChange,
                }"
                :pagination="false"
                :columns="QUOTA_DETAIL_CLOUMN"
                :data-source="replacePriceList[activeIndex]['data']"
            >
            <template #bodyCell="{ column, text, record }">
                <template v-if="column.dataIndex === 'quotaCode'">
                    <div style="padding: 8px 0;">{{ record[column.dataIndex] }}</div>
                </template>
            </template>
            </a-table>
        </div>
    </div>
</template>
<style scoped lang="scss">
.replace-price-flex {
    margin: 16px 0;
    display: flex;
    .replace-price-list {
        flex: none;
        width: 160px;
        padding: 12px 16px;
        background: #f2f7f7;
        margin-right: 24px;
        li {
            margin-bottom: 16px;
            cursor: pointer;
            &.active {
                color: #036b64;
                font-weight: 500;
            }
        }
    }
    >div {
        flex: 1;
    }
    :deep(.ant-table-wrapper .ant-table-tbody >tr.ant-table-row-selected >td) {
        background: #e5f0ef;
        color: #036b64;
        font-weight: 500;
    }
}
</style>
<script setup>
    import { ref } from 'vue';
    const activeIndex = ref(0);
    const customRow = (record) => {
        return {
            onClick: () => {
                onSelectChange(record)
            },
        };
    };
    const changeMenu = (item, index) => {
        activeIndex.value = index;
    };
    const QUOTA_DETAIL_CLOUMN = [
        {
            title: '编号',
            dataIndex: 'quotaCode',
            width: 80,
        },
        {
            title: '名称',
            dataIndex: 'quotaName',
            width: 120,
        },
        {
            title: '型号',
            dataIndex: 'model',
            width: 120,
        },
        {
            title: '计量单位',
            dataIndex: 'unit',
            width: 120,
        },
    ];
    // 选中数据ID集合
    const replacePriceList = ref([
        {
            id: 1,
            label: '选择混凝土',
            data: [{
                id: 1,
                quotaCode: 'xs1241',
                quotaName: '细砂',
                model: '1.5-2.0',
                unit: 'm³',
            }, {
                id: 2,
                quotaCode: 'xs1242',
                quotaName: '细砂',
                model: '1.5-2.0',
                unit: 'm³',
            }, {
                id: 3,
                quotaCode: 'xs1243',
                quotaName: '细砂',
                model: '1.5-2.0',
                unit: 'm³',
            }],
            selectedRowKeys: [],
            selectedRowData: [],
        },
        {
            id: 2,
            label: '选择水泥砂浆',
            data: [],
            selectedRowKeys: [],
            selectedRowData: [],
        },
    ]);
    const onSelectChange = (record) => {
        console.log(record);
        replacePriceList.value[activeIndex.value]['selectedRowKeys'] = [record.id];
        replacePriceList.value[activeIndex.value]['selectedRowData'] = [record];
    };
</script>
