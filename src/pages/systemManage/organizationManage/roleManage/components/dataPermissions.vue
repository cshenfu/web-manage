<template>
    <div class="data-permissions-template">
        <a-tree
            v-model:selectedKeys="selectedKeys"
            :tree-data="treeData"
            show-icon
            checkable
            default-expand-all
        >
            <template #switcherIcon="{ switcherCls }"
                >
                <CaretDownOutlined :class="switcherCls" />
            </template>
            <template #icon="{ key, selected, node }">
                <template v-if="key === '0-0'">
                    <img style="width: 16px;margin-top: -2px" src="../../../../../assets/img/system/tree-icon-parent.png" alt="">
                </template>
                <template v-else-if="key === '0-0-0'">
                    <smile-outlined />
                </template>
                <template v-else>
                    <iconpark-icon style="margin-top: 5px;" name="bumen" v-if="selected"></iconpark-icon>
                    <img v-else style="width: 13px;margin-top: -3px;" src="@/assets/img/system/tree-icon.png" alt="">
                    
                </template>
            </template>
        </a-tree>
    </div>
</template>
<style scoped lang="scss">
.data-permissions-template{
    :deep(.ant-tree-treenode) {
        padding: 6px 0px;
        border-radius: 4px;
        font-size: 13px;
    }
    :deep(.ant-tree-title) {
        padding-top: 4px;
    }
    :deep(.ant-tree .ant-tree-node-content-wrapper.ant-tree-node-selected) {
        background-color: #fff;
    }
    :deep(.ant-tree-node-selected) {
        background-color: #ffffff;
        color: #036b64;
    }
    :deep(.ant-tree-node-content-wrapper) {
        padding: 0px 12px 0 4px;
    }
}
</style>
<script setup>
    import { CaretDownOutlined , SmileOutlined, FrownOutlined, FrownFilled } from '@ant-design/icons-vue';
    import { ref } from 'vue';
    const treeData = [
        {
            title: '五环绿能',
            key: '0-0',
            children: [
                {
                    title: '战略方案解决部',
                    key: '0-0-0',
                    children: [
                        {
                            title: '产品研发部',
                            key: '0-0-0-1'
                        },
                        {
                            title: '技术开发部',
                            key: '0-0-0-2',
                        },
                    ],
                },
                {
                    title: '智慧能源工程设计部',
                    key: '0-0-1',
                },
            ],
        },
    ];
</script>
