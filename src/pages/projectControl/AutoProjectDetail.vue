<template>
    <div class="project-detail-component">
        <Information :dataInfo="currentProject || {}" :showMore="false"></Information>
        <div class="detail-component">
            <h4 class="content-title">
                <img src="../../assets/img/user/detail-title.png" alt="" />
                项目基本信息
            </h4>
            <div class="content-body">
                <a-row>
                    <a-col :span="8">
                        <span>项目编号</span>
                        <p>{{projectBaseInfo.projectCode || '--'}}</p>
                    </a-col>
                    <a-col :span="8">
                        <span>项目名称</span>
                        <p style="padding-right: 24px;">{{projectBaseInfo.projectName || '--'}}</p>
                    </a-col>
                    <a-col :span="8">
                        <span>状态</span>
                        <p>{{state[projectBaseInfo.projectStatus] || '--'}}</p>
                    </a-col>
                    <a-col :span="8">
                        <span>项目区域</span>
                        <p>
                            <span style="color: #363b4d;">{{projectBaseInfo.provinceName ? projectBaseInfo.provinceName : '--'}}</span>
                            <span style="color: #363b4d;" v-if="projectBaseInfo.cityName">{{'/' + projectBaseInfo.cityName}}</span>
                            <span style="color: #363b4d;" v-if="projectBaseInfo.districtName">{{'/' + projectBaseInfo.districtName}}</span>
                        </p>
                    </a-col>
                    <a-col :span="8">
                        <span>规划总容量</span>
                        <p>{{(projectBaseInfo.totalProjectCapacity || '--')}}</p>
                    </a-col>
                    <a-col :span="8">
                        <span>项目类型</span>
                        <p>{{projectBaseInfo.projectType || '--'}}</p>
                    </a-col>
                </a-row>
                <a-row>
                    <a-col :span="24">
                        <span>场区坐标</span>
                        <p v-html="formatCoordinate( projectBaseInfo.coordinate )"></p>
                    </a-col>
                    <a-col :span="24">
                        <span>倾向使用风机</span>
                        <p v-html="formatPreferDeviceCodes(projectBaseInfo.preferDeviceCodes)"></p>
                    </a-col>
                    <a-col :span="24">
                        <span>倾向轮毂高度</span>
                        <p> {{ projectBaseInfo.preferHubHeight ? projectBaseInfo.preferHubHeight :'--' }}</p>
                    </a-col>
                    <a-col :span="24">
                        <span>风机点位坐标</span>
                        <p v-html="formatCoordinate( projectBaseInfo.devicePoints )"></p>
                    </a-col>
                    <a-col :span="24">
                        <span>测风塔数据</span>
                        <div class="file-list">
                            <template v-if="projectBuildCondition.windTowerDataFiles && projectBuildCondition.windTowerDataFiles.length">
                                <div v-for="item in projectBuildCondition.windTowerDataFiles ">
                                    <h4 @click="downLoadFile(item.objectKey)">{{item.filename}}</h4>
                                </div>
                            </template>
                            <template v-else>
                                <p>未上传数据</p>
                            </template>
                        </div>
                    </a-col>
                    <a-col :span="24">
                        <span>地形图</span>
                        <template v-if="projectBuildCondition.topographicMapFile?.objectKey">
                            <p><a href="javascript:;" @click="downLoadFile(projectBuildCondition.topographicMapFile.objectKey)">{{ projectBuildCondition.topographicMapFile.filename }}</a> </p>
                        </template>
                        <template v-else>
                            <p>未上传数据</p>
                        </template>
                    </a-col>
                    <a-col :span="24">
                        <span>避让区域</span>
                        <template v-if="projectBuildCondition.avoidAreasFiles && projectBuildCondition.avoidAreasFiles.length">
                            <p>
                                <span class="area-name" v-for="item in projectBuildCondition.avoidAreasFiles" @click="downLoadFile(item.objectKey)">{{item.filename}}</span>
                            </p>
                        </template>
                        <template v-else>
                            <p>未上传数据</p>
                        </template>
                    </a-col>
                    <a-col :span="24">
                        <span>可布机区域</span>
                        <template v-if="projectBuildCondition.canDeployableAreaFiles && projectBuildCondition.canDeployableAreaFiles.length">
                            <p>
                                <span class="area-name" v-for="item in projectBuildCondition.canDeployableAreaFiles" @click="downLoadFile(item.objectKey)">{{item.filename}}</span>
                            </p>
                        </template>
                        <template v-else>
                            <p>未上传数据</p>
                        </template>
                    </a-col>
                </a-row>
            </div>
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
    import { reactive, ref, onMounted } from 'vue';
    import {useRoute} from 'vue-router';
    import Information from '../userList/detail/components/Information.vue';
    import EditTable from './components/editTable/EditTable.vue';
    import ProjectLog from './components/Log/Log.vue';
    import { getProjectDetail } from '../../api/modules/projectManage';
    import {useObsUpload} from '@/components/obsClient/obsUpload';
    import {getCertificate,getTempDownloadUrl} from '@/api/modules/public';
    const route = useRoute();
    // 项目状态常量
    const state = {
        2: '开始计算',
        3: '排队中',
        4: '计算中',
        5: '异常暂停',
        6: '计算终止',
        7: '计算完成',
    }

    // 数据源常量
    const dataSource = ref([
        {
            name: '项目资金比例',
            dataIndex: 'fundingRatio',
            unit: '%',
            default: 20,
            price: null,
            min: 20,
            max: 100,
        },
        {
            name: '风电机组5MW',
            dataIndex: 'windGroupJson',
            unit: '元/台',
            default: '--',
            price: null,
            min: 1300,
            max: 1800,
            isEdit: true,
        },
        {
            name: '塔筒387.21t',
            dataIndex: 'towerJson',
            unit: '元/台',
            default: '--',
            price: null,
            min: 9800,
            max: 10800,
            isEdit: true,
        },
        {
            name: '主变压器SZ18-100000/110',
            dataIndex: 'boosterJson',
            unit: '元/台',
            default: '--',
            price: null,
            min: 20,
            max: 100,
            isEdit: true,
        },
        // {
        //     name: '110kV GIS组合电器',
        //     dataIndex: 'fundingRatio',
        //     unit: '元/套',
        //     default: 20,
        //     price: null,
        //     min: 20,
        //     max: 100,
        //     isEdit: true,
        // },
        {
            name: `无功补偿装置SVG（±20Mvar，35kV）`,
            dataIndex: 'svgGroupJson',
            unit: '元/套',
            default: 20,
            price: null,
            min: 20,
            max: 100,
            isEdit: true,
        },
        {
            name: '定员人数',
            dataIndex: 'fixNumPerson',
            unit: '人',
            default: 10,
            price: null,
            min: 1,
            max: 100,
        },
        {
            name: '人工工资（不含福利）',
            dataIndex: 'wages',
            unit: '人/年',
            default: 80000,
            price: null,
            min: 0,
            max: 1000000,
        },
        {
            name: '长期贷款利率',
            dataIndex: 'longLoanRate',
            unit: '%',
            default: 4.25,
            price: null,
            min: 0,
            max: 20,
        },
        {
            name: '短期贷款利率',
            dataIndex: 'shortLoanRate',
            unit: '%',
            default: 3.55,
            price: null,
            min: 0,
            max: 20,
        },
        {
            name: '风机质保期',
            dataIndex: 'deviceWarranty',
            unit: '年',
            default: 5,
            price: null,
            min: 1,
            max: 50,
        },
        {
            name: '材料费（质保期内）',
            dataIndex: 'warrantyInMaterial',
            unit: '元/kM',
            default: 5,
            price: null,
            min: 0,
            max: 1000,
        },
        {
            name: '材料费（质保期外）',
            dataIndex: 'warrantyOutMaterial',
            unit: '元/kM',
            default: 11,
            price: null,
            min: 0,
            max: 1000,
        },
        {
            name: '其他费',
            dataIndex: 'otherFee',
            unit: '元/kM',
            default: 30,
            price: null,
            min: 0,
            max: 1000,
        },
        {
            name: '保险费率',
            dataIndex: 'safeRate',
            unit: '%',
            default: 0.25,
            price: null,
            min: 0,
            max: 1,
        },
        {
            name: '修理费（质保期内）',
            dataIndex: 'warrantyInFix',
            unit: '元/kM',
            default: 16,
            price: null,
            min: 0,
            max: 1000,
        },
        {
            name: '修理费（质保期外）',
            dataIndex: 'warrantyOutFix',
            unit: '元/kM',
            default: 40,
            price: null,
            min: 0,
            max: 1000,
        },
        {
            name: '折旧年限',
            dataIndex: 'depreciationPeriod',
            unit: '年',
            default: 5,
            price: null,
            min: 5,
            max: 20,
        },
        {
            name: '折旧残值',
            dataIndex: 'depreciationResidual',
            unit: '%',
            default: 5,
            price: null,
            min: 0,
            max: 5,
        },
        {
            name: '永久征地费',
            dataIndex: 'landAcquisitionFee',
            unit: '元/亩',
            default: 246790,
            price: null,
            min: 25000,
            max: 800000,
        },
        {
            name: '永久征地补偿费',
            dataIndex: 'landCompensation',
            unit: '元/亩/年',
            default: 213440,
            price: null,
            min: 2000,
            max: 250000,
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
    // 项目基本信息
    const projectBaseInfo = ref({
        projectCode: '',
        projectName: '',
        projectStatus: '',
        totalProjectCapacity: '',
        currentProjectCapacity: '',
        projectType: '',
        provinceName: '',
        cityName: '',
        districtName: '',
        terrainType: '',
        energyStorageSystem: '', // 储能系统
        coordinate: '', // 场区坐标
        preferDeviceCodes: '', // 倾向使用风机
        devicePoints: '', // 风机设备点位
        boosterStationLocations: '', // 升压站点位坐标
    })
    // 项目建设条件
    const projectBuildCondition = ref({
        windTowerDataFiles: [], // 测风塔数据
        topographicMapFile: '', // 地形图地址
        avoidAreasFiles:[], // 避让区域
        canDeployableAreaFiles: [], // 可布机区域
    })
    // 当前项目
    const currentProject = ref();
    // 操作日志数据
    const operationLogs = ref([])
    onMounted(() => {
        if (sessionStorage.getItem('currentProject')){
            currentProject.value = JSON.parse(sessionStorage.getItem('currentProject'))
        }
        if(route.query.id) {
            getDetailInfo();
        }
    })
    const getDetailInfo = () => {
        getProjectDetail(
                route.query.id
            ).then((res) => {
                console.log(res);
                if (res.code == 200) {
                    currentProject.value = res.data.companyDetailInfo;
                    projectBaseInfo.value = Object.assign(projectBaseInfo.value, res.data.projectBaseInfo, {})
                    projectBuildCondition.value = Object.assign(projectBuildCondition.value, res.data.projectBuildCondition, {})
                    operationLogs.value = res.data.operationLogs;

                }
            })
    }
    // 场区坐标、风机坐标格式转换
    const formatCoordinate = (data) => {
        if (data && JSON.parse(data).length > 0) {
            const regionCode = {};
            let str = '';
            JSON.parse(data).forEach((item) => {
                if (item.regionCode && !regionCode[item.regionCode]) {
                    regionCode[item.regionCode] = 1;
                    let lastIndex = str.lastIndexOf('、');  
                    if (lastIndex !== -1) {  
                        str = lastIndex === str.length - 1 ? str.slice(0, -1) : str;  
                    }  
                    str += '<span style="display:block;margin: 10px 0">第 '+ item.regionCode + ' 场区</span>'
                }
                str += `${item.longitude}，${item.latitude}、`
            })
            let lastIndex = str.lastIndexOf('、');  
            if (lastIndex !== -1) {  
                str = lastIndex === str.length - 1 ? str.slice(0, -1) : str;  
            }  
            return str;
        } else {
            return '暂无'
        }
    }
    // 倾向使用风机
    const formatPreferDeviceCodes = (data) => {
        let str = '';
        if (data && data.split(';').length > 0) {
            const datas = data.split(';');
            datas.forEach((item, itemIndex) => {
                str += item.split(',')[0] + ' ' + item.split(',')[1] + (itemIndex == datas.length - 1 ? '' : '、')
            })
            console.log(str);
            return str + '（手动填写）';
        } else {    
            return '暂无';
        }
    }
    // 下载文件
    const downLoadFile = async(path) => {
        let data = `objectKey=${path}`
        console.log('下载文件',data);
        try {
            let res = await getTempDownloadUrl(data)
            if(res.code ===200 && res.data) {
                window.open(res.data,'_blank')
            }
        }catch(err) {

        }
    }
</script>
