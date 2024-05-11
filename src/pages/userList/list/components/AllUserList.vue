<template>
    <div class="user-list">
      <user-list-search-bar  ref="userListRef" @handleSearch="handleSearch" @resetSearch="resetSearch" />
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
            <div class="status-tag has-bind-icon"   v-if="record.deviceBind">{{ record.deviceBind }}</div>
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
                <span class="operation-btn-item" @click.stop="setPackage(record)">套餐设置</span>
                <span class="operation-btn-item" @click.stop="stopService(record)" v-if="record.isStopUse == 0">停用服务</span>
                <span class="operation-btn-item" @click.stop="startService(record)" v-if="record.isStopUse == 1">启用服务</span>
                <DropDownList class="operation-btn-item">
                    <template #dropDownContent>
                        <ul class="operation-btn-more">
                            <li class="operation-btn-more-li"  @click.stop="bindDevice(record)">设备绑定</li>
                            <li class="operation-btn-more-li"  @click.stop="resetPassword(record)">重置密码</li>
                            <li class="operation-btn-more-li"  v-if="record.isFreeze == 0" @click.stop="stopAccount(record)">冻结账号</li>
                            <li class="operation-btn-more-li"  v-if="record.isFreeze == 1" @click.stop="unStopAccount(record)">解冻账号</li>
                        </ul>
                    </template>
                </DropDownList>
            </div>
        </template>
    </table-list>
    <tips-modal :showForm="true"  tipType="danger" class="tip-content-modal" :okText="okText"  :openTipsModal.sync="openTipsModal" @handleChangeFileModal="handleOperationModal" :width="'490px'">
       <template #customTitle>{{ tipTitle }}</template>
       <template #contentBody>
            <div class="tuning-tip">
                <iconpark-icon name="jinggao" size="18" class="success"></iconpark-icon>
                <span class="tuning-tip-title">{{ contentTitle }}</span>
            </div>
       </template>
    </tips-modal>
    <!-- 设备绑定 -->
    <tips-modal
        :width="'490px'"
        tipType="success" 
        class="tip-content-modal" 
        :okText="'保存'"  
        :openTipsModal.sync="openTipsManageModal" 
        @handleChangeFileModal="handleBindDeviceModal" >
       <template #customTitle>{{ tipOtherTitle }}</template>
       <template #contentBody>
            <a-form
                :colon="false"
                class="bind-form"
                ref="bindDeviceFormRef"
                :model="bindDeviceformState"
                :labelCol="labelCol"
                labelAlign="left"
            >
                <a-form-item
                    label="选择客户"
                    name="customer"
                    >
                    <div class="name-detail">
                        <p>{{ bindDeviceformState.companyName }}</p>
                        <p>账号：{{ bindDeviceformState.companyCode }}</p>
                    </div>
                    <div class="name-tip" v-if="bindDeviceformState.operationType =='add'">当前主体无绑定设备</div>
                    <div class="name-tip has-bind-clor" v-else>当前主体已绑定设备</div>
                </a-form-item>
                <a-form-item
                    label="操作类型"
                    >
                    <div class="operation-type">
                        <p>{{ bindDeviceformState.operationType =='add'?'初次绑定':'更换设备' }}</p>
                    </div>
                </a-form-item>
                <a-form-item
                    label="选择设备"
                    name="ukeyId"
                    :rules="[{ required: true, trigger: 'blur',validator: validateUkeyId}]"
                    >
                    <a-select
                        v-model:value="bindDeviceformState.ukeyId"
                        style="width: 358px"
                        @change="changeDevice"
                        placeholder="请选择设备"
                        >
                        <a-select-option :value="item.pubKey" v-for="(item, index ) in deviceList" :key="index"  :channel="item">{{ item.label }}</a-select-option>
                    </a-select>
                </a-form-item>
                <a-form-item
                    label="原因"
                    name="reason"
                    >
                        <a-textarea
                            style="width: 358px"
                            :auto-size="{ minRows: 2, maxRows: 5 }"
                            v-model:value="bindDeviceformState.reason"
                            placeholder="请输入原因"
                        />
                </a-form-item>
            </a-form>
        </template>
    </tips-modal>
    <!-- 管理员设置 -->
    <tips-modal 
        tipType="success" 
        class="tip-content-modal" 
        :okText="'保存'" 
        :openTipsModal.sync="openManageSetModal"
        @handleChangeFileModal="handleManageModal" 
        :width="'490px'"
    >
       <template #customTitle>{{ tipMangeTitle }}</template>
       <template #contentBody>
            <a-form
                :colon="false"
                class="manage-form"
                ref="manageFormRef"
                :model="manageformState"
                :labelCol="labelCol"
                labelAlign="left"
            >
            <a-form-item
                label="当前客户"
                name="customer"
                >
                <div class="name-detail manage-detail">
                    <p>{{ manageformState.customer }}</p>
                    <p>账号：{{ manageformState.account }}</p>
                </div>
            </a-form-item>
            <a-form-item
                label="姓名"
                name="name"
                :rules="[{ required: true, message: '请输入管理员姓名', trigger: 'blur'}]"
                >
                <a-input v-model:value="manageformState.name" placeholder="请输入管理员姓名" />
            </a-form-item>
            <a-form-item
                label="手机号码"
                name="tel"
                :rules="[{ required: true, trigger: 'change',validator: validatePhone,}]"
                >
                <a-input v-model:value="manageformState.tel" :maxlength=11 placeholder="请输入管理员手机号码" />
            </a-form-item>
            <a-form-item
                label="原因"
                name="reason"
                >
                    <a-textarea
                        :auto-size="{ minRows: 2, maxRows: 5 }"
                        v-model:value="manageformState.reason"
                        placeholder="请输入原因"
                    />
            </a-form-item>
            </a-form>
        </template>
    </tips-modal>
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
  import dayjs from 'dayjs';
  import {useRouter} from "vue-router";
  import  {getCompanyPage,resetCompanyPassword,stopCompanyStatus,stopCompanyFreeze,getCompanyDevice,getDeviceIsBind,companyBindDevice} from '@/api/modules/user'
  import {COMPANY_TYPE_OPTIONS,COMPANY_LEVEL_OPTIONS,PACKAGE_TYPE_OPTIONS,USE_TYPE_OPTIONS} from '../../user'
    const props = defineProps({
        activeKey: {
            type: Number,
            default: 1
        }
    })
  // 校验
    const validateUkeyId = (rule, value, callback) => {
        if (!value) {
            return Promise.reject('请选择设备');
        } else {
            if(!bindDeviceformState.value.isBind){
                console.log('bindDeviceformState.value.isBind',bindDeviceformState.value.isBind)
                return Promise.reject('该设备已绑定其他账号，请重新选择');
            }else{
                return Promise.resolve();
            }
        }
    };
    const router = useRouter();
    const userListRef = ref({})
    const dataList = ref([])
    const page= ref({
        pageNo: 1,
        pageSize: 10,
        total: 10000
    })
    watch(()=>props.activeKey,(val,oldVal)=> {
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
        console.log(page,'请求是数据',val);
        let data = {
            ...val,
            createStartTime: val.dateTime ? val.dateTime[0] : '',
            createEndTime: val.dateTime ? val.dateTime[1] : '',
            areaCode: val.areaCode[val.areaCode.length - 1],
            page: page.value.pageNo,
            pageSize: page.value.pageSize,
            isFreeze: props.activeKey == -1? '': props.activeKey
        }
        data.dateTime = undefined
        console.log('aaaaa',data);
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
            // console.log('获取数据',res.data);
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
    const tipOtherTitle = ref('')

    // 获取弹窗的内容
    const handleOperationModal = (val)=> {
        // 调用不同的接口
        funArray[currentClickData.value.type](val)
        openTipsModal.value = !openTipsModal.value;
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
    // 套餐设置
    const setPackage = (file) => {
        console.log('套餐设置',file);
        router.push({
            path: '/user/addPackage'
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
                message.success('启用服务成功')
                getTableData(userListRef.value.searchKey)
            }
        }catch(err) {
            console.log(err);
        }
    }
    // 设备绑定
    const bindDevice = (file) => {
        bindDeviceformState.value.companyCode = file.companyCode
        bindDeviceformState.value.companyName = file.companyName
        bindDeviceformState.value.companyId = file.companyId
        tipOtherTitle.value = '绑定设备'
        openTipsManageModal.value = !openTipsManageModal.value;
        console.log('设备绑定',file);
        getCompanyDeviceResult({companyId:file.companyId})
    }
    const bindDeviceFormRef = ref(null)
    // 绑定设备表单
    const bindDeviceformState =ref({
        companyId:'',
        companyName:'',
        companyCode:'',
        operationType:'add',
        isBind:false,
        ukeyId:null,
        pubKey:null,
        reason:'',
    })
    const labelCol = {
        style: {
            width: '70px',
            marginRight: '6px',
        },
    };
    const deviceList = ref([
        {
            value:'1',
            label:'设备1',
            pubKey:'12313'
        },
        {
            value:'2',
            label:'设备2',
            pubKey:'123132'
        },
        {
            value:'3',
            label:'设备3',
            pubKey:'44444'
        }
    ])
    // 获取绑定设备数据
    const handleBindDeviceModal = (val)=> {
        if(val) {
            bindDeviceFormRef.value.validateFields().then(()=> {
                companyBindDeviceSubmit()
                console.log('检验成功',bindDeviceformState.value);
            }).catch((error)=> {
                console.log('错误',error);
                return
            })
        }else {
            openTipsManageModal.value = !openTipsManageModal.value;
            bindDeviceFormRef.value.resetFields()
        }
        console.log('获取绑定设备的',val);
        
    }
    //重置密码 
    const resetPassword = (file) => {
        currentClickData.value = {...file}
        currentClickData.value.type='resetPassword'
        okText.value = '确认重置'
        tipTitle.value = '重置密码提示'
        contentTitle.value = '确定重置该客户的密码么，重置成功后密码会以短信方式发送到该账号管理员'
        openTipsModal.value = !openTipsModal.value;
    }
    // 提交重置密码
    const submitResetPassword = async(val) => {
        let data = {
            reason:val.formState.adjustingEarning,
            attachmentList: val.formState.annex,
            companyId: currentClickData.value.companyId,
        }
        try {
            const res = await resetCompanyPassword(data)
            if(res.code == 200) {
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
                message.success('账户解冻成功')
                getTableData(userListRef.value.searchKey)
            }
        }catch(err) {
            console.log(err);
        }
    }
    // 管理员设置
    const openManageSetModal = ref(false)
    // 管理员表单
    const manageFormRef = ref(null)
    const tipMangeTitle ='管理员设置'
    const manageformState = ref({
        customer:'中国大唐集团有限公司',
        account:'AC456789678',
        name:'',
        tel:'',
        reason:'',

    })
    const validatePhone = (rule, value) => { 
        if(!value)return  Promise.reject('请输入管理员手机号码');
        const reg = /^((13[0-9])|(14[5|7])|(15([0-3]|[5-9]))|(16[6])|(17[0,5-6])|(18[0-9])|(19[8|9]))\d{8}$/; // 正则表达式，校验手机号          
        if (!reg.test(value)) {
           return Promise.reject('请输入正确的手机号');  
        }
        return Promise.resolve();  
    };
    // 提交管理设置
    const submitManageSet = () => {
        openManageSetModal.value = !openManageSetModal.value;
        manageFormRef.value.resetFields()
        console.log('提交管理设置',manageformState.value);
    }
    // 校验数据
    const handleManageModal = (val)=> {
        if(val) {
            manageFormRef.value.validateFields().then(()=> {
                submitManageSet()
                console.log('检验成功',manageformState.value);
            }).catch((error)=> {
                console.log('错误',error);
            })
        }else {
            manageFormRef.value.resetFields()
            openManageSetModal.value = !openManageSetModal.value;
        }
        console.log('管理员设置',val);
        
    }
    // 查询绑定设备
    const getCompanyDeviceResult = async(id) => {
        try {
            const res = await getCompanyDevice(id)
            if(res.code == 200) {
                bindDeviceformState.value.operationType = res.data.ukeyId ? 'update' : 'add' 
                bindDeviceformState.value.ukeyId = res.data.ukeyId
                bindDeviceformState.value.pubKey = res.data.pubKey
            }
        }catch(err) {
            console.log(err);
        }
    }
    // 选择的设备进行校验是否被绑定
    const changeDevice = (val,options) => {
        bindDeviceformState.value.pubKey =  options.channel.value
        getDeviceIDIsBind(val)
    }
    // 查询设备是否被绑定
    const getDeviceIDIsBind = async(id) => {
        try {
            const res = await getDeviceIsBind({ukey_id:id})
            if(res.code == 200) {
                bindDeviceformState.value.isBind = res.data
                bindDeviceFormRef.value.validateFields(['ukeyId'])
            }
        }catch(err) {
            console.log(err);
        }
    }
    // 客户添加绑定设备
    const companyBindDeviceSubmit = async ()=> {
        let data = {
            companyId: bindDeviceformState.value.companyId,
            pubKey: bindDeviceformState.value.pubKey,
            type: bindDeviceformState.value.operationType ==='update'? 2 : 1,
            ukeyId: bindDeviceformState.value.ukeyId,
            reason: bindDeviceformState.value.reason,
        }
        try {
            const res = await companyBindDevice(data)
            if(res.code == 200) {
                bindDeviceFormRef.value.resetFields()
                openTipsManageModal.value = !openTipsManageModal.value;
                message.success('绑定设备成功')
            }
        }catch(err) {
            console.log(err);
        }
    }
    // 根据传入的key与数据源，筛选出对应的数据
    const filterData = (key, data) => {
        let result  = data.filter(item => item.value == key)
        return  result.length > 0 ?result[0].label : '--'
    }
    onBeforeMount(() => {
    });
    onMounted(() => {
        getTableData(userListRef.value.searchKey)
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
  