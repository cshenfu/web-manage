<template>
    <div class="user-list">
        <package-list-search-bar
            :componentType="componentType"
            ref="userListRef"
            @handleSearch="handleSearch"
            @resetSearch="resetSearch"
        />
        <table-list
            class="user-table"
            :loading="loading"
            :tableData="dataList"
            :tableColumn="PACKAGE_TABLE_LIST_CLOUMN"
            :page="page"
            :height="'calc(100vh - 500px)'"
            @changePage="changePage"
        >
            <template #companyName="{ record }">
                <a-popover overlay-class-name="name-popover-self">
                    <template #content>
                        {{ record.companyName }}
                    </template>
                    <div class="ellipsis-text-name">{{ record.companyName }}</div>
                </a-popover>
            </template>
            <template #packageTerm="{ record }">
                {{ record.startTimeSelf }}~{{ record.endTimeSelf }}
            </template>
            <template #packageCount="{ record }">
                {{ record.totalNum }} /{{ record.residueNum }}
            </template>
            <template #operation="{ record }">
                <div class="operation-btn">
                    <span class="operation-btn-item" @click.stop="goJumpPackage(record)">续约</span>
                </div>
            </template>
        </table-list>
    </div>
</template>

<script setup>
    import { ref, onBeforeMount, onMounted, watch, onUnmounted } from 'vue';
    import PackageListSearchBar from './PackageListSearchBar.vue';
    import TableList from '../../../../components/tableList/TableList.vue';
    import {PACKAGE_TABLE_LIST_CLOUMN,PACKAGE_TYPE_OPTIONS,filterData} from '../../user'
    import { message  } from 'ant-design-vue';
    import dayjs from 'dayjs';
    import {useRouter} from "vue-router";
    import  {getPackageList} from '@/api/modules/user'
      const props = defineProps({
          activeKey: {
              type: Number,
              default: 1
          },
          componentType: {
              type: String,
              default: 'wind'
          }
      })

      const router = useRouter();
      const userListRef = ref({})
      const dataList = ref([])
      const page= ref({
          pageNo: 1,
          pageSize: 10,
          total:0
      })
      watch(()=>props.activeKey,(val,oldVal)=> {
          page.value.pageNo = 1;
          getTableData(userListRef.value.searchKey)
      })
      const loading = ref(true);
      // 按钮操作
      const currentClickData = ref({});
      // 搜索
      const handleSearch = (val) => {
          page.value.pageNo = 1;
          let data = {
              ...val.searchKey,
              listType:val.otherObj.listType
          }
          getTableData(data)
      }
      // 重置
      const resetSearch = (val) => {
          page.value.pageSize = 10;
          let data = {
              ...val.searchKey,
              listType:val.otherObj.listType
          }
          getTableData(data)
      }
      // 获取表格数据
      const getTableData = async(val) => {
          let data = {
              ...val,
              pageNo: page.value.pageNo,
              pageSize: page.value.pageSize,
          }
          data.dateTime = undefined
          let res = await getPackageList(data)
          if(res.code == 200) {
              dataList.value = res.data?.list.map((item,index)=> {
                 return {
                      ...item,
                      'itemTypeName':filterData(item.itemType,userListRef.value.tabListsComputed),
                      'isTryName':filterData(item.isTry,PACKAGE_TYPE_OPTIONS),
                      'startTimeSelf':dayjs(item.startTime).format('YYYY-MM-DD'),
                      'endTimeSelf':dayjs(item.endTime).format('YYYY-MM-DD'),
                      'createTime':dayjs(item.createTime).format('YYYY-MM-DD HH:mm:ss'),
                 }
              })
              page.value.total = res.data?.total;
          }else {
              dataList.value = []
              page.value.total = 0
          }
          loading.value = false
      }
      // 获取页面分页
      const changePage =(val)=>{
          page.value.pageNo = val.page;
          page.value.pageSize = val.pageSize;
          // getTableData(userListRef.value.searchKey)
          let data =  {
              ...userListRef.value.searchKey,
              listType:userListRef.value.searchKey.listType
          }
          getTableData(data)
      }
      // 续约套餐
      const goJumpPackage = (row) => {
          router.push({
                  path: '/user/addPackage',
                  query: {
                      id: row.companyId
                  }
              });
      }
      onBeforeMount(() => {
      });
      onMounted(() => {
      });
      onUnmounted(() => {
      });
</script>
<style scoped lang="scss">
    .user-table {
        margin-top: 0;
    }
    .user-list {
        .status-tag {
            width: 52px;
            height: 22px;
            background: #fef1df;
            border-radius: 2px;
            text-align: center;
            line-height: 22px;
            font-size: 12px;
        }
        .pending-icon {
            background: #e8f7e3;
            color: #50b72a;
        }
        .long-time {
            font-size: 12px;
            line-height: 12px;
            color: #7c8294;
            margin-top: 5px;
        }
        .finish-icon {
            background: #fee9e9;
            color: #ff3e3e;
        }
        .stop-icon {
            background: #eeeff2;
            color: #7c8294;
        }
        .bind-icon {
            background: #fef1df;
            color: #ff8411;
        }
        .has-bind-icon {
            background: #dfecff;
            color: #4b74fe;
            display: inline-block;
            width: auto;
            padding: 0 8px;
        }

        .tuning-tip {
            display: flex;
            align-items: flex-start;
            // width: 442px;
            // height: 42px;
            padding: 8px 0 5px 0;
            background: #fef1df;
            border-radius: 4px;
            padding-right: 26px;
            .success {
                color: #fe830f;
                margin: 0 9px 0 12px;
            }
            .tuning-tip-title {
                font-size: 14px;
                color: #21263f;
                line-height: 20px;
            }
        }
        .history-num {
            display: flex;
            align-items: center;
            cursor: pointer;
            color: #036b64;
            .num-icon {
                margin-left: 5px;
            }
        }
        .name-detail {
            width: 358px;
            background: #ffffff;
            border-radius: 4px;
            padding: 5px 12px;
            border: 1px solid #d2d5e1;
            p {
                font-size: 12px;
                color: #363b4d;
                line-height: 20px;
            }
        }
        .name-tip {
            font-size: 12px;
            color: #7c8294;
            line-height: 12px;
            margin-top: 8px;
        }
        .has-bind-clor {
            color: #036b64;
        }
        .operation-type {
            font-size: 12px;
            color: #363b4d;
            line-height: 12px;
        }
        .manage-detail {
            border: none;
        }
    }
    // 文本溢出显示省略号
    @mixin ellipsisText($size: 3) {
        overflow: hidden;
        display: -webkit-box;
        -webkit-line-clamp: $size;
        -webkit-box-orient: vertical;
        text-overflow: ellipsis;
    }
    .ellipsis-text-name {
        cursor: pointer;
        @include ellipsisText(3);
    }
</style>
