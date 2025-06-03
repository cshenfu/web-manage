<template>
    <SearchBar :searchKey="searchKey" @handleSearch="handleSearch" @resetSearch="resetSearch"
        class="package-list-content">
        <a-flex :vertical="false" wrap="wrap" class="my-project-list-search">
            <div class="search-item">
                <span class="search-label-self">{{ activeKey ==1?"开通时间":"创建时间" }}</span>
                <a-range-picker inputReadOnly class="custom-time-picker" v-model:value="searchKey.dataTime"
                    :format="dateFormat" :valueFormat="dateFormat" show-time  allowClear>
                    <template #suffixIcon>
                        <iconpark-icon name="riqi"></iconpark-icon>
                    </template>
                </a-range-picker>
            </div>
            <a-input v-model:value="searchKey.projectId" placeholder="项目ID" class="site-input-right search-item-box"
                style="width: 240px; text-align: center" allowClear v-if="activeKey !==1">
                <template #suffix>
                    <iconpark-icon name="sousuo" size="12"></iconpark-icon>
                </template>
            </a-input>
        </a-flex>
    </SearchBar>
    <table-list class="project-table" :loading="loading" :tableData="dataList" :tableColumn="tableColumn" :page="page"
        @changePage="changePage">
        <template #payWay="{record}">
            {{ record.payWay ==1? '试用服务':'按次付费' }}
        </template>
        <template #startTimeAndEndTime="{record}">
            {{record.startTimeSelf}}~{{ record.endTimeSelf }}
        </template>
        <template #projectCode="{record}">
            <div  v-if="record.projectCode =='0'">--</div>
            <div  v-else>{{ record.projectCode }}</div>
        </template>
        <template #isPresent="{record}">
            <div class="status-tag finish-icon" v-if="record.isPresent ==1">赠送</div>
            <div  v-else>--</div>
        </template>
        <template #attachment="{record}">
            <a @click="goAttachment(record)" v-if="record.attachment?.objectKey">下载</a>
        </template>
        <template #remark="{record}">
            <a-popover overlay-class-name="name-popover-self">
                    <template #content>
                        {{ record.remark }}
                    </template>
                    <div class="ellipsis-text-name">{{ record.remark }}</div>
            </a-popover>
        </template>
    </table-list>
</template>

<script setup>
import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import TableList from '@/components/tableList/TableList.vue';
import SearchBar from '@/components/searchBar/SearchBar';
import { OPENGING_RECORD_TABLE_LIST_CLOUMN, USAGE_RECORD_TABLE_LIST_CLOUMN } from '../userDetail'
import {getCompanyServiceOrderPage,getCompanyServiceDetailPage} from "@/api/modules/user"
import dayjs from 'dayjs';
const props = defineProps({
    activeKey: {
        type: Number,
    },
    itemType: {
        type: Number,
    }

})
const searchKey = ref({
    dataTime: [],
    projectId: ''
})
const dateFormat = 'YYYY-MM-DD HH:mm:ss';;
const route = useRoute();
const router = useRouter();
const tableColumn = ref([])
const loading = ref(false)
const dataList = ref([])
const page = ref({
    pageNo: 1,
    pageSize: 10,
    total: 0,
});
// 获取页面分页
const changePage = (val) => {
    page.value.pageNo = val.page;
    page.value.pageSize = val.pageSize;
    initData()
};
    // 搜索
    const handleSearch = () => {
        page.value.pageNo = 1;
        initData()
    };
    // 重置
    const resetSearch = async() => {
        searchKey.value.dataTime = []
        searchKey.value.projectId = ''
        handleSearch()
    };
// 初始化数据
const initData = async() => { 
    let data = {
        itemType: props.itemType,
        companyId: route.query.companyId,
        pageNo: page.value.pageNo,
        pageSize: page.value.pageSize,
        createStartTime: searchKey.value.dataTime && searchKey.value.dataTime.length > 0?searchKey.value.dataTime[0]:undefined ,
        createEndTime: searchKey.value.dataTime && searchKey.value.dataTime.length > 0?searchKey.value.dataTime[1]:undefined ,
    }
    if(props.activeKey !==1) {
        data.projectId = searchKey.value.projectId
    }
    try {
        let res = props.activeKey ==1? await getCompanyServiceOrderPage(data) : await getCompanyServiceDetailPage(data)
        if(res.data?.list) {
            dataList.value = res.data.list.map((m)=> {
                return {
                    ...m,
                    createTimeSelf: dayjs(m.createTime).format('YYYY-MM-DD HH:mm:ss'),
                    startTimeSelf: dayjs(m.startTime).format('YYYY-MM-DD'),
                    endTimeSelf: dayjs(m.endTime).format('YYYY-MM-DD')
                }
            })
            page.value.total = res.data.total
        }else {
            dataList.value = []
            page.value.total = 0
        }
    }catch(err) {
        console.log(err);
    }
}
const goAttachment = (val)=> {
    window.open(val.attachment.objectKey)
    
}
watch(
    [() => props.activeKey,()=>props.itemType],
        (nl, ol) => {
            console.log(nl);
            dataList.value = [];
            page.value.pageNo = 1;
            if (nl[0] == 1) {
                tableColumn.value = OPENGING_RECORD_TABLE_LIST_CLOUMN;
            } else {
                tableColumn.value = USAGE_RECORD_TABLE_LIST_CLOUMN;
            }
            if(props.itemType) {
                initData();
            }
        },
        {
            deep: true,
            immediate: true,
        },
)
onBeforeMount(() => {
    // tableColumn.value = OPENGING_RECORD_TABLE_LIST_CLOUMN
})
onMounted(() => {
})
watchEffect(() => {
})

</script>
<style scoped lang='scss'>
.package-list-content {
    margin: 20px 24px 0 30px;
    .my-project-list-search {
        display: flex;
        align-items: flex-start;

        .search-item {
            display: flex;
            justify-content: flex-start;
            align-items: center;
            margin-right: 12px;
            &:last-child {
                margin-right: 0;
            }

            .custom-time-picker {
                height: 30px;
            }

            .search-label-self {
                flex: 0 0 auto;
                margin-right: 12px;
                font-size: 12px;
                color: #363b4d;
            }
        }
    }
}

.project-table {
    margin: 0 24px 16px 30px;

    .status-tag {
        display: inline-block;
        padding: 0 8px;
        height: 22px;
        background: #fef1df;
        border-radius: 2px;
        text-align: center;
        font-size: 12px;
        line-height: 22px;
        min-width: 64px;
    }

    .finish-icon {
        background: #e8f7e3;
        color: #1CAF6B;
    }
}
</style>