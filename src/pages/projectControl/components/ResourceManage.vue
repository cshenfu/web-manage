<template>
    <div>
        <a-modal ref="modalRef" v-model:open="open" width="950px" :footer="null">
            <template #title>
                <div ref="modalTitleRef" style="width: 100%">资源下载</div>
            </template>
            <a-tabs v-model:activeKey="activeKey">
                <a-tab-pane key="1" tab="报告及附图" :forceRender="true">
                    <down-resource-management
                        v-model:visibleDownloadModal="visibleDownloadModal"
                        :downloadModalList="downloadModalList"
                        :isReplaceFinally="isReplaceFinally"
                        @customRequest="customRequest"
                        @replaceAllFileFn="replaceAllFileFn"
                    >
                    </down-resource-management>
                </a-tab-pane>
                <a-tab-pane key="2" tab="土建数据" :forceRender="true">
                    <civilEngineering></civilEngineering>
                </a-tab-pane>
                <a-tab-pane key="3" tab="道路数据" :forceRender="true">
                    <RoadData></RoadData>
                </a-tab-pane>
                <a-tab-pane key="4" tab="线路数据" :forceRender="true">
                    <LineData></LineData>
                </a-tab-pane>
                <a-tab-pane key="5" tab="用地面积" :forceRender="true">
                    <LandArea></LandArea>
                </a-tab-pane>
            </a-tabs>
            <div class="footer-content" v-if="activeKey !== '1'">
                <a-button>保存</a-button>
                <a-button
                    type="primary"
                    class="footer-btn"
                    @click="emits('replaceAllFileFn')"
                    style="margin-left: 24px"
                    >重新生成报告
                </a-button>
            </div>
        </a-modal>
    </div>
</template>
<script setup>
    import { ref, computed, watch, onBeforeMount } from 'vue';
    import DownResourceManagement from './DownResourceManagement.vue';
    // 土建
    import civilEngineering from './resourceManageComponents/civilEngineering.vue';
    // 道路
    import RoadData from './resourceManageComponents/RoadData.vue';
    // 线路
    import LineData from './resourceManageComponents/LineData.vue';
    // 用地面积
    import LandArea from './resourceManageComponents/LandArea.vue';
    const isAdmin = ref(false);
    const activeKey = ref('1');
    const props = defineProps({
        visibleDownloadModal: {
            type: Boolean,
            default: false,
        },
        downloadModalList: {
            type: Object,
            default: () => {},
        },
        isReplaceFinally: {
            type: Boolean,
            default: false,
        },
    });
    const visibleDownloadModal = computed(() => props.visibleDownloadModal);
    const downloadModalList = computed(() => props.downloadModalList);
    const isReplaceFinally = computed(() => props.isReplaceFinally);
    const open = computed({
        get() {
            return props.visibleDownloadModal;
        },
        set(value) {
            // fileList.value = [];
            emits('update:visibleDownloadModal', value);
        },
    });
    const emits = defineEmits([
        ,
        'update:visibleDownloadModal',
        'customRequest',
        'replaceAllFileFn',
    ]);
    const customRequest = (e, listItem) => {
        emits('customRequest', e, listItem);
    };
    // 替换所有报告
    const replaceAllFileFn = () => {
        emits('replaceAllFileFn');
    };
    onBeforeMount(() => {
        isAdmin.value = sessionStorage.getItem('username') == 'admin';
    });
</script>
<style scoped lang="scss">
.footer-content {
    display: flex;
    justify-content: center;
    margin: 16px 0;
}
</style>
