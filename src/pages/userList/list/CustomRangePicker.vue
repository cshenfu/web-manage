
<template>
  <div ref="pickerRef" class="custom-range-picker" @click.stop>
    <div
      class="range-input"
      :class="{ 'is-open': isOpen }"
      @click="togglePanel"
    >
      <div class="range-input-item" @click.stop="openPanel('start')">
        <input
          readonly
          :value="startDate"
          placeholder="开始日期"
          aria-label="开始日期"
        />
      </div>

      <span class="range-separator">
        <svg viewBox="0 0 1024 1024" aria-hidden="true">
          <path
            d="M873.1 596.2l-164-208A32 32 0 00684 376h-64.8c-6.7 0-10.4 7.7-6.3 13l144.3 183H152c-4.4 0-8 3.6-8 8v60c0 4.4 3.6 8 8 8h695.9c26.8 0 41.7-30.8 25.2-51.8z"
            fill="currentColor"
          />
        </svg>
      </span>

      <div class="range-input-item" @click.stop="openPanel('end')">
        <input
          readonly
          :value="endDate"
          placeholder="结束日期"
          aria-label="结束日期"
        />
      </div>

      <button
        v-if="startDate || endDate"
        class="clear-button"
        type="button"
        title="清空日期"
        @click.stop="clearValue"
      >
        ×
      </button>

      <span class="calendar-icon" @click.stop="togglePanel">
        <svg viewBox="0 0 1024 1024" aria-hidden="true">
          <path
            d="M880 184H712v-64c0-4.4-3.6-8-8-8h-56c-4.4 0-8 3.6-8 8v64H384v-64c0-4.4-3.6-8-8-8h-56c-4.4 0-8 3.6-8 8v64H144c-17.7 0-32 14.3-32 32v664c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V216c0-17.7-14.3-32-32-32zm-40 656H184V460h656v380zM184 392V256h128v48c0 4.4 3.6 8 8 8h56c4.4 0 8-3.6 8-8v-48h256v48c0 4.4 3.6 8 8 8h56c4.4 0 8-3.6 8-8v-48h128v136H184z"
            fill="currentColor"
          />
        </svg>
      </span>
    </div>

    <Teleport to="body">
      <div
        v-if="isOpen"
        ref="panelRef"
        class="custom-range-dropdown"
        :style="panelStyle"
        @mousedown.stop
        @click.stop
      >
        <div class="calendar-panels">
          <div
            v-for="(month, monthIndex) in calendarMonths"
            :key="monthIndex"
            class="calendar-panel"
          >
            <div class="calendar-header">
              <button
                v-if="monthIndex === 0"
                type="button"
                class="month-arrow"
                @click="changeMonth(-1)"
              >
                ‹
              </button>

              <span class="month-title">
                {{ month.format('YYYY年M月') }}
              </span>

              <button
                v-if="monthIndex === 1"
                type="button"
                class="month-arrow"
                @click="changeMonth(1)"
              >
                ›
              </button>
            </div>

            <div class="calendar-weekdays">
              <span v-for="day in weekdays" :key="day">
                {{ day }}
              </span>
            </div>

            <div class="calendar-days">
              <button
                v-for="date in getMonthCells(monthIndex)"
                :key="date.format('YYYY-MM-DD')"
                type="button"
                class="calendar-day"
                :class="getDateClass(date, monthIndex)"
                :disabled="isDisabled(date)"
                @click="selectDate(date)"
                @mouseenter="hoverDate = date.format('YYYY-MM-DD')"
              >
                <span>{{ date.date() }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import {
  ref,
  computed,
  watch,
  nextTick,
  onMounted,
  onBeforeUnmount
} from 'vue';

import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';

dayjs.locale('zh-cn');

const props = defineProps({
  value: {
    type: Array,
    default: () => []
  },
  disabledDate: {
    type: Function,
    default: null
  }
});

const emit = defineEmits([
  'update:value',
  'change',
  'calendarChange',
  'openChange'
]);

const pickerRef = ref(null);
const panelRef = ref(null);

const isOpen = ref(false);
const selecting = ref('start');

const startDate = ref('');
const endDate = ref('');

const visibleMonth = ref(dayjs().startOf('month'));
const hoverDate = ref('');

const panelStyle = ref({
  position: 'fixed',
  top: '0px',
  left: '0px',
  zIndex: 3000
});

const weekdays = ['一', '二', '三', '四', '五', '六', '日'];

const calendarMonths = computed(() => [
  visibleMonth.value,
  visibleMonth.value.add(1, 'month')
]);

watch(
  () => props.value,
  (value) => {
    startDate.value = value?.[0] || '';
    endDate.value = value?.[1] || '';

    if (startDate.value) {
      visibleMonth.value = dayjs(startDate.value).startOf('month');
    }
  },
  { immediate: true, deep: true }
);

const getMonthCells = (monthIndex) => {
  const month = calendarMonths.value[monthIndex];

  const firstDay = month.startOf('month').startOf('week');

  return Array.from({ length: 42 }, (_, index) =>
    firstDay.add(index, 'day')
  );
};

const isDisabled = (date) => {
  if (!props.disabledDate) return false;

  return !!props.disabledDate(date);
};

const getDateClass = (date, monthIndex) => {
  const dateString = date.format('YYYY-MM-DD');
  const currentMonth = calendarMonths.value[monthIndex];

  const classes = [];

  if (date.month() !== currentMonth.month()) {
    classes.push('other-month');
  }

  if (dateString === startDate.value) {
    classes.push('range-start', 'selected');
  }

  if (dateString === endDate.value) {
    classes.push('range-end', 'selected');
  }

  if (
    startDate.value &&
    endDate.value &&
    dateString > startDate.value &&
    dateString < endDate.value
  ) {
    classes.push('in-range');
  }

  if (
    startDate.value &&
    !endDate.value &&
    selecting.value === 'end' &&
    hoverDate.value &&
    hoverDate.value >= startDate.value &&
    dateString > startDate.value &&
    dateString <= hoverDate.value
  ) {
    classes.push('in-range', 'hover-range');
  }

  if (
    startDate.value &&
    !endDate.value &&
    selecting.value === 'end' &&
    hoverDate.value &&
    hoverDate.value < startDate.value &&
    dateString >= hoverDate.value &&
    dateString < startDate.value
  ) {
    classes.push('in-range', 'hover-range');
  }

  if (dateString === dayjs().format('YYYY-MM-DD')) {
    classes.push('today');
  }

  return classes;
};

const updatePanelPosition = () => {
  if (!pickerRef.value) return;

  const rect = pickerRef.value.getBoundingClientRect();

  const panelWidth = Math.min(568, window.innerWidth - 24);
  const panelHeight = 340;

  let left = rect.left;
  let top = rect.bottom + 6;

  if (left + panelWidth > window.innerWidth - 12) {
    left = window.innerWidth - panelWidth - 12;
  }

  if (left < 12) left = 12;

  if (top + panelHeight > window.innerHeight - 12) {
    top = rect.top - panelHeight - 6;
  }

  if (top < 12) top = 12;

  panelStyle.value = {
    position: 'fixed',
    top: `${top}px`,
    left: `${left}px`,
    zIndex: 3000,
    width: `${panelWidth}px`
  };
};

const openPanel = async (field = 'start') => {
  if (!isOpen.value) {
    selecting.value = field;

    if (startDate.value) {
      visibleMonth.value = dayjs(startDate.value).startOf('month');
    } else {
      visibleMonth.value = dayjs().startOf('month');
    }

    isOpen.value = true;
    emit('openChange', true);

    await nextTick();
    updatePanelPosition();
  } else {
    selecting.value = field;
  }
};

const togglePanel = () => {
  if (isOpen.value) {
    closePanel();
  } else {
    openPanel('start');
  }
};

const closePanel = () => {
  if (!isOpen.value) return;

  isOpen.value = false;
  hoverDate.value = '';
  emit('openChange', false);
};

const changeMonth = (offset) => {
  visibleMonth.value = visibleMonth.value.add(offset, 'month');
};

const selectDate = (date) => {
  if (isDisabled(date)) return;

  const selected = date.format('YYYY-MM-DD');

  if (!startDate.value || endDate.value || selecting.value === 'start') {
    startDate.value = selected;
    endDate.value = '';
    selecting.value = 'end';
    hoverDate.value = '';

    emitCalendarChange();
    return;
  }

  if (selected < startDate.value) {
    startDate.value = selected;
    endDate.value = '';
    selecting.value = 'end';

    emitCalendarChange();
    return;
  }

  endDate.value = selected;

  const result = [startDate.value, endDate.value];

  emit('update:value', result);

  const dateObjects = [
    dayjs(startDate.value),
    dayjs(endDate.value)
  ];

  emit('calendarChange', dateObjects, result);
  emit('change', dateObjects, result);

  closePanel();
};

const emitCalendarChange = () => {
  const result = [
    startDate.value ? dayjs(startDate.value) : null,
    endDate.value ? dayjs(endDate.value) : null
  ];

  emit('calendarChange', result, [
    startDate.value || '',
    endDate.value || ''
  ]);
};

const clearValue = () => {
  startDate.value = '';
  endDate.value = '';

  emit('update:value', []);
  emit('calendarChange', [], []);
  emit('change', [], []);

  closePanel();
};

const handleOutsideClick = (event) => {
  const target = event.target;

  if (
    pickerRef.value?.contains(target) ||
    panelRef.value?.contains(target)
  ) {
    return;
  }

  closePanel();
};

const handleResize = () => {
  if (isOpen.value) updatePanelPosition();
};

const handleKeydown = (event) => {
  if (event.key === 'Escape') closePanel();
};

onMounted(() => {
  document.addEventListener('pointerdown', handleOutsideClick);
  document.addEventListener('keydown', handleKeydown);
  window.addEventListener('resize', handleResize);
  window.addEventListener('scroll', handleResize, true);
});

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', handleOutsideClick);
  document.removeEventListener('keydown', handleKeydown);
  window.removeEventListener('resize', handleResize);
  window.removeEventListener('scroll', handleResize, true);
});
</script>

<style scoped lang="scss">
.custom-range-picker {
  width: 100%;
  position: relative;
  box-sizing: border-box;
  font-family:
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    Roboto,
    "Helvetica Neue",
    Arial,
    "Microsoft YaHei",
    sans-serif;
}

.range-input {
  width: 100%;
  height: 29px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  padding: 4px 11px;
  background: #fff;
  border: 1px solid #d9d9d9;
  border-radius: 6px;
  color: rgba(0, 0, 0, 0.88);
  font-size: 12px;
  line-height: 12px;
  cursor: pointer;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:hover,
  &.is-open {
    border-color: #036b64;
  }

  &.is-open {
    box-shadow: 0 0 0 2px rgba(3, 107, 100, 0.08);
  }
}

.range-input-item {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;

  input {
    width: 100%;
    min-width: 0;
    height: 19px;
    padding: 0;
    border: 0;
    outline: none;
    background: transparent;
    color: rgba(0, 0, 0, 0.88);
    font-family:
      "Microsoft YaHei",
      sans-serif,
      "Helvetica Neue",
      Helvetica,
      Arial;
    font-size: 12px;
    line-height: 19px;
    cursor: pointer;

    &::placeholder {
      color: rgba(0, 0, 0, 0.25);
    }
  }
}

.range-separator {
  width: 32px;
  height: 16px;
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 8px;
  box-sizing: content-box;
  color: rgba(0, 0, 0, 0.25);

  svg {
    width: 16px;
    height: 16px;
  }
}

.calendar-icon {
  width: 12px;
  height: 12px;
  margin-left: 4px;
  flex: none;
  color: rgba(0, 0, 0, 0.25);
  cursor: pointer;

  svg {
    display: block;
    width: 12px;
    height: 12px;
  }
}

.clear-button {
  width: 16px;
  height: 16px;
  padding: 0;
  margin-right: 4px;
  border: 0;
  background: transparent;
  color: rgba(0, 0, 0, 0.25);
  font-size: 17px;
  line-height: 14px;
  cursor: pointer;

  &:hover {
    color: rgba(0, 0, 0, 0.6);
  }
}

:global(.custom-range-dropdown) {
  box-sizing: border-box;
  padding: 8px;
  background: #fff;
  border-radius: 8px;
  box-shadow:
    0 6px 16px rgba(0, 0, 0, 0.08),
    0 3px 6px -4px rgba(0, 0, 0, 0.12),
    0 9px 28px 8px rgba(0, 0, 0, 0.05);
  color: rgba(0, 0, 0, 0.88);
  font-size: 14px;
}

.calendar-panels {
  display: flex;
  width: 100%;
  gap: 8px;
}

.calendar-panel {
  flex: 1;
  min-width: 0;
}

.calendar-header {
  height: 40px;
  padding: 0 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #f0f0f0;
}

.month-title {
  font-size: 14px;
  font-weight: 500;
}

.month-arrow {
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: rgba(0, 0, 0, 0.45);
  font-size: 22px;
  line-height: 24px;
  cursor: pointer;

  &:hover {
    color: #036b64;
    background: #f5f5f5;
  }
}

.calendar-weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  height: 36px;
  align-items: center;
  text-align: center;
  color: rgba(0, 0, 0, 0.45);
  font-size: 12px;
}

.calendar-days {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  grid-template-rows: repeat(6, 32px);
}

.calendar-day {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 0;
  height: 32px;
  padding: 4px 0;
  border: 0;
  background: transparent;
  color: rgba(0, 0, 0, 0.88);
  font-size: 14px;
  cursor: pointer;
  transition: background 0.15s;

  span {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    border-radius: 4px;
  }

  &:hover:not(:disabled):not(.selected) {
    span {
      background: #f0f5f4;
    }
  }

  &.other-month {
    color: rgba(0, 0, 0, 0.25);
  }

  &.today:not(.selected) {
    span {
      border: 1px solid #036b64;
    }
  }

  &.in-range {
    background: #e6f4f2;
  }

  &.range-start,
  &.range-end {
    background: #e6f4f2;

    span {
      color: #fff;
      background: #036b64;
    }
  }

  &.range-start {
    border-radius: 4px 0 0 4px;
  }

  &.range-end {
    border-radius: 0 4px 4px 0;
  }

  &.range-start.range-end {
    border-radius: 4px;
  }

  &:disabled {
    color: rgba(0, 0, 0, 0.25);
    background: transparent;
    cursor: not-allowed;

    span {
      background: transparent;
    }
  }
}

@media (max-width: 600px) {
  :global(.custom-range-dropdown) {
    padding: 6px;
  }

  .calendar-panels {
    gap: 2px;
  }

  .calendar-day {
    font-size: 12px;
  }
}
</style>
