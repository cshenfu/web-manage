<template>
    <div class="template-home-components">
        <h1>
            <iconpark-icon name="fengdian"></iconpark-icon>
            <i>风电-陆上</i>
        </h1>
        <a-row justify="space-between">
            <a-col
                @click="goJump(0, item)"
                v-for="item in fanTemplateData"
                :span="5"
                class="flex-item"
            >
                <h2>{{ item.count }}</h2>
                <h4>{{ item.title }}</h4>
                <iconpark-icon name="heiyoujiantou"></iconpark-icon>
            </a-col>
        </a-row>
        <h1>
            <iconpark-icon name="guangfu"></iconpark-icon>
            <i>光伏-陆上</i>
        </h1>
        <a-row justify="space-between">
            <a-col
                @click="goJump(1, item)"
                v-for="item in sunTemplateData"
                :span="5"
                class="flex-item"
            >
                <h2>{{ item.count }}</h2>
                <h4>{{ item.title }}</h4>
                <iconpark-icon name="heiyoujiantou"></iconpark-icon>
            </a-col>
        </a-row>
    </div>
</template>
<style scoped lang="scss">
    .template-home-components {
        padding: 24px;
        background: #ffffff;
        h1 {
            display: flex;
            align-items: center;
            font-size: 14px;
            iconpark-icon {
                margin-right: 12px;
            }
        }
        .flex-item {
            background: #f2f7f7;
            border-radius: 4px;
            height: 122px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #3d435d;
            flex-direction: column;
            margin: 16px 0;
            position: relative;
            cursor: pointer;
            transition: all linear 0.3s;
            h2 {
                font-size: 32px;
                font-weight: bold;
                margin-bottom: 10px;
            }
            > h4 {
                font-size: 12px;
            }
            iconpark-icon {
                position: absolute;
                top: 50%;
                right: 16px;
                margin-top: -4px;
                display: none;
                transition: all linear 0.3s;
            }
            &:hover {
                iconpark-icon {
                    display: block;
                }
            }
        }
    }
</style>
<script setup>
    import { reactive } from 'vue';
    import { useRouter } from 'vue-router';
    const router = useRouter();

    const fanTemplateData = reactive([
        {
            title: '已发布模板',
            count: 2,
        },
        {
            title: '通用模板库',
            count: 2,
        },
        {
            title: '运营专用',
            count: 2,
        },
        {
            title: '草稿模板',
            count: 2,
        },
    ]);
    const sunTemplateData = reactive([
        {
            title: '已发布模板',
            count: 2,
        },
        {
            title: '通用模板库',
            count: 2,
        },
        {
            title: '运营专用',
            count: 2,
        },
        {
            title: '草稿模板',
            count: 2,
        },
    ]);

    const goJump = (type, item) => {
        router.push({
            path: '/template/list',
        });
    };
</script>
