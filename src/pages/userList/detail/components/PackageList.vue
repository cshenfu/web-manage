<template>
    <SearchBar
        :searchKey="searchKey"
        @handleSearch="handleSearch"
        @resetSearch="resetSearch"
        class="package-list-content"
    >
        <a-flex :vertical="false" wrap="wrap" class="my-project-list-search">
            <div class="search-item">
                <span class="search-label-self">创建时间</span>
                <a-range-picker
                    inputReadOnly
                    class="custom-time-picker"
                    v-model:value="searchKey.dataTime"
                    :format="dateFormat"
                    :valueFormat="dateFormat"
                    show-time
                    allowClear
                >
                    <template #suffixIcon>
                        <iconpark-icon name="riqi"></iconpark-icon>
                    </template>
                </a-range-picker>
            </div>
            <a-input
                v-if="props.activeKey == 2"
                v-model:value="searchKey.projectId"
                placeholder="项目ID"
                class="site-input-right search-item-box"
                style="width: 240px; text-align: center"
                allowClear
            >
                <template #suffix>
                    <iconpark-icon name="sousuo" size="12"></iconpark-icon>
                </template>
            </a-input>
        </a-flex>
    </SearchBar>
    <table-list
        class="project-table"
        :loading="loading"
        :tableData="dataList"
        :tableColumn="tableColumn"
        :page="page"
        @changePage="changePage"
    >
        <template #projectName="record">
            {{ record.projectName }}
            <div class="status-tag finish-icon">赠送</div>
        </template>
        <template #createTime="{ record }">
            {{ dayjs(record.createTime).format('YYYY-MM-DD HH:mm:ss') }}
        </template>
        <template #payWay="record">
            {{ record.payWay == 1 ? '试用服务' : '按次付费' }}
        </template>
        <template #startTime="{ record }">
            {{
                `${dayjs(record.startTime).format('YYYY-MM-DD')} ~ ${dayjs(record.endTime).format('YYYY-MM-DD')}`
            }}
        </template>
        <template #isPresent="record">
            {{ record.isPresent == 1 ? '是' : '否' }}
        </template>
        <template #attachment="record">
            <template v-if="record.attachment">
                {{ record.attachment.fileName }}
            </template>
            <template v-else> 暂无 </template>
        </template>
    </table-list>
</template>

<script setup>
    import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, watch } from 'vue';
    import { useRoute, useRouter } from 'vue-router';
    import TableList from '@/components/tableList/TableList.vue';
    import SearchBar from '@/components/searchBar/SearchBar';
    import {
        OPENGING_RECORD_TABLE_LIST_CLOUMN,
        USAGE_RECORD_TABLE_LIST_CLOUMN,
    } from '../userDetail';
    import { packageOrder, packageDetailList } from '@/api/modules/package';
    import dayjs from 'dayjs';
    const props = defineProps({
        activeKey: {
            type: Number,
        },
        packageType: {
            type: Number,
        },
    });
    const searchKey = ref({
        dataTime: [],
        projectId: '',
    });
    const dateFormat = 'YYYY-MM-DD HH:mm:ss';
    const route = useRoute();
    const router = useRouter();
    const tableColumn = ref([]);
    const loading = ref(false);
    const dataList = ref([]);
    const page = ref({
        pageNo: 1,
        pageSize: 10,
        total: 0,
    });
    // 获取页面分页
    const changePage = (val) => {
        console.log(val);
        let { pageNo, pageSize } = val;
        page.value.pageNo = pageNo;
        page.value.pageSize = pageSize;
        initData();
    };
    // 搜索
    const handleSearch = () => {
        initData();
    };
    // 重置
    const resetSearch = async () => {
        for (const key in searchKey.value) {
            if (Object.hasOwnProperty.call(searchKey.value, key)) {
                searchKey.value[key] = null;
            }
        }
        console.log(searchKey.value);
        initData();
    };

    // 初始化数据
    const initData = () => {
        let params = {
            pageNo: page.value.pageNo,
            pageSize: page.value.pageSize,
            createStartTime:
                searchKey.value.dataTime && searchKey.value.dataTime.length
                    ? searchKey.value.dataTime[0]
                    : null,
            createEndTime:
                searchKey.value.dataTime && searchKey.value.dataTime.length
                    ? searchKey.value.dataTime[1]
                    : null,
            companyId: JSON.parse(sessionStorage.getItem('companyDetail'))['companyId'],
        };
        if (props.activeKey == 1) {
            packageOrder(params).then((res) => {
                if (res.code == 200) {
                    dataList.value = res.data.list || [];
                    page.value.total = res.data.total || 0;
                }
            });
        } else {
            params['projectId'] = searchKey.value.projectId;
            packageDetailList(params).then((res) => {
                if (res.code == 200) {
                    dataList.value = res.data.list || [];
                    page.value.total = res.data.total || 0;
                }
            });
        }
    };
    watch(
        [() => props.activeKey, () => props.packageType],
        (nl, ol) => {
            page.value.pageNo = 1;
            dataList.value = [];
            if (nl[0] == 1) {
                tableColumn.value = OPENGING_RECORD_TABLE_LIST_CLOUMN;
            } else {
                tableColumn.value = USAGE_RECORD_TABLE_LIST_CLOUMN;
            }
            if (nl[1] == 1) {
                initData();
            }
        },
        {
            deep: true,
            immediate: true,
        },
    );
    onBeforeMount(() => {
        tableColumn.value = OPENGING_RECORD_TABLE_LIST_CLOUMN;
    });
    onMounted(() => {});
    watchEffect(() => {});
</script>
<style scoped lang="scss">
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
            color: #1caf6b;
        }
    }
</style>
