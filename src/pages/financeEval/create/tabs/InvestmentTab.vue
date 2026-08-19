<!--
  投资设置 Tab
  路径: src/pages/financeEval/create/tabs/InvestmentTab.vue
-->
<template>
  <a-form
    ref="formRef"
    :model="form"
    :rules="rules"
    layout="horizontal"
    :label-col="{ style: 'width:120px; text-align:right' }"
    :wrapper-col="{ style: 'flex:1' }"
    class="wfe-form"
  >
    <a-form-item label="长期贷款利率" name="longTermLoanRate">
      <div class="input-unit-wrap">
        <a-input-number
          v-model:value="form.longTermLoanRate"
          placeholder="请输入"
          :min="0"
          :max="20"
          :precision="2"
          class="uni-input"
          style="width:100%"
        />
        <span class="unit-inner">%</span>
      </div>
    </a-form-item>

    <a-form-item label="短期贷款利率" name="shortTermLoanRate">
      <div class="input-unit-wrap">
        <a-input-number
          v-model:value="form.shortTermLoanRate"
          placeholder="请输入"
          :min="0"
          :max="20"
          :precision="2"
          class="uni-input"
          style="width:100%"
        />
        <span class="unit-inner">%</span>
      </div>
    </a-form-item>

    <a-form-item name="capitalRatio">
      <template #label><span>资本金占动态<br />投资比例</span></template>
      <div class="input-unit-wrap">
        <a-input-number
          v-model:value="form.capitalRatio"
          placeholder="请输入"
          :min="20"
          :max="100"
          :precision="2"
          class="uni-input"
          style="width:100%"
        />
        <span class="unit-inner">%</span>
      </div>
    </a-form-item>

    <a-form-item name="workingCapitalPerKW">
      <template #label><span>流动资金单位<br />千瓦指标</span></template>
      <div class="input-unit-wrap">
        <a-input-number
          v-model:value="form.workingCapitalPerKW"
          placeholder="请输入"
          :min="0"
          :max="100"
          :precision="2"
          class="uni-input"
          style="width:100%"
        />
        <span class="unit-inner">元/kW</span>
      </div>
    </a-form-item>

    <a-form-item name="ownWorkingCapitalRatio">
      <template #label><span>自有流动资金<br />比例</span></template>
      <div class="input-unit-wrap">
        <a-input-number
          v-model:value="form.ownWorkingCapitalRatio"
          placeholder="请输入"
          :min="0"
          :max="100"
          :precision="2"
          class="uni-input"
          style="width:100%"
        />
        <span class="unit-inner">%</span>
      </div>
    </a-form-item>

    <a-form-item label="还贷期限" name="loanRepaymentPeriod">
      <div class="input-unit-wrap">
        <a-input-number
          v-model:value="form.loanRepaymentPeriod"
          placeholder="请输入"
          :min="1"
          :max="20"
          :precision="0"
          class="uni-input"
          style="width:100%"
        />
        <span class="unit-inner">年</span>
      </div>
    </a-form-item>

    <!-- ── 单位造价(动态)投资：必填，范围 1~99999 ── -->
    <a-form-item name="unitCostDynamic">
      <template #label><span>单位造价(动态)<br />投资</span></template>
      <div class="input-unit-wrap">
        <a-input-number
          v-model:value="form.unitCostDynamic"
          placeholder="请输入"
          :min="1"
          :max="99999"
          :precision="2"
          class="uni-input"
          style="width:100%"
        />
        <span class="unit-inner">万元</span>
      </div>
    </a-form-item>

    <!-- ── 可抵扣税金：必填，范围 1~999999999 ── -->
    <a-form-item label="可抵扣税金" name="deductibleTax">
      <div class="input-unit-wrap">
        <a-input-number
          v-model:value="form.deductibleTax"
          placeholder="请输入"
          :min="1"
          :max="999999999"
          :precision="2"
          class="uni-input"
          style="width:100%"
        />
        <span class="unit-inner">万元</span>
      </div>
    </a-form-item>
  </a-form>
</template>

<script setup>
import { ref, watch, nextTick, onMounted } from 'vue'

const props = defineProps({
  modelValue: { type: Object, required: true },
})
const emit = defineEmits(['update:modelValue'])

const form = ref({
  ...props.modelValue,
  loanRepaymentPeriod: props.modelValue?.loanRepaymentPeriod ?? 15,
  workingCapitalPerKW: props.modelValue?.workingCapitalPerKW ?? 20,
})
const formRef = ref(null)

let syncing = false

watch(form, v => {
  if (syncing) return
  emit('update:modelValue', { ...v })
}, { deep: true })

watch(() => props.modelValue, v => {
  syncing = true
  form.value = {
    ...v,
    loanRepaymentPeriod: v?.loanRepaymentPeriod ?? 15,
    workingCapitalPerKW: v?.workingCapitalPerKW ?? 20,
  }
  nextTick(() => { syncing = false })
}, { deep: true })

onMounted(() => {
  if (form.value.loanRepaymentPeriod == null) form.value.loanRepaymentPeriod = 15
  if (form.value.workingCapitalPerKW == null) form.value.workingCapitalPerKW = 20
})

// ── 非必填 + 范围校验 ──
const rangeOptional = (min, max, msg) => ({
  validator: (_, v) => {
    if (v == null || v === '') return Promise.resolve()
    if (v < min || v > max) return Promise.reject(msg)
    return Promise.resolve()
  },
  trigger: 'blur',
})

// ── 必填 + 范围校验 ──
const rangeRequired = (min, max, msg) => ({
  required: true,
  validator: (_, v) => {
    if (v == null || v === '') return Promise.reject(msg)
    if (v < min || v > max) return Promise.reject(`须在 ${min} ~ ${max} 之间`)
    return Promise.resolve()
  },
  trigger: 'blur',
})

const rules = {
  longTermLoanRate: [rangeOptional(0, 20, '须在 0 ~ 20 之间')],
  shortTermLoanRate: [rangeOptional(0, 20, '须在 0 ~ 20 之间')],
  capitalRatio: [rangeOptional(20, 100, '须在 20 ~ 100 之间')],
  workingCapitalPerKW: [rangeOptional(0, 100, '须在 0 ~ 100 之间')],
  loanRepaymentPeriod: [rangeOptional(1, 20, '须在 1 ~ 20 之间')],
  ownWorkingCapitalRatio: [{ required: true, message: '请输入自有流动资金比例', trigger: 'blur' }],
  // ── 单位造价(动态)投资：必填，1~99999 ──
  unitCostDynamic: [rangeRequired(1, 99999, '请输入单位造价(动态)投资')],
  // ── 可抵扣税金：必填，1~999999999 ──
  deductibleTax: [rangeRequired(1, 999999999, '请输入可抵扣税金')],
}

defineExpose({ validate: () => formRef.value?.validate() })
</script>

<style scoped>
.wfe-form { max-width: 600px; margin: 0 auto; padding: 8px 0; }

:deep(.ant-form-item) { margin-bottom: 20px; }

:deep(.uni-input.ant-input-number) {
  height: 36px;
  line-height: 36px;
}
:deep(.uni-input.ant-input-number .ant-input-number-input) {
  height: 34px;
  line-height: 34px;
  padding-right: 52px;
}

.input-unit-wrap {
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
}
.input-unit-wrap :deep(.ant-input-number) {
  width: 100%;
}
.unit-inner {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #bbb;
  font-size: 13px;
  pointer-events: none;
  user-select: none;
  z-index: 1;
  white-space: nowrap;
}
</style>