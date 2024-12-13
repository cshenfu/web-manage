<template>
    <div class="user-list">
        <table-list id="currentPowerTable" class="user-table" :loading="loading" :tableData="dataList"
            :tableColumn="clomun" :page="page" @getRowData="getRowData" @changePage="changePage">
            <template #areaData="{ record }">
                <span>{{ record.provinceName }}{{ record.cityName?`/${record.cityName}`:'' }}{{ record.districtName?`/${record.districtName}`:'' }}</span>
            </template>
            <template #isLocations="{ record }">
                <iconpark-icon :name="record.isLocations == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #isCurrentPowerGrid="{ record }">
                <iconpark-icon :name="record.isCurrentPowerGrid == 1 ? 'you' : 'wu'"></iconpark-icon>
            </template>
            <template #operation="{ record }">
                <div class="operation-btn">
                    <template v-if="searchKey.source == 2">
                        <span class="operation-btn-item" @click.stop="editFile(record)">{{
            record.status != 2? '核对' : '编辑'
        }}</span>
                        <span class="operation-btn-item" @click.stop="deleteFile(record)">删除</span>
                    </template>
                    <template v-if="searchKey.source == 1">
                        <span class="operation-btn-item" @click.stop="editFile(record)">编辑</span>
                        <span class="operation-btn-item" @click.stop="deleteFile(record)">删除</span>
                    </template>
                </div>
            </template>
        </table-list>
        <!-- 删除 -->
        <tips-modal :width="'490px'" title="删除提示" :tipType="'danger'" class="tip-content-modal" :okText="'确定删除'"
            :openTipsModal.sync="openTipsPowerModal" @handleChangeFileModal="handleChangeClose">
            <template #contentBody>
                <span class="modalTip">确定删除该数据么？</span>
            </template>
        </tips-modal>
    </div>
</template>

<script setup>
import { ref, reactive, toRefs, onUnmounted, onMounted, watch, onDeactivated, onActivated, onBeforeUnmount, onBeforeMount, nextTick } from 'vue';
import TableList from '@/components/tableList/TableList.vue';
import TipsModal from '@/components/tipsDialog/TipsModal.vue';
import mitt from '@/utils/eventBus';
import { SLOAR_TABLE_LIST_CLOUMN } from '../sloar.js';
import { message } from 'ant-design-vue';
import { useRouter } from 'vue-router';
import _ from 'lodash';
import { getGridList, disableGrid } from '@/api/modules/commonDataManage.js'
import { removeEmpty } from '../../../commonData.js'
import dayjs from 'dayjs';
const props = defineProps({
});
const searchKey = ref({
})
const loading = ref(false);
const router = useRouter();
const clomun = ref(_.cloneDeep(SLOAR_TABLE_LIST_CLOUMN));
const dataList = ref([])

// 开放、禁用
const tipModalType = ref('')
const contentTip = ref('')
const openTipsOpenModal = ref(false)
const openFormRef = ref(null)
const openFormData = ref({
    reason: ''
})
const labelCol = {
    style: {
        width: '70px',
        marginRight: '6px',
    },
};
const page = ref({
    pageNo: 1,
    pageSize: 10,
    total: 0,
});
// 搜索
const handleSearch = (val,) => {
    page.value.pageNo = 1;
    // val.rangeType = val.rangeType + '';
    getTableData(val);
};
// 重置
const resetSearch = (val) => {
    page.value.pageNo = 1;
    page.value.pageSize = 10;
    handleSearch(val);
};
// 获取表格数据
const getTableData = async (val) => {
    console.log(val);
    dataList.value = []
    try {
        let data = {
            pageNo: page.value.pageNo,
            pageSize: page.value.pageSize,
            ...val,
            cityCode: val.areaCode ? val.areaCode[val.areaCode?.length - 1] : '',
        };
        data.modeType = ''
        data.areaCode = ''
        const res = await getGridList(removeEmpty(data))
        if (res.code === 200) {
            dataList.value = res.data.list?.map((item) => {
                return {
                    ...item,
                    'createTime':item.createTime?dayjs(item.createTime).format('YYYY-MM-DD HH:mm:ss'):'--',
                };
            });
            page.value.total = res.data.total;
        }else {
            dataList.value = []
            page.value.total = 0
        }
    } catch (err) {
        console.log('err', err);
    }

};
// 表格
const getRowData = (row) => {
    router.push({
        path: '/sourceData/sloarDetail',
        query: {
            id: row.id,
        },
    });
    console.log('点击行', row);
};
// 获取页面分页
const changePage = (val) => {
    page.value.pageNo = val.page;
    page.value.pageSize = val.pageSize;
    getTableData(searchKey.value);
};
const openTipsPowerModal = ref(false);
const tipTitle = ref('');
// 核对、编辑
const editFile = (val) => {
    router.push({
        path: '/sourceData/sloarAdd',
        query: {
            id: val.id,
        },
    });
};
// 删除
const deleteFile = (val) => {
    chooseFileDetail.value = val;
    openTipsPowerModal.value = !openTipsPowerModal.value;
    
};
// 当前选中的
const chooseFileDetail = ref({});
// 禁用
const disableFile = (val) => {
    chooseFileDetail.value = val;
    contentTip.value = '确定将该数据置为禁用状态么？';
    openTipsOpenModal.value = !openTipsOpenModal.value;
    tipModalType.value = 'disable';
    tipTitle.value = '禁用提示';
};
// 置为开放
const openFile = (val) => {
    chooseFileDetail.value = val;
    contentTip.value = '确定将该数据置为开放状态么？';
    openTipsOpenModal.value = !openTipsOpenModal.value;
    tipModalType.value = 'open';
    tipTitle.value = '开放提示';
};
// 关闭
const handleChangeOpenModal = (val) => {
    if (val) {
        openFormRef.value.validateFields().then(() => {
            submitOpenFile(tipModalType.value)
        }).catch((error) => {
            console.log('错误', error);
        })
    } else {
        openFormRef.value.resetFields()
        openTipsOpenModal.value = !openTipsOpenModal.value;
    }
    // submitOpenFile(tipModalType.value);
}
// 提交状态修改
const submitOpenFile = async(type) => {
    let data = {
        id: chooseFileDetail.value.id,
    }
    switch (type) {
        case 'open':
            data.isDisable = 0;
            data.reason = openFormData.value.reason;
            break;
        case 'disable':
            data.isDisable = 1;
            data.reason = openFormData.value.reason;
            break;
        case 'delete':
            data.isDelete = 1;
            break;
    }
    try {
        let res = await disableGrid(data)
        if(res.code == 200) {
           if(type !=='delete') {
            openFormRef.value.resetFields()
           }
            type == 'delete' ? openTipsPowerModal.value = !openTipsPowerModal.value : openTipsOpenModal.value = !openTipsOpenModal.value;
            getTableData(searchKey.value);
        }
    } catch (err) {
        console.log('err', err);
    }
};
// 关闭弹窗
const handleChangeClose = (val) => {
    if (val) {
        submitOpenFile('delete');
    } else {
        openTipsPowerModal.value = !openTipsPowerModal.value
    }
};

// 初始化兄弟组件通讯
const initMitt = () => {
    mitt.on('handleSearch', (val) => {
        searchKey.value = val
        handleSearch(val);
    });
    mitt.on('resetSearch', (val) => {
        searchKey.value = val
        resetSearch(val);
    });

}
const deletMitt = () => {
    mitt.off('handleSearch');
    mitt.off('resetSearch');
    // mitt.off('getAreaInfo');
}
onMounted(() => {
    initMitt()
});
onActivated(() => {    
    initMitt()
})
onDeactivated(() => {
    deletMitt()
})
onBeforeUnmount(() => {
    deletMitt()
})
</script>
<style scoped lang="scss">
@import '@/assets/css/tabs.scss';

.user-list {
    padding: 0 0px 52px 0;
}

.tuning-tip {
    display: flex;
    padding: 8px 0 5px 0;
    background: #FEF1DF;
    border-radius: 4px;
    margin-bottom: 20px;

    .success {
        color: #FE830F;
        margin: 0 9px 0 12px;
    }

    .tuning-tip-title {
        font-size: 14px;
        color: #21263F;
        line-height: 22px;
    }
}
</style>
