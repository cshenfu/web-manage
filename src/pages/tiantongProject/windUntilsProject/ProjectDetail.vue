<template>
    <div class="project-detail-component">
        <Information :dataInfo="currentProject || {}" :showMore="false"></Information>

        <div class="detail-component">
            <a-tabs v-model:activeKey="activeKey">
                <a-tab-pane key="1" tab="项目基本信息">
                    <div class="content-body">
                        <a-row>
                            <a-col :span="8">
                                <span>项目编号</span>
                                <p>{{ projectBaseInfo.projectCode || '--' }}</p>
                            </a-col>
                            <a-col :span="8">
                                <span>项目名称</span>
                                <p style="padding-right: 24px">{{
                                    projectBaseInfo.projectName || '--'
                                }}</p>
                            </a-col>
                            <a-col :span="8">
                                <span>状态</span>
                                <!-- Todo -->
                                <p>{{ projectBaseInfo.projectStatusStr || '--' }}</p>
                            </a-col>
                            <a-col :span="8">
                                <span>项目区域</span>
                                <p>
                                    <span style="color: #363b4d">{{
                                        projectBaseInfo.provinceName
                                            ? projectBaseInfo.provinceName
                                            : '--'
                                    }}</span>
                                    <span style="color: #363b4d" v-if="projectBaseInfo.cityName">{{
                                        '/' + projectBaseInfo.cityName
                                    }}</span>
                                    <span
                                        style="color: #363b4d"
                                        v-if="projectBaseInfo.districtName"
                                        >{{ '/' + projectBaseInfo.districtName }}</span
                                    >
                                </p>
                            </a-col>
                            <a-col :span="8">
                                <span>项目类型</span>
                                <p>{{ projectBaseInfo.itemTypeStr || '--' }}</p>
                            </a-col>
                        </a-row>
                        <a-row>
                            <a-col :span="24">
                                <span>测风塔数据</span>
                                <div class="file-list">
                                    <template
                                        v-if="
                                            projectBuildCondition.windTowerDataFiles &&
                                            projectBuildCondition.windTowerDataFiles.length
                                        "
                                    >
                                        <div
                                            v-for="item in projectBuildCondition.windTowerDataFiles"
                                        >
                                            <h4 @click="downLoadFile(item.filePath)">{{
                                                item.fileName
                                            }}</h4>
                                            <div class="file-list-imgs">
                                                <a-image
                                                    style="
                                                        width: 50px;
                                                        height: 50px;
                                                        font-size: 12px;
                                                    "
                                                    v-for="(m, childIndex) in item.children"
                                                    :src="m"
                                                    :key="childIndex"
                                                ></a-image>
                                            </div>
                                        </div>
                                    </template>
                                    <template v-else>
                                        <p>未上传数据</p>
                                    </template>
                                </div>
                            </a-col>
                            <a-col :span="8">
                                <span>选定轮毂高度</span>
                                <p>
                                    {{
                                        projectBuildCondition.preferHubHeight
                                            ? projectBuildCondition.preferHubHeight
                                            : '--'
                                    }}</p
                                >
                            </a-col>
                            <a-col :span="8">
                                <span>推算轮毂高度</span>
                                <p>
                                    {{
                                        projectBuildCondition.calculatePreferHubHeight
                                            ? projectBuildCondition.calculatePreferHubHeight
                                            : '--'
                                    }}</p
                                >
                            </a-col>
                            <a-col :span="24">
                                <span>气象数据</span>
                                <div class="file-list">
                                    <template
                                        v-if="
                                            projectBuildCondition.weatherStationDataFile &&
                                            projectBuildCondition.weatherStationDataFile.length
                                        "
                                    >
                                        <div
                                            v-for="item in projectBuildCondition.weatherStationDataFile"
                                        >
                                            <h4 @click="downLoadFile(item.filePath)">{{
                                                item.fileName
                                            }}</h4>
                                            <div class="file-list-imgs">
                                                <a-image
                                                    style="
                                                        width: 50px;
                                                        height: 50px;
                                                        font-size: 12px;
                                                    "
                                                    v-for="(m, childIndex) in item.children"
                                                    :src="m"
                                                    :key="childIndex"
                                                ></a-image>
                                            </div>
                                        </div>
                                    </template>
                                    <template v-else>
                                        <p>未上传数据</p>
                                    </template>
                                </div>
                            </a-col>
                            <a-col :span="24">
                            <span>中尺度</span>
                            <template v-if="projectBuildCondition.mesoscaleFileList?.length">
                                <p
                                    ><a
                                        href="javascript:;"
                                        @click="
                                            downLoadFile(
                                                JSON.parse(projectBuildCondition.mesoscaleFileList[0].filePath)['filePath'],
                                            )
                                        "
                                        >{{ JSON.parse(projectBuildCondition.mesoscaleFileList[0].filePath)['fileName'] }}</a
                                    >
                                </p>
                                <p>点位坐标：{{ projectBuildCondition.mesoscalePoint }}</p>
                            </template>
                            <template v-else>
                                <p>未上传数据</p>
                            </template>
                        </a-col>
                        </a-row>
                    </div>
                </a-tab-pane>
            </a-tabs>
        </div>
    </div>
</template>
<style scoped lang="scss">
    @import './ProjectDetail.scss';
</style>
<script setup>
    import { reactive, ref, onMounted, nextTick } from 'vue';
    import { useRoute } from 'vue-router';
    import Information from '../../userList/detail/components/Information.vue';
    import { getWindToolsDetail } from '@/api/modules/tiantong/windUntilsProject';
    import { getTempDownloadUrl } from '@/api/modules/public';
    import { getCompanyDetail } from '@/api/modules/user';
    import { getTowerImg } from './projectList';
    const route = useRoute();
    const activeKey = ref('1');

    // 项目基本信息
    const projectBaseInfo = ref({
        projectCode: '',
        projectName: '',
        projectStatus: '',
        projectStatusStr: '',
        projectType: '',
        provinceName: '',
        cityName: '',
        districtName: '',
        terrainType: '',
        itemTypeStr: '', //项目类型,
        hubTypeStr: '',
        hubType: '',
    });
    const projectBuildCondition = ref({
        windTowerDataFiles: [], // 测风塔数据
        weatherStationDataFile: [], // 气象站相关数据
        preferHubHeight: '',
    });
    // 当前项目
    const currentProject = ref();
    onMounted(async () => {
        if (route.query.id) {
            await getCompanyDetailData();
            getDetailInfo();
        }
    });
    // 获取用户信息
    const getCompanyDetailData = async () => {
        await getCompanyDetail(route.query.userId)
            .then(async (res) => {
                if (res.code === 200) {
                    currentProject.value = res.data;
                }
            })
            .catch((err) => {});
    };
    // 项目进本信息
    const getDetailInfo = () => {
        let data = {
            itemType: route.query.itemType,
            projectId: route.query.id,
        };
        getWindToolsDetail(data).then((res) => {
            if (res.code == 200 && res.data) {
                projectBaseInfo.value = Object.assign(
                    projectBaseInfo.value,
                    res.data.ttProjectVO,
                    {},
                );
                projectBuildCondition.value = Object.assign(
                    projectBuildCondition.value,
                    res.data.windProjectVO,
                    {},
                );
                // 测风塔数据
                let towerFile = res.data.windProjectVO.cftFileList.filter((m) => m.fileType === 3);
                let towerFileImg = JSON.parse(towerFile && towerFile[0]['filePath']);
                updateFilePaths(towerFileImg).then((updatedData) => {
                    projectBuildCondition.value.windTowerDataFiles = updatedData;
                });
                // 气象数据
                let temp = res.data.windProjectVO.cftFileList.filter((m) => m.fileType === 7);
                let weatherTemFileImg =
                    temp && temp.length > 0 ? JSON.parse(temp && temp[0]['filePath']) : [];
                updateFilePaths(weatherTemFileImg).then((updatedData) => {
                    projectBuildCondition.value.weatherStationDataFile = updatedData;
                });
                console.log('数据呢', projectBuildCondition.value);
            }
        });
    };
    // 处理短路径图片
    const updateFilePaths = async (data) => {
        for (let item of data) {
            if (item.children && item.children.length > 0) {
                for (let i = 0; i < item.children.length; i++) {
                    const newPath = await getTowerImg(item.children[i]);
                    item.children[i] = newPath;
                }
            }
        }
        return data;
    };
    // 下载文件
    const downLoadFile = async (path) => {
        let data = `objectKey=${path}`;
        try {
            let res = await getTempDownloadUrl(data);
            if (res.code === 200 && res.data) {
                window.open(res.data, '_blank');
            }
        } catch (err) {}
    };
</script>
