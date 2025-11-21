<template>
    <div class="user-list">
      <user-list-search-bar ref="userListRef" @handleSearch="handleSearch" @resetSearch="resetSearch" />
      <table-list
          class="user-table"
          :loading="loading"
          :tableData="dataList" 
          :tableColumn="USER_TABLE_LIST_CLOUMN"
          :page="page"
          @getRowData="getRowData"
          @changePage="changePage"
      >
        <template #companyName="{record}">
            <a-popover overlay-class-name="name-popover-self">
                <template #content>
                    {{ record.companyName}}
                </template>
                <div class="ellipsis-text-name">{{ record.companyName}}</div>
            </a-popover>
        </template>
        <template #companyTypeName="{record}">
            <div class="status-tag" :class="record.companyType == 4 ? 'bind-icon': 'pending-icon'">{{ formatCompanyType[record.companyType] }}</div>
        </template>
        <template #isFreeze="{record}">
            <div v-if="record.isFreeze == 0" class="status-content">
                <div class="status-tag pending-icon">正常</div>
            </div>
            <div class="status-tag finish-icon" v-if="record.isFreeze ==1">已冻结</div>
           
        </template>
        <template #isStopUse="{record}">
            <div v-if="record.isStopUse == 0" class="status-content">
                <div class="status-tag pending-icon">正常</div>
            </div>
            <div class="status-tag stop-icon" v-if="record.isStopUse ==1">已停用</div>
           
        </template>
        <template #deviceBind="{record}">
            <div class="status-tag bind-icon" v-if="!record.deviceBind">待绑定</div>
            <div class="status-tag has-bind-icon" v-if="record.deviceBind">{{ record.deviceBind }}</div>
        </template>
        <template #accountManagerName="{record}">
            <p>{{ record.accountManagerName }}</p>
            <p>{{ record.accountManagerTel}}</p>
        </template>
        <template #packageInfo="{record}">
            <a-popover overlay-class-name="name-popover-self">
                <template #content>
                    {{ record.packageInfo}}
                </template>
                <div class="ellipsis-text-name">{{ record.packageInfo}}</div>
            </a-popover>
        </template>
        <template #operation="{record}">
            <div class="operation-btn">
                <span class="operation-btn-item" @click.stop="editFile(record)">编辑</span>
                <span class="operation-btn-item" @click.stop="setPackage(record)">服务设置</span>
                <span class="operation-btn-item" @click.stop="stopService(record)" v-if="record.isStopUse == 0">停用服务</span>
                <span class="operation-btn-item" @click.stop="startService(record)" v-if="record.isStopUse == 1">启用服务</span>
                <DropDownList class="operation-btn-item">
                    <template #dropDownContent>
                        <ul class="operation-btn-more">
                            <li class="operation-btn-more-li"  @click.stop="bindDevice(record)">设备绑定</li>
                            <li class="operation-btn-more-li"  @click.stop="resetPassword(record)">重置密码</li>
                            <li class="operation-btn-more-li"  @click.stop="viewPassword(record)">查看密码</li>

                            <li class="operation-btn-more-li"  v-if="record.isFreeze == 0" @click.stop="stopAccount(record)">冻结账号</li>
                            <li class="operation-btn-more-li"  v-if="record.isFreeze == 1" @click.stop="unStopAccount(record)">解冻账号</li>
                        </ul>
                    </template>
                </DropDownList>
            </div>
        </template>
    </table-list>
    <!--账号状态、服务状态、重置密码  -->
   <service-status-modal 
        v-if="openTipsModal"
        :openTipsModal="openTipsModal"
        :tipTitle="tipTitle"
        :okText="okText"
        :contentTitle="contentTitle"
        @getModalData="getModalData">
    </service-status-modal>
    <!-- 设备绑定 -->
    <bind-device-modal v-if="openTipsManageModal" v-model:openTipsManageModal='openTipsManageModal' :selectData="bindDeviceformState"></bind-device-modal>

    </div>
  </template>
  
  <script setup>
  import { ref, reactive, onActivated, onBeforeMount, onMounted, watch, computed, onUnmounted, createVNode } from 'vue';
  import UserListSearchBar from './UserListSearchBar.vue';
  import TableList from '../../../../components/tableList/TableList.vue';
  import DropDownList from '../../../../components/tableList/components/DropDownList.vue';
  import BindDeviceModal from './BindDeviceModal.vue';
  import ServiceStatusModal from './ServiceStatusModal.vue';
  import TipsModal from './TipsModal.vue';
  import {USER_TABLE_LIST_CLOUMN} from '../../user'
  import { message, Modal  } from 'ant-design-vue';
  import dayjs from 'dayjs';
  import {useRouter} from "vue-router";
  import  {getCompanyPage,resetCompanyPassword,stopCompanyStatus,stopCompanyFreeze} from '@/api/modules/user'
  import {COMPANY_TYPE_OPTIONS,COMPANY_LEVEL_OPTIONS,PACKAGE_TYPE_OPTIONS,USE_TYPE_OPTIONS,filterData} from '../../user'
  import { copyClipBoard } from '@/utils/copyClipBoard';
    const props = defineProps({
        activeKey: {
            type: Number,
            default: 1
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
    const funArray = {
        'stopService':(val)=> submitStopService(val),
        'startService':(val)=> submitStartService(val),
        'resetPassword':(val)=> submitResetPassword(val),
        'stopAccount':(val)=> submitStopAccount(val),
        'unStopAccount':(val)=> submitUnstopAccount(val),
    }

    const formatCompanyType = {
        1: '国企',
        2: '央企',
        3: '民企',
        4: '个人'
    }
    // 按钮操作
    const currentClickData = ref({});
    // 搜索
    const handleSearch = (val) => {
        page.value.pageNo = 1;
        getTableData(val)
    }
    // 重置
    const resetSearch = (val) => {
        page.value.pageSize = 10;
        handleSearch(val);
    }
    // 获取表格数据
    const getTableData = async(val) => {
        let data = {
            ...val,
            createStartTime: val.dateTime ? val.dateTime[0] : '',
            createEndTime: val.dateTime ? val.dateTime[1] : '',
            areaCode: val.areaCode?val.areaCode[val.areaCode.length - 1] :'',
            pageNo: page.value.pageNo,
            pageSize: page.value.pageSize,
        }
        if(props.activeKey !== -1) {
            data.isFreeze = props.activeKey
        }
        data.dateTime = undefined
        let res = await getCompanyPage(data)
        if(res.code == 200) {
            dataList.value = res.data?.list.map((item,index)=> {
               return {
                    ...item,
                    'companyTypeName':filterData(item.companyType,COMPANY_TYPE_OPTIONS),
                    'useTypeName':filterData(item.useType,USE_TYPE_OPTIONS),
                    'companyLevelName':filterData(item.companyLevel,COMPANY_LEVEL_OPTIONS),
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
     // 表格
     const getRowData = (row) =>{
        console.log('点击行',row);
        router.push({
            path: '/user/userDetail',
            query: {
                id: row.companyId
            }
        })
    }
    // 获取页面分页
    const changePage =(val)=>{
        page.value.pageNo = val.page;
        page.value.pageSize = val.pageSize;
        getTableData(userListRef.value.searchKey)
    }
    // 打开弹窗
    const openTipsModal = ref(false)
    const tipTitle = ref('')
    const contentTitle = ref('')
    const okText = ref('')
    const openTipsManageModal = ref(false)

    // 获取弹窗的内容
    const getModalData = (val)=> {
        console.log('获取弹窗的',val);
        if(!val){
            openTipsModal.value = !openTipsModal.value;
        }else{
            // 调用不同的接口
            funArray[currentClickData.value.type](val)
        }
       
        console.log('获取弹窗的',val.formState);
    }
    // 编辑文件
    const editFile = (row) => {
        // openManageSetModal.value = !openManageSetModal.value;
        console.log('编辑',row);
        router.push({
            path: '/user/add',
            query: {
                id: row.companyId
            }
        })
    }
    // 服务设置
    const setPackage = (data) => {
        console.log('服务设置',data);
        sessionStorage.setItem('companyDetail', JSON.stringify(data));
        router.push({
            path: '/user/addPackage',
            query: {
                id: data.companyId
            }
        })
    }
    // 停用服务
    const stopService = (file) => {
        currentClickData.value = {...file}
        currentClickData.value.type='stopService'
        okText.value = '确认停用'
        tipTitle.value = '停用提示'
        contentTitle.value = `确定停用【${file.companyName}】该账号么？停用后用户将无法使用创建报告功能`
        openTipsModal.value = !openTipsModal.value;
        console.log('停用服务',file);
    }
    // 提交停用服务数据
    const submitStopService = async(val) => {
        console.log(val,'提交停用服务数据',currentClickData.value);
        let data = {
            reason:val.formState.adjustingEarning,
            attachmentList: val.formState.annex,
            companyId: currentClickData.value.companyId,
            status: 1
        }
        try {
            let res = await stopCompanyFreeze(data)
            if(res.code == 200) {
                openTipsModal.value = !openTipsModal.value;
                message.success('停用服务成功')
                getTableData(userListRef.value.searchKey)
            }
        }catch(err) {
            console.log(err);
        }
    }
    // 启用服务
    const startService = (file) => {
        currentClickData.value = {...file}
        currentClickData.value.type='startService'
        okText.value = '确认启用'
        tipTitle.value = '启用提示'
        contentTitle.value = '确定启用该客户的账号么？'
        openTipsModal.value = !openTipsModal.value;
    }
    // 提交启用服务数据
    const submitStartService = async(val) => {
        let data = {
            reason:val.formState.adjustingEarning,
            attachmentList: val.formState.annex,
            companyId: currentClickData.value.companyId,
            status: 0
        }
        try {
            let res = await stopCompanyFreeze(data)
            if(res.code == 200) {
                openTipsModal.value = !openTipsModal.value;
                message.success('启用服务成功')
                getTableData(userListRef.value.searchKey)
            }
        }catch(err) {
            console.log(err);
        }
    }
    // 设备绑定
    const bindDevice = (file) => {
        bindDeviceformState.value= {...file}
        openTipsManageModal.value = !openTipsManageModal.value;
        console.log('设备绑定',file);
    }
    const bindDeviceFormRef = ref(null)
    // 绑定设备表单
    const bindDeviceformState =ref({})
    //重置密码 
    const resetPassword = (file) => {
        currentClickData.value = {...file}
        currentClickData.value.type='resetPassword'
        okText.value = '确认重置'
        tipTitle.value = '重置密码提示'
        contentTitle.value = '确定重置该客户的密码么，重置成功后密码会以短信方式发送到该账号管理员'
        openTipsModal.value = !openTipsModal.value;
    }
    // 查看密码
    const viewPassword = (record) => {
        // 请求接口获取到明文密码
        Modal.confirm({
            title: '客户密码',
            okText: '复制',
            content: createVNode('div', {
            style: 'margin: 8px 0',
            }, `${record.password}`),
            onOk() {
                copyClipBoard(record.password);
            },
            onCancel() {
                console.log('Cancel');
            }
        });
    }
    // 提交重置密码
    const submitResetPassword = async(val) => {
        let data = {
            reason:val.formState.adjustingEarning,
            attachmentList: val.formState.annex,
            companyId: currentClickData.value.companyId,
            status: currentClickData.value.isFreeze
        }
        try {
            const res = await resetCompanyPassword(data)
            if(res.code == 200) {
                openTipsModal.value = !openTipsModal.value;
                message.success('重置密码成功')
            }
        }catch(err) {}
    }
    // 冻结账户
    const stopAccount = (file) => {
        currentClickData.value = {...file}
        currentClickData.value.type='stopAccount'
        okText.value = '确认冻结'
        tipTitle.value = '冻结提示'
        contentTitle.value = `确定冻结【${file.companyName}】该账号么？冻结后用户将无法登录系统`
        openTipsModal.value = !openTipsModal.value;
    }
    // 提交冻结账户
    const submitStopAccount = async(val) => {
        let data = {
            reason:val.formState.adjustingEarning,
            attachmentList: val.formState.annex,
            companyId: currentClickData.value.companyId,
            status: 1
        }
        try {
            let res = await stopCompanyStatus(data)
            if(res.code == 200) {
                openTipsModal.value = !openTipsModal.value;
                message.success('账户冻结成功')
                getTableData(userListRef.value.searchKey)
            }
        }catch(err) {
            console.log(err);
        }
    }
    // 解冻账号
    const unStopAccount = (file) => {
        currentClickData.value = {...file}
        currentClickData.value.type='unStopAccount'
        okText.value = '确认解冻'
        tipTitle.value = '解冻提示'
        contentTitle.value = '确定解冻该客户的账号么？'
        openTipsModal.value = !openTipsModal.value;
    }
    // 提交解冻账号
    const submitUnstopAccount = async(val) => {
        console.log('提交解冻账号',currentClickData.value);
        let data = {
            reason:val.formState.adjustingEarning,
            attachmentList: val.formState.annex,
            companyId: currentClickData.value.companyId,
            status: 0
        }
        try {
            let res = await stopCompanyStatus(data)
            if(res.code == 200) {
                openTipsModal.value = !openTipsModal.value;
                message.success('账户解冻成功')
                getTableData(userListRef.value.searchKey)
            }
        }catch(err) {
            console.log(err);
        }
    }
    onBeforeMount(() => {
        sessionStorage.setItem('obsPath', 'company/user/');
    });
    onMounted(() => {
        getTableData(userListRef.value.searchKey)
    });
    onActivated(() => {
        getTableData(userListRef.value.searchKey)
        console.log('用户列表onActivated');
        
    })
    onUnmounted(() => {
        sessionStorage.removeItem('obsPath');
    });
  </script>
  <style scoped lang='scss'>
  .user-table{
    margin-top: 0;
  }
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
        background: #FEF1DF;
        border-radius: 4px;
        padding-right: 26px;
        .success {
            color: #FE830F;
            margin:0 9px 0 12px;
        }
        .tuning-tip-title {
            font-size: 14px;
            color: #21263F;
            line-height: 20px;
        }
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
    .name-detail {
        width: 358px;
        background: #FFFFFF;
        border-radius: 4px;
        padding: 5px 12px;
        border: 1px solid #D2D5E1;
        p{
            font-size: 12px;
            color: #363B4D;
            line-height: 20px;
        }
    }
    .name-tip {
        font-size: 12px;
        color: #7C8294;
        line-height: 12px;
        margin-top: 8px;
    }
    .has-bind-clor {
        color: #036B64;
    }
    .operation-type {
        font-size: 12px;
        color: #363B4D;
        line-height: 12px;
    }
    .manage-detail {
       border: none;
    }
  }
  // 文本溢出显示省略号
@mixin ellipsisText($size:3) { 
  overflow: hidden;  
  display: -webkit-box;  
  -webkit-line-clamp: $size;  
  -webkit-box-orient: vertical;  
  text-overflow: ellipsis;  
}
  .ellipsis-text-name{
    cursor: pointer;
    @include ellipsisText(3);  
}
  </style>
  