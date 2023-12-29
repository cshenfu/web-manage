<template>
    <div class="climate-detail-components">
        <h4 class="content-title">
            <img src="../../../assets/img/user/detail-title.png" alt="" />
            基本信息
        </h4>
        <div class="content-body">
            <a-row>
                <a-col :span="8" v-for="item in detailInfo['infoList']">
                    <span>{{ item['title'] }}</span>
                    <p>{{ item['data'] }}</p>
                </a-col>
            </a-row>
            <a-row v-for="item in detailInfo['fileList']">
                <a-col>
                    <span>{{ item['title'] }}</span>
                    <template v-if="item['type'] == 'file'">
                        <p v-for="fileItem in item['data']">
                            {{ fileItem['name'] }}
                            <a style="margin-left: 12px;" href="">{{ fileItem['url'] }}<iconpark-icon name="fujian"></iconpark-icon>附件下载</a>
                        </p>
                    </template>
                    <template v-else>
                        <p>
                            <img style="margin-right: 12px;" :src="fileItem['url']" v-for="fileItem in item['data']" />
                        </p>
                    </template>
                </a-col>
            </a-row>
        </div>
        <h4 class="content-title">
            <img src="../../../assets/img/user/detail-title.png" alt="" />
            主要日志
        </h4>
        <!-- <logEle></logEle> -->
    </div>
</template>
<style scoped lang="scss">
    @import '../../../assets/css/detail.scss';
    .climate-detail-components {
        padding: 24px;
        background: #ffffff;
    }
</style>
<script setup>
    import { reactive ,watch,ref} from 'vue';
    import logEle from './components/Log/Log.vue';
    import { useRoute } from 'vue-router';
    const route = useRoute()
    const type = ref(route.query.type)
    
    watch(()=>route.path,(newVal)=>{
        type.value = route.query.type
    },{deep:true,immediate:true})
    const detailInfo = reactive({
        infoList: [
            {
                title: '数据编号',
                data: 'WHHFHDJJF',
                fields: 'value1'
            },
            {
                title: '所属区域',
                data: 'WHHFHDJJF',
                fields: 'value2'
            },
            {
                title: '数据类型',
                data: 'WHHFHDJJF',
                fields: 'value3'
            },
            {
                title: '样本数',
                data: 'WHHFHDJJF',
                fields: 'value4'
            },
            {
                title: 'pH<5.6样本数',
                data: 'WHHFHDJJF',
                fields: 'value5'
            },
            {
                title: '降雨pH均值',
                data: 'WHHFHDJJF',
                fields: 'value6'
            },
            {
                title: '省数据',
                data: 'WHHFHDJJF',
                fields: 'value7'
            },
            {
                title: '市总量/覆盖量/覆盖率',
                data: 'WHHFHDJJF',
                fields: 'value8'
            },
            {
                title: '区总量/覆盖量/覆盖率',
                data: 'WHHFHDJJF',
                fields: 'value9'
            },
        ],
        fileList: [
            {
                title: '数据来源',
                type: 'file',
                fields: 'value10',
                data: [
                    {
                        name: '《基于信息扩散论的贵州》',
                        url: 'xxxx',
                    },
                    {
                        name: '《基于信息扩散论的贵州酸雨分析》',
                        url: 'xxxx',
                    },
                ],
            },
            {
                title: '酸雨分布图',
                type: 'img',
                fields: 'value11',
                data: [
                    {
                        name: 'xxxxx.jpg',
                        url: 'xxxx',
                    },{
                        name: 'yyyyxx.jpg',
                        url: 'xxxx',
                    },
                ],
            },
        ],
    });
</script>
