<template>
    <div class="user-list">
      <user-list-search-bar  ref="userListRef" @handleSearch="handleSearch" @resetSearch="resetSearch" />
      <table-list
          class="user-table"
          :loading="loading"
          :tableData="data" 
          :tableColumn="USER_TABLE_LIST_CLOUMN"
          :page="page"
          @getRowData="getRowData"
      >
  
        <template #value4="record">
            <div v-if="record.value4 ==1" class="status-content" @click="goToResult">
                <div class="status-tag pending-icon">正常</div>
            </div>
            <div class="status-tag finish-icon" v-if="record.value4 ==2">已冻结</div>
            <div class="status-tag stop-icon" v-if="record.value4 ==3">已停用</div>
        </template>
        <template #value5="record">
            <div class="status-tag bind-icon" v-if="record.value4 ==1">待绑定</div>
            <div class="status-tag has-bind-icon"    v-if="record.value4 ==2">已绑定</div>
        </template>
        <template #value6="record">
            <div >{{ record.value6 }}</div>
            <span v-if="!record.value6">--</span>
        </template>
        <template #value7="record">
            <div >{{ record.value7 }}</div>
            <span v-if="!record.value7">--</span>
        </template>
        <template #value8="record">
            <div >{{ record.value8 }}</div>
            <span v-if="!record.value8">--</span>
        </template>
        <template #value9="record">
            <div @click.stop="goToHistory(record)"  class="history-num"> {{ record.value9 }} <iconpark-icon name="chakan" size="12" v-if="record.value9 > 0" class="num-icon"></iconpark-icon></div>
        </template>
        <template #operation="record">
            <div class="operation-btn">
                <span class="operation-btn-item" @click.stop="editFile(record)">编辑</span>
                <span class="operation-btn-item" @click.stop="setPackage(record)">套餐设置</span>
                <span class="operation-btn-item" @click.stop="stopService(record)">停用服务</span>
                <DropDownList class="operation-btn-item">
                    <template #dropDownContent>
                        <ul class="operation-btn-more">
                            <li class="operation-btn-more-li" @click="bindDevice(record)">设备绑定</li>
                            <li class="operation-btn-more-li"  @click="resetPassword(record)">重置密码</li>
                            <li class="operation-btn-more-li"  @click="freezeAccount(record)">冻结账号</li>
                        </ul>
                    </template>
                </DropDownList>
            </div>
        </template>
    </table-list>
    <!-- <tips-modal  title="删除提示" okText="确认删除"  :openTipsModal.sync="openDeleteModal" @handleChangeFileModal="handleDeleteFileModal">
        <span class="modalTip"> 确定删除此项目及所有历史版本么？删除后不可恢复</span>
    </tips-modal>
    <tips-modal  tipType="success" class="tip-content-modal" okText="确认"  :openTipsModal.sync="openTuningModal" @handleChangeFileModal="handleTuningFileModal" :width="'490px'">
       <template #customTitle>一键调优</template>
       <div class="tuning-tip">
            <iconpark-icon name="jinggao" size="22" class="success"></iconpark-icon>
            <span class="tuning-tip-title">当前报告计算项目收益为{{7}}%</span>
        </div>
        <a-form
            class="tuning-form"
            ref="tuningFormRef"
            :model="formState"
        >
            <a-form-item
                label="调整收益"
                name="adjustingEarning"
                :rules="[{ required: true, message: '项目收益率值需在30%以内，请重新合理调整～' }]"
                >
                    <a-input
                        v-model:value="formState.adjustingEarning"
                        placeholder="请输入调整收益"
                    />
                </a-form-item>
            </a-form>
    </tips-modal> -->
    </div>
  </template>
  
  <script setup>
  import { ref, reactive, toRefs, onBeforeMount, onMounted, watch, computed } from 'vue';
  import UserListSearchBar from './UserListSearchBar.vue';
  import TableList from '../../../../components/tableList/TableList.vue';
  import DropDownList from '../../../../components/tableList/components/DropDownList.vue';
  import TipsModal from './TipsModal.vue';
  import {USER_TABLE_LIST_CLOUMN} from '../../user'
  import { message  } from 'ant-design-vue';
  import {useRouter} from "vue-router";
  const props = defineProps({
    activeKey: {
        type: Number,
        default: 1
    }
  })
    const router = useRouter();
    const userListRef = ref()
    const data = [
        {
            value1:"FDL0767899",
            value2:"毕节市织金县风电场工程",
            value3:"贵州省/毕节市/织金县",
            value4:"1",
            value5:"1",
            value6:"10,000 万元",
            value7:"20%",
            value8:"10%",
            value9:3,
            value10:"2023-11-18 09:00",
            value11:"2023-11-18 09:00",
        },
        {
            value1:"FDL0767899",
            value2:"毕节市织金县风电场工程",
            value3:"贵州省/毕节市/织金县",
            value4:"2",
            value5:"2",
            value6:"10,000 万元",
            value7:"20%",
            value8:"10%",
            value9:0,
            value10:"2023-11-18 09:00",
            value11:"2023-11-18 09:00",
        },
        {
            value1:"FDL0767899",
            value2:"毕节市织金县风电场工程",
            value3:"贵州省/毕节市/织金县",
            value4:"3",
            value5:"1",
            value6:"10,000 万元",
            value7:"20%",
            value8:"10%",
            value9:0,
            value10:"2023-11-18 09:00",
            value11:"2023-11-18 09:00",
        }
    ];
    const page= ref({
        current: 1,
        size: 10,
        totalNum: 10000
    })
    watch(()=>props.activeKey,(val,oldVal)=> {
        if(val){
            getTableData(userListRef.value.searchKey)
        }
    })
    const loading = ref(false);
    // 搜索
    const handleSearch = (val) => {
        console.log('搜索',val,page.value);
        getTableData(val)
    }
    // 重置
    const resetSearch = (val) => {
        page.value.current = 1;
        page.value.size = 10;
        handleSearch(val);
    }
    // 获取表格数据
    const getTableData = (val) => {
        console.log('请求是数据',val);
        
    }
    // 编辑文件
    const editFile = (file) => {
        console.log('编辑',file);
    }
    // 套餐设置
    const setPackage = (file) => {
        console.log('套餐设置',file);
    }
    // 停用服务
    const stopService = (file) => {
        console.log('停用服务',file);
    }
    // 设备绑定
    const bindDevice = (file) => {
        console.log('设备绑定',file);
    }
    //重置密码 
    const resetPassword = (file) => {
        console.log('重置密码',file);
    }
    // 冻结账户
    const freezeAccount = (file) => {
        console.log('冻结账户',file);
    }
    // 表格
    const getRowData = (row) =>{
        console.log('点击行',row);
        router.push({
            path: 'userDetail'
        })
    }
    // 获取页面分页
    const changePage =(val)=>{
        page.value.current = val.page;
        page.value.size = val.pageSize;
    }
    onBeforeMount(() => {
        //console.log('2.组件挂载页面之前执行----onBeforeMount')
    });
    onMounted(() => {
        //console.log('3.-组件挂载到页面之后执行-------onMounted')
    });
  </script>
  <style scoped lang='scss'>
  .user-list {
    .status-tag {
        width: 52px;
        height: 22px;
        background: #FEF1DF;
        border-radius: 2px;
        text-align: center;
        line-height: 22px;
        font-size: 12px;
    }
    .pending-icon {
        background: #E8F7E3;
        color: #50B72A;
    }
    .long-time {
        font-size: 12px;
        line-height: 12px;
        color: #7C8294;
        margin-top: 5px;
    }
    .finish-icon {
        background: #FEE9E9;
        color: #FF3E3E;
    }
    .stop-icon{
        background: #EEEFF2;
        color:#7C8294; ;
    }
    .bind-icon{
        background: #FEF1DF;
        color: #FF8411;
    }
    .has-bind-icon {
        background: #DFECFF;
        color: #4B74FE;
    }

    .tuning-tip {
        display: flex;
        align-items: center;
        width: 442px;
        height: 42px;
        background: #E5F0EF;
        border-radius: 4px;
        .success {
            color: #036B64;
            margin:0 9px 0 12px;
        }
        .tuning-tip-title {
            font-size: 14px;
            font-weight: 400;
            color: #21263F;
            line-height: 26px;
        }
    }
    .tuning-form {
        margin-top: 20px;
    }
    .history-num {
        display: flex;
        align-items: center;
        cursor: pointer;
        color: #036B64;
        .num-icon {
            margin-left: 5px;
        }
    }
  }
  </style>
  