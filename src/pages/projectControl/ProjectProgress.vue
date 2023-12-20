<template>
    <div class="project-progress-components">
        <div class="progress-statistics flex-horizontal">
            <span>
                <iconpark-icon name="shijian"></iconpark-icon>
                累计用时：2h20m
            </span>   
            <span>
                排队时间：20m
            </span> 
            <span>
                计算时间：2h
            </span>  
        </div>
            <ul class="flex-horizontal" v-for="item in data">
                <li class="flex-item" v-for="subItem in item" :key="subItem['title']">
                    <div :class="getClassName[subItem['state']]" v-html="subItem['title']"></div>
                    <p>
                        <span v-show="subItem['state'] == 1">用时：xxx</span>
                        <span v-show="subItem['state'] == 2">预计：xxxxxx</span>
                        <span v-show="subItem['state'] == 2">已用：xxxs</span>
                    </p>
                </li>
            </ul>
    </div>
</template>
<style scoped lang="scss">
    .project-progress-components {
        background: #ffffff;
        padding: 24px;
        .progress-statistics{
            width: 960px;
            height: 40px;
            margin: 0 auto;
            background: #E5F0EF;
            border-radius: 39px;
            line-height: 40px;
            margin-bottom: 24px;
            span{
                display: flex;
                align-items: center;
                iconpark-icon{
                    margin-right: 5px;
                }
                margin: 0 24px;
            }
        }
        .flex-horizontal {
            display: flex;
            justify-content: center;
        }
        ul {
            text-align: center;
            margin-bottom: 20px;
        }
        .flex-item {
            text-align: center;
            margin: 0 16px;
            div {
                width: 130px;
                height: 52px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 39px;
                &.finished {
                    color: #ffffff;
                    background: linear-gradient(90deg, #3fafa8 0%, #036b64 100%);
                }
                &.progress {
                    color: #fff;
                    background: linear-gradient(90deg, #ffce89 0%, #fcba5f 100%);
                }
                &.pending {
                    background: #f2f7f7;
                    color: #363b4d;
                }
                &.noallow {
                    background: #eeeff2;
                    color: #7c8294;
                }
            }
            p {
                margin-top: 4px;
                font-size: 12px;
                color: #363b4d;
                span {
                    margin: 0 4px;
                }
            }
        }
    }
</style>
<script setup>
    import { reactive } from 'vue';

    const data = reactive([
        [
            {
                title: '中尺度数据<br/>爬取',
                state: 1, // 1已完成步骤 2进行中步骤 3未开始步骤 4不执行步骤
                planTime: 150,
                currentTime: 50,
                finishTime: 3,
            },
            {
                title: '百度百科数据<br/>爬取',
                state: 2, // 1已完成步骤 2进行中步骤 3未开始步骤 4不执行步骤
                planTime: 150,
                currentTime: 50,
                finishTime: 3,
            },
            {
                title: '环评数据 解析',
                state: 3, // 1已完成步骤 2进行中步骤 3未开始步骤 4不执行步骤
                planTime: 150,
                currentTime: 50,
                finishTime: 3,
            },
            {
                title: '水保数据 解析',
                state: 4, // 1已完成步骤 2进行中步骤 3未开始步骤 4不执行步骤
                planTime: 150,
                currentTime: 50,
                finishTime: 3,
            },
            {
                title: '电网现状数据 解析',
                state: 4, // 1已完成步骤 2进行中步骤 3未开始步骤 4不执行步骤
                planTime: 150,
                currentTime: 50,
                finishTime: 3,
            },
            {
                title: '气象数据<br/>解析',
                state: 1, // 1已完成步骤 2进行中步骤 3未开始步骤 4不执行步骤
                planTime: 150,
                currentTime: 50,
                finishTime: 3,
            },
        ],
        [
            {
                title: '中尺度数据<br/>解析',
                state: 1, // 1已完成步骤 2进行中步骤 3未开始步骤 4不执行步骤
                planTime: 150,
                currentTime: 50,
                finishTime: 3,
            },
            {
                title: '测风塔数据<br/>解析',
                state: 1, // 1已完成步骤 2进行中步骤 3未开始步骤 4不执行步骤
                planTime: 150,
                currentTime: 50,
                finishTime: 3,
            },
            {
                title: '地形图数据<br/>处理',
                state: 1, // 1已完成步骤 2进行中步骤 3未开始步骤 4不执行步骤
                planTime: 150,
                currentTime: 50,
                finishTime: 3,
            },
            {
                title: '接入系统<br/>数据解析',
                state: 1, // 1已完成步骤 2进行中步骤 3未开始步骤 4不执行步骤
                planTime: 150,
                currentTime: 50,
                finishTime: 3,
            },
            {
                title: '地勘报告<br/>数据解析',
                state: 1, // 1已完成步骤 2进行中步骤 3未开始步骤 4不执行步骤
                planTime: 150,
                currentTime: 50,
                finishTime: 3,
            },
        ],
        [
            {
                title: '资源评价<br/>计算',
                state: 1, // 1已完成步骤 2进行中步骤 3未开始步骤 4不执行步骤
                planTime: 150,
                currentTime: 50,
                finishTime: 3,
            },
            {
                title: '流场计算',
                state: 1, // 1已完成步骤 2进行中步骤 3未开始步骤 4不执行步骤
                planTime: 150,
                currentTime: 50,
                finishTime: 3,
            },
            {
                title: '发电量计算',
                state: 1, // 1已完成步骤 2进行中步骤 3未开始步骤 4不执行步骤
                planTime: 150,
                currentTime: 50,
                finishTime: 3,
            },
            {
                title: '土建基础',
                state: 1, // 1已完成步骤 2进行中步骤 3未开始步骤 4不执行步骤
                planTime: 150,
                currentTime: 50,
                finishTime: 3,
            },
        ],
        [
            {
                title: '道路线路<br/>规划计算api',
                state: 1, // 1已完成步骤 2进行中步骤 3未开始步骤 4不执行步骤
                planTime: 150,
                currentTime: 50,
                finishTime: 3,
            },
            {
                title: '电气设计 计算',
                state: 1, // 1已完成步骤 2进行中步骤 3未开始步骤 4不执行步骤
                planTime: 150,
                currentTime: 50,
                finishTime: 3,
            },
            {
                title: '土建计算',
                state: 1, // 1已完成步骤 2进行中步骤 3未开始步骤 4不执行步骤
                planTime: 150,
                currentTime: 50,
                finishTime: 3,
            },
        ],
        [
            {
                title: '经济概算',
                state: 1, // 1已完成步骤 2进行中步骤 3未开始步骤 4不执行步骤
                planTime: 150,
                currentTime: 50,
                finishTime: 3,
            },
            {
                title: '财务评价',
                state: 1, // 1已完成步骤 2进行中步骤 3未开始步骤 4不执行步骤
                planTime: 150,
                currentTime: 50,
                finishTime: 3,
            },
        ],
        [
            {
                title: '文档生成',
                state: 1, // 1已完成步骤 2进行中步骤 3未开始步骤 4不执行步骤
                planTime: 150,
                currentTime: 50,
                finishTime: 3,
            },
        ],
    ]);
    const getClassName = reactive({
        1: 'finished',
        2: 'progress',
        3: 'pending',
        4: 'noallow',
    });
</script>
