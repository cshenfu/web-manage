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
          @changePage="changePage"
      >
        <template #value2="record">
            <a-popover overlay-class-name="name-popover-self">
                <template #content>
                    {{ record.value2 }}
                </template>
                <div class="ellipsis-text-name">{{ record.value2 }}</div>
            </a-popover>
        </template>
        <template #value4="record">
            <div v-if="record.value4 ==1" class="status-content">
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
                <span class="operation-btn-item" @click.stop="stopService(record)" v-if="record.status !== 1">停用服务</span>
                <span class="operation-btn-item" @click.stop="startService(record)" v-if="record.status == 1">启用服务</span>
                <DropDownList class="operation-btn-item">
                    <template #dropDownContent>
                        <ul class="operation-btn-more">
                            <li class="operation-btn-more-li"  @click.stop="bindDevice(record)">设备绑定</li>
                            <li class="operation-btn-more-li"  @click.stop="resetPassword(record)">重置密码</li>
                            <li class="operation-btn-more-li"  @click.stop="freezeAccount(record)">冻结账号</li>
                            <li class="operation-btn-more-li"  @click.stop="unfreezeAccount(record)">解冻账号</li>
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
                        <p>{{ bindDeviceformState.customer }}</p>
                        <p>账号：{{ bindDeviceformState.account }}</p>
                    </div>
                    <div class="name-tip">当前主体无绑定设备</div>
                    <div class="name-tip has-bind-clor">当前主体已绑定设备</div>
                </a-form-item>
                <a-form-item
                    label="操作类型"
                    name="operationType"
                    >
                    <div class="operation-type">
                        <p>{{ bindDeviceformState.operationType=='1'?'初次绑定':'更换设备' }}</p>
                    </div>
                </a-form-item>
                <a-form-item
                    label="选择设备"
                    name="deviceName"
                    :rules="[{ required: true, message: '请选择设备', trigger: 'blur'}]"
                    >
                    <a-select
                        v-model:value="bindDeviceformState.deviceName"
                        style="width: 358px"
                        >
                        <a-select-option :value="item.value" v-for="(item, index ) in deviceList" :key="index">{{ item.label }}</a-select-option>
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
    <tips-modal tipType="success" class="tip-content-modal" :okText="'保存'"  :openTipsModal.sync="openManageSetModal" @handleChangeFileModal="handleManageModal" :width="'490px'">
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
            status:1,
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
    const funArray = {
        'stopService':(val)=> submitStopService(val),
        'startService':(val)=> submitStartService(val),
        'resetPassword':(val)=> submitResetPassword(val),
        'freezeAccount':(val)=> submitFreezeAccount(val),
        'unfreezeAccount':(val)=> submitUnfreezeAccount(val),
    }
    // 按钮操作
    const currentClickData = ref({});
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
     // 表格
     const getRowData = (row) =>{
        console.log('点击行',row);
        router.push({
            path: '/user/userDetail',
            query: {
                id: row.id
            }
        })
    }
    // 获取页面分页
    const changePage =(val)=>{
        page.value.current = val.page;
        page.value.size = val.pageSize;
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
    const editFile = (file) => {
        openManageSetModal.value = !openManageSetModal.value;
        console.log('编辑',file);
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
        contentTitle.value = '确定停用【公司主体名称】该账号么？停用后用户将无法使用创建报告功能'
        openTipsModal.value = !openTipsModal.value;
        console.log('停用服务',file);
    }
    // 提交停用服务数据
    const submitStopService = (val) => {
        console.log(val,'提交停用服务数据',currentClickData.value);
    }
    // 启用服务
    const startService = (file) => {
        currentClickData.value = {...file}
        currentClickData.value.type='startService'
        okText.value = '确认启用'
        tipTitle.value = '启用提示'
        contentTitle.value = '确定启用该客户的账号么？'
        openTipsModal.value = !openTipsModal.value;
        console.log('启用服务',file);
    }
    // 提交启用服务数据
    const submitStartService = () => {
        console.log('提交启用服务数据',currentClickData.value);
    }
    // 设备绑定
    const bindDevice = (file) => {
        currentClickData.value = {...file}
        tipOtherTitle.value = '绑定设备'
        openTipsManageModal.value = !openTipsManageModal.value;
        console.log('设备绑定',file);
    }
    // 提交设备绑定数据
    const submitBindDevice = () => {
        openTipsManageModal.value = !openTipsManageModal.value;
        console.log('提交设备绑定数据',currentClickData.value);
    }
    const bindDeviceFormRef = ref(null)
    // 绑定设备表单
    const bindDeviceformState =ref({
        customer:'中国大唐集团有限公司',
        account:'AC456789678',
        operationType:'1',
        deviceName:'',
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
            label:'设备1'
        },
        {
            value:'2',
            label:'设备2'
        },
        {
            value:'3',
            label:'设备3'
        }
    ])
    // 获取绑定设备数据
    const handleBindDeviceModal = (val)=> {
        if(val) {
            bindDeviceFormRef.value.validateFields().then(()=> {
                submitBindDevice()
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
        console.log('重置密码',file);
    }
    // 提交重置密码
    const submitResetPassword = () => {
        console.log('提交重置密码',currentClickData.value);
    }
    // 冻结账户
    const freezeAccount = (file) => {
        currentClickData.value = {...file}
        currentClickData.value.type='freezeAccount'
        okText.value = '确认冻结'
        tipTitle.value = '冻结提示'
        contentTitle.value = '确定冻结【公司主体名称】该账号么？冻结后用户将无法登录系统'
        openTipsModal.value = !openTipsModal.value;
        console.log('冻结账户',file);
    }
    // 提交冻结账户
    const submitFreezeAccount = () => {
        console.log('提交冻结账户',currentClickData.value);
    }
    // 解冻账号
    const unfreezeAccount = (file) => {
        currentClickData.value = {...file}
        currentClickData.value.type='unfreezeAccount'
        okText.value = '确认解冻'
        tipTitle.value = '解冻提示'
        contentTitle.value = '确定解冻该客户的账号么'
        openTipsModal.value = !openTipsModal.value;
        console.log('解冻账号',file);
    }
    // 提交解冻账号
    const submitUnfreezeAccount = () => {
        console.log('提交解冻账号',currentClickData.value);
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
    onBeforeMount(() => {
        //console.log('2.组件挂载页面之前执行----onBeforeMount')
    });
    onMounted(() => {
        //console.log('3.-组件挂载到页面之后执行-------onMounted')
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
  