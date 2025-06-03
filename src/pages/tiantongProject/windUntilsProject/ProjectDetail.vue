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
                                            <h4 @click="downLoadFile(item.objectKey)">{{
                                                item.filename
                                            }}</h4>
                                            <div class="file-list-imgs">
                                                <a-image
                                                    style="
                                                        width: 50px;
                                                        height: 50px;
                                                        font-size: 12px;
                                                    "
                                                    v-for="(m, childIndex) in item.attachments"
                                                    :src="m.obsPath"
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
                                <span>推算轮毂高度</span>
                                <p>
                                    {{
                                        projectBaseInfo.preferHubHeight
                                            ? projectBaseInfo.preferHubHeight +
                                              projectBaseInfo.hubTypeStr
                                            : '--'
                                    }}</p
                                >
                            </a-col>
                            <a-col :span="24">
                                <span>气象数据</span>
                                <template
                                    v-if="projectBuildCondition.weatherStationDataFile?.objectKey"
                                >
                                    <p
                                        ><a
                                            href="javascript:;"
                                            @click="
                                                downLoadFile(
                                                    projectBuildCondition.weatherStationDataFile
                                                        .objectKey,
                                                )
                                            "
                                            >{{
                                                projectBuildCondition.weatherStationDataFile
                                                    .filename
                                            }}</a
                                        >
                                    </p>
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
    import { reactive, ref, onMounted } from 'vue';
    import { useRoute } from 'vue-router';
    import Information from '../../userList/detail/components/Information.vue';
    import { getProjectDetail } from '@/api/modules/projectManage';
    import { getTempDownloadUrl } from '@/api/modules/public';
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
        weatherStationDataFile: '', // 气象站相关数据
    });
    // 当前项目
    const currentProject = ref();
    onMounted(() => {
        if (sessionStorage.getItem('currentProject')) {
            currentProject.value = JSON.parse(sessionStorage.getItem('currentProject'));
        }
        if (route.query.id) {
            getDetailInfo();
        }
    });
    const getDetailInfo = () => {
        getProjectDetail(route.query.id).then((res) => {
            console.log(res);
            if (res.code == 200 && res.data) {
                currentProject.value = res.data.companyDetailInfo;
                projectBaseInfo.value = Object.assign(
                    projectBaseInfo.value,
                    res.data.projectBaseInfo,
                    {},
                );
                projectBaseInfo.value.hubTypeStr = projectBaseInfo.value.hubType
                    ? '【指定】'
                    : '【倾向】';
                projectBuildCondition.value = Object.assign(
                    projectBuildCondition.value,
                    res.data.projectBuildCondition,
                    {},
                );
                projectBuildCondition.value.windTowerDataFiles &&
                    projectBuildCondition.value.windTowerDataFiles.forEach((item) => {
                        item.attachments.forEach(async (m) => {
                            let path = await getTowerImg(m.objectKey);
                            m.obsPath = path;
                        });
                    });
                console.log('数据呢', projectBuildCondition.value.terrainFiles);
            }
        });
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
