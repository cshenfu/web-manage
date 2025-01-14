<template>
  <div class="my-package">
    <template v-if="isHasBuy">
      <!-- Todo -->
      <ul class="my-package-tab">
        <li v-for="(item,index) in tabLists" :key="index"  :class="tabIndex == item.itemType? 'tab-active' : ''" @click="chooseTab(item.itemType)">{{item.itemName}}</li>
      </ul>
      <div class="package-content">
        <iconpark-icon name="fuwucishu" class="fuwu-cishu"></iconpark-icon>
        <span class="package-content-total">总次数：{{ infoData.totalNum }}</span>
        <span class="package-content-surplus">剩余次数：{{ infoData.residueNum }}</span>
      </div>
      <div class="package-history">
        <ul class="project-tabs-ul">
          <li class="project-tabs-li" @click="choosePackageTabs(1)" :class="activeKey == 1 ? 'active' : ''">开通记录</li>
          <li class="project-tabs-li" @click="choosePackageTabs(2)" :class="activeKey == 2 ? 'active' : ''">使用记录</li>
        </ul>
      </div>
      <package-list :activeKey="activeKey" :itemType="tabIndex"></package-list>
    </template>
    <!-- <div class="empty-content" v-if="!isHasBuy">
      <img src="@/assets/img/empty.png" alt="">
      <div class="empty-content-memo">您所在公司暂未开通任何服务可联系平台客服进行开通</div>
    </div> -->
  </div>
</template>

<script setup>
import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import PackageList from './components/PackageList.vue';
import {getCompanyServiceDetail} from "@/api/modules/user"
import {packageList} from '@/api/modules/package'
import { SERVICE_TYPE_OPTIONS} from '../user'
const ALL_PACAKAGE_DATA = [
  {
    name:'一键风电可研',
    value:1,
  },
  {
    name:'AI找风资源',
    value:2,
  },
  {
    name:'项目建议书',
    value:3,
  }
]
const tabLists = ref([])
const route = useRoute();
const isHasBuy=ref(true)
const tabIndex = ref(1);
const chooseTab = (index) => {
  tabIndex.value = index;
  initData()
}
const activeKey = ref(1);
const choosePackageTabs = (index) => {
  activeKey.value = index;
}
/**
* 路由实例
*/
const router = useRouter();
const infoData = ref({
  totalNum:0,
  residueNum:0
})
// 所有的服务数据
const allDataFn = async()=> {
  try {
    let res = await packageList(route.query.companyId)
    if(res.data&& res.data.length) {
      // let data = []
      // res.data.forEach(item => {
      //   data.push(item.itemType)
      // })
      // tabLists.value = SERVICE_TYPE_OPTIONS.filter(m => data.includes(m.value));
      tabLists.value = res.data;
      // tabIndex.value = tabLists.value[0]['itemType']
      tabIndex.value = Number(route.query.itemType) || tabLists.value[0]['itemType']
    }else{
      tabLists.value = []
      tabIndex.value= 0
    }
  } catch (error) {
    
  }
}
const initData = async()=> {
  let data = {
    companyId: route.query.companyId,
    itemType: tabIndex.value
  }
  try {
    let res = await getCompanyServiceDetail(data)
    if(res.data) {
      infoData.value = res.data
    }else{
      infoData.value.totalNum =0;
      infoData.value.residueNum =0;
    }
  }catch(err) {
    console.log('获取详情失败',err);
    
  }
}
onBeforeMount(async() => {
  await allDataFn()
  initData()
})
onMounted(() => {
  //console.log('3.-组件挂载到页面之后执行-------onMounted')
})
watchEffect(() => {
})


</script>
<style scoped lang='scss'>
.my-package {
  width: 100%;
  box-sizing: border-box;
  background: #FFFFFF;
  box-shadow: 0px 0px 6px 6px rgba(235, 235, 235, 0.1);
  padding: 24px 0;

  .my-package-tab {
    display: flex;
    margin: 0 24px 25px 30px;

    li {
      text-align: center;
      padding: 12px 0;
      cursor: pointer;
      color: #363B4D;
      font-size: 16px;
      font-weight: 500;
      margin-right: 24px;

      &:last-child {
        margin-right: 0;
      }

      &.tab-active {
        height: 38px;
        line-height: 38px;
        padding: 0 24px;
        background: #036B64;
        border-radius: 4px;
        color: #fff;
      }
    }
  }

  .package-content {
    display: flex;
    align-items: center;
    justify-content:flex-start;
    height: 40px;
    background: #E5F0EF;
    margin: 0 24px 0 30px;
    border-radius: 4px;
    padding-left: 16px;
    span {
      line-height: 40px;
      margin-right: 30px;
      font-weight: bold;
      font-size: 14px;
      color: #363B4D;
      text-align: left;
      font-style: normal;
    }
    .fuwu-cishu {
      margin-right: 8px
    }
  }

  .package-history {
    width: 100%;
    box-sizing: border-box;
    margin-top: 22px;
    padding: 0 24px 0 30px;
    border-bottom: 1px solid #E8EBF6;

    .project-tabs-ul {
      display: flex;

      .project-tabs-li {
        font-size: 14px;
        color: #363B4D;
        line-height: 18px;
        cursor: pointer;

        &:hover {
          color: #036b64;
          font-weight: 600;
        }

        &::after {
          content: '';
          display: block;
          height: 5px;
          background: transparent;
          border-radius: 2px;
          margin-top: 12px;
        }

        &:first-child {
          margin-right: 36px;
        }
      }

      .active {
        color: #036b64;
        font-weight: 600;

        &::after {
          background: #036b64;
          animation: fadeIn 0.3s ease-in-out;
        }
      }
    }
  }
  .empty-content {
    width: 100%;
    height: calc(100vh - 50px);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    img {
      width: 113px;
      height: 120px;
    }
    .empty-content-memo {
      width: 210px;
      font-size: 14px;
      color: #7C8294;
      line-height: 24px;
      margin-top: 20px;
    }
  }
}
</style>