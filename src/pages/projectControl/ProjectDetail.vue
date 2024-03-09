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
                                <a-image src="../../assets/img/login/login-logo.png" alt="" />
                            </span>
                            <span>
                                <a-image src="../../assets/img/login/login-logo.png" alt="" />
                            </span>
                        </div>
                    </a-col>
                    <a-col :span="24">
                        <span>储能系统</span>
                        <p>租借（配置容量占本期比例：占10%，2小时储电，租借单价：20万元MWH/年）</p>
                    </a-col>
                    <a-col :span="24">
                        <span>场区坐标</span>
                        <p>123,23.1232、103,5、124,23</p>
                    </a-col>
                    <a-col :span="24">
                        <span>倾向使用风机</span>
                        <p>金风 JF-903294 6.25MW、明阳 7MW（手动填写）</p>
                    </a-col>
                    <a-col :span="24">
                        <span>风机点位坐标</span>
                        <p>
                            <a>xxxxx.xlsx</a>
                        </p>
                    </a-col>
                    <a-col :span="24">
                        <span>升压站坐标</span>
                        <p>
                            暂无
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
                                    <a-image src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png" alt="" />
                                </span>
                            </div>
                            <div>
                                <h4>测风塔数据.xlsx</h4>
                                <span>
                                    <a-image
    src="../../assets/img/login/login-logo.png"
    fallback="data:image/png;base64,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"
  />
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
