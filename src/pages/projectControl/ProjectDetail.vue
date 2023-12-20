<template>
    <div class="project-detail-component">
        <Information :showMore="false"></Information>
        <div class="detail-component">
            <h4 class="content-title">
                <img src="../../assets/img/user/detail-title.png" alt="" />
                项目基本信息
            </h4>
            <div class="content-body">
                <a-row>
                    <a-col :span="8">
                        <span>项目编号</span>
                        <p>sd23429847</p>
                    </a-col>
                    <a-col :span="8">
                        <span>项目名称</span>
                        <p>sldkjfsljf</p>
                    </a-col>
                    <a-col :span="8">
                        <span>状态</span>
                        <p>sldkjfsljf</p>
                    </a-col>
                </a-row>
                <a-row>
                    <a-col :span="8">
                        <span>项目区域</span>
                        <p>sd23429847</p>
                    </a-col>
                    <a-col :span="8">
                        <span>规划总容量/本期容量</span>
                        <p>sldkjfsljf</p>
                    </a-col>
                    <a-col :span="8">
                        <span>项目类型</span>
                        <p>sldkjfsljf</p>
                    </a-col>
                </a-row>
                <a-row>
                    <a-col :span="24">
                        <span>场区地形</span>
                        <p>山地</p>
                        <div class="file-list">
                            <span>
                                <img src="../../assets/img/login/login-logo.png" alt="" />
                            </span>
                            <span>
                                <img src="../../assets/img/login/login-logo.png" alt="" />
                            </span>
                        </div>
                    </a-col>
                </a-row>
                <a-row>
                    <a-col :span="24">
                        <span>场区坐标</span>
                        <p>2333,23,3,5,45433324,23</p>
                    </a-col>
                </a-row>
                <a-row>
                    <a-col :span="24">
                        <span>倾向使用风机</span>
                        <p>金风 JF-903294 6.25MW、明阳 7MW（手动填写）</p>
                    </a-col>
                </a-row>
                <a-row>
                    <a-col :span="24">
                        <span>风机点位坐标</span>
                        <p>
                            <a>xxxxx.xlsx</a>
                        </p>
                    </a-col>
                </a-row>
            </div>
            <h4 class="content-title">
                <img src="../../assets/img/user/detail-title.png" alt="" />
                项目建设条件
            </h4>
            <div class="content-body">
                <a-row>
                    <a-col :span="24">
                        <span>拟接入变电站额定电压</span>
                        <p>110kV</p>
                    </a-col>
                    <a-col :span="24">
                        <span>测风塔数据</span>
                        <div class="file-list">
                            <div>
                                <h4>测风塔数据.xlsx</h4>
                                <span>
                                    <img src="../../assets/img/login/login-logo.png" alt="" />
                                </span>
                            </div>
                            <div>
                                <h4>测风塔数据.xlsx</h4>
                                <span>
                                    <img src="../../assets/img/login/login-logo.png" alt="" />
                                </span>
                            </div>
                        </div>
                    </a-col>
                    <a-col :span="24">
                        <span>地质勘查报告</span>
                        <p>（本场区）<a href="javascript:;">测风塔数据.PDF</a> </p>
                    </a-col>
                    <a-col :span="24">
                        <span>地形图</span>
                        <p><a href="javascript:;">测风塔数据.PDF</a> </p>
                    </a-col>
                    <a-col :span="8">
                        <span>接入系统报告</span>
                        <p>未上传数据</p>
                    </a-col>
                    <a-col :span="8">
                        <span>拟接入变电站名称</span>
                        <p>未上传数据</p>
                    </a-col>
                    <a-col :span="8">
                        <span>拟接入变电站位置</span>
                        <p>未上传数据</p>
                    </a-col>
                    <a-col :span="24">
                        <span>气象站相关数据</span>
                        <p>未上传数据</p>
                    </a-col>
                    <a-col :span="24">
                        <span>环评报告</span>
                        <p>未上传数据</p>
                    </a-col>
                    <a-col :span="24">
                        <span>水保报告</span>
                        <p>未上传数据</p>
                    </a-col>
                </a-row>
            </div>
            <h4 class="content-title">
                <img src="../../assets/img/user/detail-title.png" alt="" />
                项目投资设置
            </h4>
            <EditTable :columns="columns" :dataSource="dataSource"></EditTable>
            <h4 class="content-title">
                <img src="../../assets/img/user/detail-title.png" alt="" />
                主要操作日志
            </h4>
            <ProjectLog></ProjectLog>
        </div>
    </div>
</template>
<style scoped lang="scss">
    @import './ProjectDetail.scss';
</style>
<script setup>
    import { reactive } from 'vue';
    import Information from '../userList/detail/components/Information.vue';
    import EditTable from './components/editTable/EditTable.vue';
    import ProjectLog from './components/Log/Log.vue';
    // 数据源常量
    const dataSource = reactive([
        {
            name: '项目资金比例',
            unit: '%',
            default: 20,
            price: 10,
            min: 0,
            max: 100,
        },
        {
            name: '定员人数',
            unit: '人',
            default: 12,
            price: null,
            min: 1,
            max: 100,
        },
        {
            name: '人工工资及福利',
            unit: '人/年',
            default: 15000,
            price: null,
            min: 0,
            max: 1000000,
        },
    ]);
    // 表头常量
    const columns = reactive([
        {
            title: '费用项',
            dataIndex: 'name',
            width: '25%',
            align: 'center',
        },
        {
            title: '单位',
            dataIndex: 'unit',
            width: '25%',
            align: 'center',
        },
        {
            title: '默认值/单价(元)',
            dataIndex: 'default',
            width: '25%',
            align: 'center',
        },
        {
            title: '调整值/单价(元)',
            dataIndex: 'price',
            width: '25%',
            align: 'center',
            type: 1,
        },
    ]);
</script>
