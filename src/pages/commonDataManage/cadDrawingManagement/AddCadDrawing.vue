<template>
  <div class="add-cad">
    <div class="add-power-right-content">
      <h4 class="content-title">
        <img src="@/assets/img/user/detail-title.png" alt="" />
        项目基本信息
      </h4>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
/**
* 路由实例
*/
const router = useRouter();
const data = reactive({})
onBeforeMount(() => {
  //console.log('2.组件挂载页面之前执行----onBeforeMount')
})
onMounted(() => {
  //console.log('3.-组件挂载到页面之后执行-------onMounted')
})
watchEffect(() => {
})

</script>
<style scoped lang='scss'>
.add-cad {
  background-color: #fff;
  padding: 24px 0 24px 24px;
  display: flex;

  .add-power-right-content {
    .content-title {
      color: #3d435d;
      display: flex;
      align-items: center;
      margin: 24px 0 20px 0;

      img {
        height: 14px;
        margin-right: 8px;
      }

      button {
        margin-left: auto;
        display: flex;
        align-items: center;

        iconpark-icon {
          margin-right: 5px;
        }
      }
    }

    .require-item {
      span {
        &::before {
          display: inline-block;
          margin-inline-end: 4px;
          color: #ff4d4f;
          font-size: 14px;
          font-family: SimSun, sans-serif;
          line-height: 1;
          content: '*';
        }
      }
    }

    .self-label {
      font-size: 14px;
      color: #5c6170;
      line-height: 12px;

      &::before {
        display: inline-block;
        margin-inline-end: 4px;
        color: #ff4d4f;
        font-size: 14px;
        font-family: SimSun, sans-serif;
        line-height: 1;
        content: '*';
      }
    }

    .cing-thickness-content {
      margin-bottom: 0;
    }

    .cing-thickness {
      display: flex;
      align-items: flex-start;

      .left-input {}

      .middle-break {
        width: 22px;
        height: 30px;
        font-size: 14px;
        line-height: 30px;
        text-align: center;
        font-weight: bold;
        background: #fff;
        margin: 0 16px;

      }
    }

    .right-input {
      :deep(.ant-input-number) {
        border-right: none;

        &:hover {
          border-right: 1px solid #17786e;
        }
      }

      :deep(.ant-input-number-group-addon) {
        background-color: #fff;
      }

      :deep(.ant-input-number-focused) {
        border-right: 1px solid #17786e;
      }

      :deep(.ant-input-number-status-error:not(.ant-input-number-disabled):not(.ant-input-number-borderless).ant-input-number) {
        border-right: 1px solid #ff4d4f;
      }
    }
  }
}
</style>