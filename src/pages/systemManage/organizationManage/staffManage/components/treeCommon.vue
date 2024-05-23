<template>
    <div class="tree-common-template">
        <a-tree
            v-model:selectedKeys="selectedKeys"
            :tree-data="treeData"
            show-icon
            default-expand-all
        >
            <template #switcherIcon="{ switcherCls }"
                >
                <CaretDownOutlined :class="switcherCls" />
            </template>
            <template #icon="{ key, selected, node }">
                <template v-if="key === '0-0'">
                    <iconpark-icon name="touxiang"></iconpark-icon>
                </template>
                <template v-else-if="key === '0-0-0'">
                    <smile-outlined />
                </template>
                <template v-else>
                    <frown-filled v-if="selected" />
                    <frown-outlined v-else />
                </template>
                
            </template>
            {{ node }}
        </a-tree>
    </div>
</template>
<style scoped lang="scss">
.tree-common-template{
    :deep(.ant-tree-treenode) {
        padding: 4px 0px;
        border-radius: 4px;
        font-size: 12px;
    }
    :deep(.ant-tree-treenode-selected) {
        // background-color: #E5F0EF;
    }
    :deep(.ant-tree-node-selected) {
        background-color: #E5F0EF;
        color: #036b64;
    }
    :deep(.ant-tree-node-content-wrapper) {
        padding: 0px 12px 0 4px;
    }
}
</style>
<script setup>
    import { CaretDownOutlined , SmileOutlined, FrownOutlined, FrownFilled } from '@ant-design/icons-vue';
    import { defineComponent, ref } from 'vue';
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
                            key: '0-0-0-1',
                            children: [
                                {
                                    title: '产品',
                                    key: '0-0-0-0-1',
                                },
                            ],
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
