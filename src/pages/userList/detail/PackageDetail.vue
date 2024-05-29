<template>
  <div class="my-package">
    <template v-if="isHasBuy">
      <ul class="my-package-tab">
        <li :class="tabIndex == 1 ? 'tab-active' : ''" @click="chooseTab(1)">一键式风电科研</li>
        <li :class="tabIndex == 2 ? 'tab-active' : ''" @click="chooseTab(2)">风电厂项目建议书</li>
        <li :class="tabIndex == 3 ? 'tab-active' : ''" @click="chooseTab(3)">风电厂资源评价</li>
      </ul>
      <div class="package-content">
        <iconpark-icon name="fuwucishu" class="fuwu-cishu"></iconpark-icon>
        <span class="package-content-total">总次数：{{ packageInfo.totalNum }}</span>
        <span class="package-content-surplus">剩余次数：{{ packageInfo.residueNum }}</span>
      </div>
      <div class="package-history">
        <ul class="project-tabs-ul">
          <li class="project-tabs-li" @click="choosePackageTabs(1)" :class="activeKey == 1 ? 'active' : ''">开通记录</li>
          <li class="project-tabs-li" @click="choosePackageTabs(2)" :class="activeKey == 2 ? 'active' : ''">使用记录</li>
        </ul>
      </div>
      <package-list :packageType="tabIndex" :activeKey="activeKey"></package-list>
    </template>
    <div class="empty-content" v-if="!isHasBuy">
      <img src="@/assets/img/empty.png" alt="">
      <div class="empty-content-memo">您所在公司暂未开通任何服务可联系平台客服进行开通</div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import PackageList from './components/PackageList.vue';
import {packageDetail} from '@/api/modules/package';

/**
* 路由对象
*/
const route = useRoute();
const isHasBuy=ref(true)
const tabIndex = ref(1);
const chooseTab = (index) => {
  tabIndex.value = index;
  getPackageDetail();
}
const activeKey = ref(1);
const choosePackageTabs = (index) => {
  activeKey.value = index;
}

const packageInfo = ref({
  totalNum: 0,
  residueNum: 0
})
// 获取套餐详情
const getPackageDetail = () => {
  packageDetail({
    companyId: JSON.parse(sessionStorage.getItem('companyDetail'))['companyId'],
    itemType: tabIndex.value
  }).then(res => {
    console.log(res);
    if (res.code == 200) {
      packageInfo.value = {
        totalNum: res.data ? res.data.totalNum : 0,
        residueNum: res.data ? res.data.residueNum : 0
      }
    }
  })
}
/**
* 路由实例
*/
const router = useRouter();
onBeforeMount(() => {
  //console.log('2.组件挂载页面之前执行----onBeforeMount')
})
onMounted(() => {
  getPackageDetail()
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