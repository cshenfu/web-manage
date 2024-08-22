<template>
    <div class="geology-database-component">
        <div class="fixed-group">
            <a-button type="primary" @click="addGeology">
                <iconpark-icon name="xinzeng"></iconpark-icon>
                新增地质数据
            </a-button>
        </div>
        <div class="user-tabs">
            <ul class="user-tabs-ul">
                <li
                    class="user-tabs-li"
                    @click="chooseTabs(2)"
                    :class="activeKey == 2 ? 'active' : ''"
                    >用户数据</li
                >
                <li
                    class="user-tabs-li"
                    @click="chooseTabs(1)"
                    :class="activeKey == 1 ? 'active' : ''"
                    >公共数据</li
                >
            </ul>
        </div>
        <searchCommon
            ref="searchCommonRef"
            @viewType="getViewType"
            @handleSearchCommon="handleSearchEvent"
            @resetSearchCommon="resetSearchEvent"
            :activeKey="activeKey"
        ></searchCommon>
        <geologyMap :dataSource="dataForMap" v-if="viewTypes == 1"></geologyMap>

        <geologyList
            ref="geologyListRef"
            :dataSource="dataForList"
            :activeKey="activeKey"
            :totalNum="totalNum"
            @reGetListData="onInitAreaListData()"
            v-if="viewTypes == 2"
        ></geologyList>
    </div>
</template>
<style scoped lang="scss">
    @import './css/index.scss';
    @import '../../../assets/css/tabs.scss';
    @import '../../../assets/css/fixedGroup.scss';
</style>
<script>
export default {name: "geologyList"}
</script>
<script setup>
    import { ref, onMounted, watch, onActivated, onDeactivated, onBeforeUnmount } from 'vue';
    import searchCommon from './components/searchCommon.vue';
    import geologyList from './geologyList.vue';
    import geologyMap from './geologyMap.vue';
    import { useRouter } from 'vue-router';
    import { getGeologyList } from '@/api/modules/geology';
    import mitt from '@/utils/eventBus';
    const router = useRouter();
    let activeKey = ref(1);
    let viewTypes = ref(1);
    let totalNum = ref(0);
    const searchCommonRef = ref();
    const geologyListRef = ref();
    const chooseTabs = (value) => {
        activeKey.value = value;
        geologyListRef.value.page.pageNo = 1;

    };
    const getViewType = (value) => {
        viewTypes.value = value;
        // if (viewTypes.value == 2) {
        //     onInitAreaListData()
        // }
    };
    // 地图数据变量
    const dataForMap = ref([]);
    // 列表数据变量
    const dataForList = ref([]);
    // 新增地质数据
    const addGeology = () => {
        router.push({
            path: '/geology/edit',
            query: {
                source: activeKey.value,
            },
        });
    };
    // 搜索数据信息
    const searchCont = ref();
    onMounted(() => {
        onInitAreaListData();
    });
    watch(
        [() => viewTypes, activeKey],
        ([newType, oldType]) => {
            if (newType.value == 2) {
                // 加载列表数据
                onInitAreaListData();
            }
        },
        {
            immediate: true,
            deep: true,
        },
    );
    onMounted(async() => {
        initMitt()
        viewTypes.value = searchCommonRef.value.viewType;
    });
    onActivated(()=> {
        initMitt()
    })
    onBeforeUnmount(() => {
        deletMitt()
    }),
    onDeactivated(()=> {
        deletMitt()
    })
    const initMitt =()=> {
        if (sessionStorage.getItem('reGetListData')) {
            sessionStorage.removeItem('reGetListData');
            onInitAreaListData();
        }
        mitt.on('reGetListData',()=>{
            onInitAreaListData();
        });
    }
    const deletMitt=() => {
        mitt.off('reGetListData');
    }
    // 获取地质列表数据
    const onInitAreaListData = () => {
        let params = {
            pageNo: geologyListRef.value?.page.pageNo,
            pageSize: geologyListRef.value?.page.pageSize,
            source: activeKey.value, // 数据来源 1后台数据 2用户数据
            rangeType: searchCont.value?.rangeType, // 数据范围 1省 2市 3区
            projectCode: searchCont.value?.projectCode, // 关联项目编号
            geologyCode: searchCont.value?.geologyCode, // 数据编号
        };
        console.log(params);
        params = Object.assign(params, {
            status: searchCont.value?.status,
            cityCode:
                searchCont.value && searchCont.value.geo
                    ? searchCont.value.geo[searchCont.value.geo.length - 1]
                    : '0',
        });
        if (activeKey.value == 1) {
            params.isDisable = params.status;
            delete params.status;
        }
        getGeologyList(params).then((res) => {
            if (res.code == 200) {
                dataForList.value = res.data.list;
                totalNum.value = res.data.total;
            }
        });
    };
    // 搜索事件
    const handleSearchEvent = (searchInfo) => {
        console.log(searchInfo);
        searchCont.value = searchInfo;
        console.log('搜索事件', searchInfo);
        geologyListRef.value.page.pageNo = 1;
        geologyListRef.value.page.current = 1;
        onInitAreaListData();
    };
    // 重置搜索
    const resetSearchEvent = () => {};
</script>
