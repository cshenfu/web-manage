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
    <a-form-item label="折旧方式" name="method">
      <div class="method-display">
        {{ form.method || '直线折旧法' }}
      </div>
    </a-form-item>

    <a-form-item label="折旧年限" name="depreciationYears">
      <div class="input-unit-wrap">
        <a-input-number
          v-model:value="form.depreciationYears"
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

    <a-form-item label="残值率" name="residualRate">
      <div class="input-unit-wrap">
        <a-input-number
          v-model:value="form.residualRate"
          placeholder="请输入"
          :min="0"
          :max="5"
          :precision="2"
          class="uni-input"
          style="width:100%"
        />
        <span class="unit-inner">%</span>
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
  method: '直线折旧法',
  depreciationYears: props.modelValue?.depreciationYears ?? 20,
  residualRate: props.modelValue?.residualRate ?? 5,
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
    method: '直线折旧法',
    depreciationYears: v?.depreciationYears ?? 20,
    residualRate: v?.residualRate ?? 5,
  }
  nextTick(() => { syncing = false })
}, { deep: true })

// 非必填但带范围校验的辅助函数
const rangeOptional = (min, max, msg) => ({
  validator: (_, v) => {
    if (v == null || v === '') return Promise.resolve()
    if (v < min || v > max) return Promise.reject(msg)
    return Promise.resolve()
  },
  trigger: 'blur',
})

const rules = {
  method: [],
  depreciationYears: [rangeOptional(1, 20, '须在 1 ~ 20 之间')],
  residualRate: [rangeOptional(0, 5, '须在 0 ~ 5 之间')],
}

defineExpose({ validate: () => formRef.value?.validate() })
</script>

<style scoped>
.wfe-form { max-width: 600px; margin: 0 auto; padding: 8px 0; }

:deep(.ant-form-item) { margin-bottom: 20px; }

/* ── 折旧方式展示 ──────────────────────────────────────── */
.method-display {
  display: flex;
  align-items: center;
  height: 36px;
  padding: 0 12px;
  background: #f5f5f5;
  border-radius: 6px;
  color: #333;
  width: 100%;
  border: 1px solid #d9d9d9;
  cursor: not-allowed;
}

/* ── 统一输入框高度 ─────────────────────────────────────── */
:deep(.uni-input.ant-input-number) {
  height: 36px;
  line-height: 36px;
}
:deep(.uni-input.ant-input-number .ant-input-number-input) {
  height: 34px;
  line-height: 34px;
  padding-right: 38px;
}

/* ── 单位内置输入框 ─────────────────────────────────────── */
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
}
</style>