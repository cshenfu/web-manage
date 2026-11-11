<!--  -->
<template>
    <div class="add-package-header">
        <div v-if="detailInfo">
            <h2>{{ detailInfo.companyName }}</h2>
            <h4>
                <span
                    >用户账号：<i>{{ detailInfo.companyAccount }}</i></span
                >
                <span class="acount-tag">正常</span>
            </h4>
            <h6>
                <span class="classify">{{ companyType[detailInfo.companyType] }}</span>
                <span class="type">{{ companyLevel[detailInfo.companyLevel] }}</span>
            </h6>
        </div>
        <div v-if="packageInfo.length">
            <a-row>
                <a-col :span="6" v-for="packageItem, packageIndex in packageInfo">
                    <div class="package-item">
                        <header>{{packageIndex + 1}}、{{ packageItem.itemName }}</header>
                        <p>
                            <span class="tag-span" :class="packageItem.isTry ? '' : 'tag-span-orange'">{{ packageItem.isTry ? '试用服务' : ' 按次付费' }}</span>
                            <span style="white-space: nowrap;">余 {{ packageItem.residueNum || 0 }}</span>
                        </p>
                        <p>
                           套餐期限：{{ dayjs(packageItem.startTime).format('YYYY-MM-DD') }}~{{
                                dayjs(packageItem.endTime).format('YYYY-MM-DD')
                            }}
                        </p>
                        <p
                            class="package-state"
                            :style="{ color: packageItem.isValid ? '#036b64' : '#ff4d4f' }"
                            v-html="packageItem.isValid ? '当前服务生效中' : '当前服务失效'"
                        ></p>
                    </div>
                    
                </a-col>
            </a-row>
            <!-- <p v-for="packageItem in packageInfo">
                <template v-if="packageItem">
                    <span>{{ packageItem.itemName }}</span>
                    <span>{{ packageItem.isTry ? '试用服务' : ' 按次付费' }}</span>
                    <span>
                        （{{ dayjs(packageItem.startTime).format('YYYY-MM-DD') }}~{{
                            dayjs(packageItem.endTime).format('YYYY-MM-DD')
                        }}）
                    </span>
                    <span>余{{ packageItem.residueNum || 0 }}</span>
                    <span
                        class="package-state"
                        :style="{ color: packageItem.isValid ? 'green' : 'red' }"
                        v-html="packageItem.isValid ? '当前服务生效中' : '当前服务失效'"
                    ></span>
                </template>
            </p> -->
        </div>
        <div v-else style="font-size: 16px; color: #999"> 当前无任何服务信息 </div>
        <!-- <a-button @click="goBack">返回</a-button> -->
    </div>
    <div class="add-package-content">
        <h4 class="content-title">
            <img src="../../../assets/img/user/detail-title.png" alt="" />
            新增服务
        </h4>
        <a-form
            ref="formRef"
            name="advanced_search"
            class="ant-advanced-search-form"
            layout="vertical"
            :model="formState"
            @finish="onFinish"
        >
            <a-form-item
                name="feature"
                label="包含功能"
                :rules="[{ required: true, message: '请选择服务包含功能' }]"
            >
                <div
                    v-for="(item, pIndex) in serviceListOptions"
                    :key="pIndex"
                    class="service-list-all"
                >
                    <p class="first-label">{{ item.label }}</p>
                    <p v-for="(m, index) in item.children" :key="index" class="service-list">
                        <span>{{ m.label }}</span>
                        <a-form-item-rest>
                            <a-checkbox-group
                                class="service-list-checkbox"
                                v-model:value="formState.allFeature[m.value]"
                                name="checkboxgroup"
                                :options="m.children"
                                @change="(e) => getFeatureValue(e, m.label)"
                            />
                        </a-form-item-rest>
                    </p>
                </div>
                <!-- <a-checkbox-group
                    v-model:value="formState.feature"
                    name="checkboxgroup"
                    @change="getFeatureValue"
                /> -->
            </a-form-item>
            <a-row :gutter="64">
                <a-col :span="12">
                    <a-form-item
                        name="packageType"
                        label="服务类型"
                        :rules="[{ required: true, message: '请选择服务类型' }]"
                    >
                        <a-select
                            ref="select"
                            placeholder="请选择服务类型"
                            :getPopupContainer="(trigger) => trigger.parentNode"
                            v-model:value="formState.packageType"
                            style="width: 100%"
                            @change="changePackageType"
                        >
                            <a-select-option
                                v-for="option in packageTypeOptions"
                                :value="option['value']"
                                :disabled="option['disabled']"
                                >{{ option['label'] }}</a-select-option
                            >
                        </a-select>
                    </a-form-item>
                </a-col>
                <a-col :span="12">
                    <a-form-item
                        name="rangeDate"
                        label="服务期限"
                        :rules="[{ required: true, message: '请选择服务期限' }]"
                    >
                        <a-range-picker
                            format="YYYY-MM-DD"
                            valueFormat="YYYY-MM-DD"
                            :locale="locale"
                            style="width: 100%"
                            :disabled-date="disabledDate"
                            v-model:value="formState.rangeDate"
                            :open="datePickerOpen"
                            @openChange="handleDatePickerOpen"
                            @calendarChange="handleCalendarChange"
                            @change="handleDateChange"
                        />
                    </a-form-item>
                </a-col>
            </a-row>

            <a-form-item
                v-if="formState.packageType == 4"
                name="packageCount"
                label="服务次数"
                :rules="[{ required: true, message: '请输入服务次数' }]"
            >
                <a-input-number
                    :controls="false"
                    style="width: 100%"
                    placeholder="请输入"
                    v-model:value="formState.packageCount"
                >
                    <template #addonAfter>次</template>
                </a-input-number>
            </a-form-item>
            <div class="form-item-title" v-if="formState.feature.length">购买信息 </div>
            <div
                class="form-item-list"
                v-if="formState.feature.length"
                v-for="(item, itemIndex) in formState.feature || []"
            >
                <a-row>
                    <a-col :span="6">
                        <a-form-item
                            style="margin-left: 180px; margin-right: 70px"
                            :name="['companyContactList', itemIndex, 'count']"
                            :label="itemIndex == 0 ? '' : ''"
                            :rules="[{ required: true, trigger: 'blur', message: '请输入' }]"
                        >
                            <span class="custom-form-item-title">
                                {{ featureOptionsLabel(item) }}</span
                            >
                            <a-input-number
                                :controls="false"
                                addon-after="次"
                                placeholder="请输入"
                                v-model:value="formState.companyContactList[itemIndex].count"
                            />
                        </a-form-item>
                    </a-col>
                    <a-col :span="3" style="margin-right: 20px">
                        <a-form-item
                            class="contact-tel"
                            :name="['companyContactList', itemIndex, 'price']"
                            :rules="[
                                {
                                    required: true,
                                    trigger: 'blur',
                                },
                            ]"
                            :label="itemIndex == 0 ? '' : ''"
                        >
                            <a-input-number
                                placeholder="请输入"
                                maxLength="11"
                                v-model:value="formState.companyContactList[itemIndex].price"
                                :controls="false"
                                addon-after="元"
                                :disabled="!!formState.companyContactList[itemIndex].isPresent"
                            />
                        </a-form-item>
                    </a-col>
                    <a-col>
                        <a-form-item
                            class="contact-isFree"
                            :name="['companyContactList', itemIndex, 'isPresent']"
                            :rules="[
                                {
                                    required: false,
                                },
                            ]"
                            :label="itemIndex == 0 ? '' : ''"
                        >
                            <a-checkbox
                                v-model:checked="formState.companyContactList[itemIndex].isPresent"
                                @change="changeFreeState(itemIndex)"
                                >赠送</a-checkbox
                            >
                        </a-form-item>
                    </a-col>
                </a-row>
            </div>
            <a-form-item style="" name="remark" label="说明备注">
                <a-textarea
                    v-model:value="formState.remark"
                    :rows="4"
                    placeholder="请输入备注信息"
                    :maxlength="200"
                />
            </a-form-item>
            <a-form-item name="remark" label="附件">
                <div class="upload-element-cont">
                    <UploadEle
                        v-model:defaultFiles="formState.file"
                        :fileTypes="'jpg,png,doc,docx,pdf,zip,rar'"
                        :fileSize="50"
                        :fileSizeMessage="'文件大小不得超过50M'"
                        :fileTypeMessage="'请选择正确文件类型'"
                        @upFileList="getUploadFile"
                    >
                        >
                        <template #tip>
                            <span>
                                资料支持格式为
                                JPG、PNG、doc、docx、pdf、zip、rar等类型上限1个，文件最大50M
                            </span>
                        </template>
                    </UploadEle>
                </div>
            </a-form-item>
            <a-row>
                <a-col :span="24" style="text-align: center">
                    <a-button class="handle-button" @click="resetForm"> 取消 </a-button>
                    <a-button class="handle-button" type="primary" html-type="submit"
                        >保存</a-button
                    >
                </a-col>
            </a-row>
        </a-form>
    </div>
    <tips-modal
        v-if="openTipsModal"
        :cancelKey="cancelKey"
        :tipType="modalType"
        class="tip-content-modal"
        :okText="okText"
        :openTipsModal.sync="openTipsModal"
        :width="modalUlData ? '800px' : '500px'"
        @handleChangeFileModal="handleChangeModal"
    >
        <template #customTitle>{{ modalTitleMsg }}</template>
        <template #contentBody>
            <p>{{ modalContMsg }}</p>
            <template v-if="modalUlData">
                <ul class="modal-package-ul">
                    <li>服务名称</li>
                    <li>原服务信息</li>
                    <li>输入服务信息</li>
                    <li>变更适配后</li>
                </ul>
                <ul class="modal-package-ul" v-for="(item, itemIndex) in formState.feature || []">
                    <li>
                        {{ featureOptionsLabel(item) }}
                    </li>
                    <li>
                        <template v-if="formatCurrentPackage(item)">
                            <p
                                >期限：{{ formatCurrentPackage(item)['rangeDateStart'] }}~{{
                                    formatCurrentPackage(item)['rangeDateEnd']
                                }}</p
                            >
                            <p>次数：{{ formatCurrentPackage(item)['count'] }}</p>
                        </template>
                        <template v-else> 无有效服务 </template>
                    </li>
                    <li>
                        <p>期限：{{ formState.rangeDate[0] }}~{{ formState.rangeDate[1] }}</p>
                        <p>次数：{{ formState.companyContactList[itemIndex]['count'] }}</p>
                    </li>
                    <li>
                        <p
                            >期限：
                            <template
                                v-if="
                                    formatCurrentPackage(item) &&
                                    formatCurrentPackage(item)['rangeDateEnd'] &&
                                    formatCurrentPackage(item)['rangeDateEnd'] >=
                                        dayjs().format('YYYY-MM-DD')
                                "
                            >
                                <template
                                    v-if="
                                        formatCurrentPackage(item)['rangeDateEnd'] &&
                                        formatCurrentPackage(item)['rangeDateStart'] >=
                                            dayjs().format('YYYY-MM-DD')
                                    "
                                >
                                    {{ formatCurrentPackage(item)['rangeDateStart'] }}
                                </template>
                                <template v-else>
                                    {{ dayjs().format('YYYY-MM-DD') }}
                                </template>
                            </template>
                            <template v-else> {{ formState.rangeDate[0] }} </template>~
                            <template
                                v-if="
                                    formatCurrentPackage(item) &&
                                    formatCurrentPackage(item)['rangeDateEnd'] &&
                                    formatCurrentPackage(item)['rangeDateEnd'] >=
                                        dayjs(formState.rangeDate[1]).format('YYYY-MM-DD')
                                "
                            >
                                {{ formatCurrentPackage(item)['rangeDateEnd'] }}
                            </template>
                            <template v-else>
                                {{ formState.rangeDate[1] }}
                            </template>
                        </p>
                        <p
                            >次数：
                            <template
                                v-if="
                                    formatCurrentPackage(item) &&
                                    formatCurrentPackage(item)['count']
                                "
                            >
                                <template
                                    v-if="
                                        formatCurrentPackage(item)['rangeDateEnd'] &&
                                        formatCurrentPackage(item)['rangeDateEnd'] >=
                                            dayjs().format('YYYY-MM-DD')
                                    "
                                >
                                    {{
                                        formState.companyContactList[itemIndex]['count'] * 1 +
                                        formatCurrentPackage(item)['count'] * 1
                                    }}
                                </template>
                                <template v-else>
                                    {{ formState.companyContactList[itemIndex]['count'] * 1 }}
                                </template>
                            </template>
                            <template v-else>
                                {{ formState.companyContactList[itemIndex]['count'] }}
                            </template>
                            （含上次结余
                            <template
                                v-if="
                                    formatCurrentPackage(item) &&
                                    formatCurrentPackage(item)['count']
                                "
                            >
                                {{
                                    formatCurrentPackage(item)['rangeDateEnd'] &&
                                    formatCurrentPackage(item)['rangeDateEnd'] >=
                                        dayjs().format('YYYY-MM-DD')
                                        ? formatCurrentPackage(item)['count']
                                        : 0
                                }}
                            </template>
                            <template v-else> 0 </template>
                            ）</p
                        >
                    </li>
                </ul>
            </template>
        </template>
    </tips-modal>
</template>
<style scoped lang="scss">
    @import './AddPackage.scss';
</style>

<script setup>
import {
    reactive,
    ref,
    onMounted,
    onBeforeUnmount,
    computed,
    watch,
    nextTick
} from 'vue';

import { useRouter, useRoute } from 'vue-router';
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
import { Modal, message } from 'ant-design-vue';
import locale from 'ant-design-vue/es/date-picker/locale/zh_CN';
import UploadEle from '@/components/upload/Upload.vue';
import TipsModal from './components/TipsModal.vue';

import {
    createPackage,
    packageComboCreate,
    packageDetail,
    packageList,
} from '@/api/modules/package';

import { ALL_SERVICE_TYPE_OPTIONS } from '@/assets/js/static';
import { memoize } from 'lodash';

dayjs.locale('zh-cn');

const router = useRouter();
const route = useRoute();

console.log('新增服务', route.query);

// ============================================================
// 一、页面基础数据
// ============================================================

const detailInfo = ref(null);
const packageInfo = ref([]);

const companyLevel = {
    1: '总公司',
    2: '二级公司',
    3: '三级公司',
    4: '四级公司',
};

const companyType = {
    1: '国企',
    2: '私企',
    3: '央企',
    4: '个人',
};

// ============================================================
// 二、包含功能常量
// ============================================================

const featureOptions = reactive([
    {
        label: '一键风电可研（集中式）',
        value: 1,
    },
    {
        label: '一键风电可研（分散式）',
        value: 4,
    },
    {
        label: '一键风电可研（基地项目）',
        value: 5,
    },
    {
        label: '风电场项目建议书',
        value: 3,
    },
    {
        label: 'AI找风资源',
        value: 2,
    },
    {
        label: '一键光伏可研',
        value: 10,
    },
    {
        label: '光伏项目建议书',
        value: 11,
    },
]);

const serviceListOptions = [...ALL_SERVICE_TYPE_OPTIONS];

// ============================================================
// 三、服务类型常量
// ============================================================

const packageTypeOptions = ref([
    {
        label: '按次付费',
        value: 2,
    },
    {
        label: '试用服务',
        value: 1,
    },
]);

// ============================================================
// 四、表单数据
// ============================================================

const formRef = ref();

const formState = ref({
    feature: [],
    companyContactList: [],
    allFeature: {},
});

// ============================================================
// 五、日期选择器控制及调试
// ============================================================

const datePickerOpen = ref(false);

// 调试开关
const RANGE_DEBUG = true;

const rangeDebugId = `RangePicker-${Date.now()}`;

let rangeDebugListeners = [];
let rangeDebugObserver = null;
let rangeDebugPicker = null;

const rangeDebugLog = (type, detail = {}) => {
    if (!RANGE_DEBUG) return;

    console.log(
        `%c[${rangeDebugId}] ${type}`,
        'color:#1677ff;font-weight:bold;',
        {
            time: Number(performance.now().toFixed(2)),
            dateValue: formState.value.rangeDate,
            activeElement: {
                tagName: document.activeElement?.tagName,
                id: document.activeElement?.id,
                className: document.activeElement?.className,
            },
            ...detail,
        }
    );
};

// 获取 DOM 元素信息
const getRangeTargetInfo = (target) => {
    if (!(target instanceof Element)) return null;

    return {
        tagName: target.tagName,
        id: target.id,
        className:
            typeof target.className === 'string'
                ? target.className
                : '',
        placeholder: target.getAttribute('placeholder'),
        readOnly: target.hasAttribute('readonly'),
        disabled: target.hasAttribute('disabled'),
    };
};

// 检查日期选择器当前 DOM 状态
const inspectRangePicker = (reason) => {
    const picker = document.querySelector('.ant-picker-range');
    const dropdown = document.querySelector('.ant-picker-dropdown');

    rangeDebugLog(`DOM 状态检查：${reason}`, {
        pickerExists: !!picker,
        pickerConnected: picker?.isConnected,
        pickerClass: picker?.className,

        inputs: picker
            ? [...picker.querySelectorAll('input')].map((input) => ({
                id: input.id,
                value: input.value,
                placeholder: input.placeholder,
                readOnly: input.readOnly,
                focused: input === document.activeElement,
            }))
            : [],

        dropdownExists: !!dropdown,
        dropdownConnected: dropdown?.isConnected,
        dropdownClass: dropdown?.className,
        dropdownStyle: dropdown?.getAttribute('style'),
    });
};

// 日期面板打开、关闭事件
const handleDatePickerOpen = (open) => {
    console.log('日期面板状态：', open);

    // 关键修正：受控模式必须同步 open 状态
    datePickerOpen.value = open;

    rangeDebugLog('Ant Design Vue openChange', {
        open,
        controlledOpenValue: datePickerOpen.value,
    });

    if (open === false) {
        console.group(
            '[RangePicker] 日期面板关闭调用栈'
        );

        console.trace('openChange(false)');

        console.groupEnd();

        inspectRangePicker('面板关闭时');
    }

    if (open === true) {
        inspectRangePicker('面板打开时');
    }
};

// 日期选择过程
const handleCalendarChange = (dates) => {
    console.log('日期选择过程：', dates);

    rangeDebugLog('calendarChange', {
        dates,
    });
};

// 日期最终选择结果
const handleDateChange = (dates, dateStrings) => {
    console.log('日期最终结果：', dates);
    console.log('日期字符串：', dateStrings);

    rangeDebugLog('change', {
        dates,
        dateStrings,
    });
};

// 当前日期之前不允许选择
const disabledDate = (current) => {
    return current &&
        current <= dayjs().subtract(1, 'day').endOf('day');
};

// 监听日期数据变化
const stopRangeDateDebug = watch(
    () => formState.value.rangeDate,
    (newValue, oldValue) => {
        rangeDebugLog('日期数据发生变化', {
            newValue,
            oldValue,
        });
    },
    {
        deep: true,
        flush: 'sync',
    }
);

// 浏览器事件监听
const rangeDebugEventTypes = [
    'pointerdown',
    'pointerup',
    'mousedown',
    'mouseup',
    'click',
    'focusin',
    'focusout',
    'change',
    'keydown',
];

// 安装浏览器事件监听
const installRangeDebugEvents = () => {
    rangeDebugEventTypes.forEach((type) => {
        const handler = (event) => {
            const target = event.target;

            if (!(target instanceof Element)) return;

            const isPicker =
                rangeDebugPicker?.contains(target);

            const isDropdown =
                !!target.closest('.ant-picker-dropdown');

            if (!isPicker && !isDropdown) return;

            rangeDebugLog(`浏览器事件：${type}`, {
                target: getRangeTargetInfo(target),
                relatedTarget: getRangeTargetInfo(event.relatedTarget),
                isTrusted: event.isTrusted,
                eventPhase: event.eventPhase,
                bubbles: event.bubbles,
                defaultPrevented: event.defaultPrevented,
                button: event.button,
                buttons: event.buttons,
                key: event.key || null,
            });
        };

        document.addEventListener(type, handler, true);

        rangeDebugListeners.push({
            target: document,
            type,
            handler,
            capture: true,
        });
    });

    rangeDebugLog('浏览器事件监听安装完成');
};

// 监听日期面板 DOM 变化
const installRangeDebugObserver = () => {
    if (rangeDebugObserver) {
        rangeDebugObserver.disconnect();
    }

    rangeDebugObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            const target = mutation.target;

            if (!(target instanceof Element)) return;

            const dropdown = target.matches('.ant-picker-dropdown')
                ? target
                : target.closest('.ant-picker-dropdown');

            const picker = target.matches('.ant-picker-range')
                ? target
                : target.closest('.ant-picker-range');

            if (!dropdown && !picker) {
                if (mutation.type === 'childList') {
                    const addedDropdown = [
                        ...mutation.addedNodes,
                    ].some((node) => {
                        return node instanceof Element &&
                            (
                                node.matches('.ant-picker-dropdown') ||
                                !!node.querySelector('.ant-picker-dropdown')
                            );
                    });

                    if (addedDropdown) {
                        rangeDebugLog('日期面板 DOM 被创建或插入');
                    }
                }

                return;
            }

            rangeDebugLog('日期组件 DOM 属性变化', {
                mutationType: mutation.type,
                attributeName: mutation.attributeName,
                oldValue: mutation.oldValue,
                className: target.className,
                style: target.getAttribute('style'),
                dropdownClass: dropdown?.className,
                dropdownStyle: dropdown?.getAttribute('style'),
                isConnected: target.isConnected,
            });
        });
    });

    rangeDebugObserver.observe(document.body, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeOldValue: true,
        attributeFilter: [
            'class',
            'style',
            'aria-hidden',
        ],
    });

    rangeDebugLog('日期面板 DOM 监听安装完成');
};

// 页面 JavaScript 错误监听
const rangeErrorHandler = (event) => {
    rangeDebugLog('页面 JavaScript 错误', {
        message: event.message,
        filename: event.filename,
        line: event.lineno,
        column: event.colno,
        stack: event.error?.stack,
    });
};

// Promise 异常监听
const rangeRejectionHandler = (event) => {
    rangeDebugLog('Promise 异常', {
        reason:
            event.reason?.stack ||
            String(event.reason),
    });
};

// ============================================================
// 六、页面调试监听初始化
// ============================================================

onMounted(async () => {
    console.log('document:', typeof document);
    console.log('document.body:', document?.body);
    console.log('当前页面地址:', window.location.href);
    console.log('Ant Design Vue 日期组件版本:', '4.0.7');

    if (sessionStorage.getItem('companyDetail')) {
        detailInfo.value = JSON.parse(
            sessionStorage.getItem('companyDetail')
        );
    }

    if (route.query.id) {
        getAllPackage();
    }

    if (!RANGE_DEBUG) return;

    await nextTick();

    rangeDebugPicker = document.querySelector(
        '.ant-picker-range'
    );

    rangeDebugLog('日期选择器调试初始化', {
        pageUrl: location.href,
        pickerFound: !!rangeDebugPicker,
        initialOpen: datePickerOpen.value,
    });

    if (!rangeDebugPicker) {
        rangeDebugLog('没有找到日期选择器 DOM');
        return;
    }

    installRangeDebugEvents();
    installRangeDebugObserver();

    window.addEventListener(
        'error',
        rangeErrorHandler,
        true
    );

    window.addEventListener(
        'unhandledrejection',
        rangeRejectionHandler,
        true
    );

    rangeDebugListeners.push(
        {
            target: window,
            type: 'error',
            handler: rangeErrorHandler,
            capture: true,
        },
        {
            target: window,
            type: 'unhandledrejection',
            handler: rangeRejectionHandler,
            capture: true,
        }
    );

    inspectRangePicker('初始化');

    await nextTick();

    rangeDebugLog('初始化后检查', {
        pickerStillExists: !!document.querySelector(
            '.ant-picker-range'
        ),
        samePickerElement:
            document.querySelector('.ant-picker-range') ===
            rangeDebugPicker,
    });
});

// 组件卸载清理
onBeforeUnmount(() => {
    stopRangeDateDebug();

    rangeDebugListeners.forEach((item) => {
        item.target.removeEventListener(
            item.type,
            item.handler,
            item.capture
        );
    });

    rangeDebugListeners = [];

    if (rangeDebugObserver) {
        rangeDebugObserver.disconnect();
        rangeDebugObserver = null;
    }

    rangeDebugLog('调试监听全部清理');

    rangeDebugPicker = null;
});

// ============================================================
// 七、筛选服务 label 名称
// ============================================================

const featureOptionsLabel = memoize((type) => {
    const findLabel = (options, targetType) => {
        for (const option of options) {
            if (
                option.value !== undefined &&
                option.value === targetType
            ) {
                return option.label;
            }

            if (
                option.children &&
                option.children.length > 0
            ) {
                const foundLabel = findLabel(
                    option.children,
                    targetType
                );

                if (foundLabel) {
                    return foundLabel;
                }
            }
        }

        return '';
    };

    return findLabel(ALL_SERVICE_TYPE_OPTIONS, type);
});

// ============================================================
// 八、获取所有套餐
// ============================================================

const currentPackageData = ref([]);

const getAllPackage = async () => {
    try {
        let res = await packageList(route.query.id);

        if (res.data && res.data.length) {
            res.data.forEach((item) => {
                packageInfo.value.push(item);

                currentPackageData.value.push({
                    type: item.itemType,
                    rangeDateStart: dayjs(item.startTime).format(
                        'YYYY-MM-DD'
                    ),
                    rangeDateEnd: dayjs(item.endTime).format(
                        'YYYY-MM-DD'
                    ),
                    count: item.residueNum,
                });
            });
        }
    } catch (error) {
        console.log('出错了', error);
    }
};

// ============================================================
// 九、弹窗变量
// ============================================================

const openTipsModal = ref(false);
const modalTitleMsg = ref('服务保存提示');
const modalContMsg = ref('确定保存新增的服务信息吗？');
const cancelKey = ref(true);
const modalType = ref('success');
const okText = ref('我知道了');
const modalUlData = ref(false);

// ============================================================
// 十、返回
// ============================================================

const goBack = () => {
    router.go(-1);
};

// ============================================================
// 十一、提交表单
// ============================================================

const onFinish = (value) => {
    console.log(value);

    modalTitleMsg.value = '服务保存提示';
    modalContMsg.value = '';
    okText.value = '确定保存';
    modalType.value = 'success';
    cancelKey.value = true;
    modalUlData.value = true;
    openTipsModal.value = true;
};

// ============================================================
// 十二、重置表单
// ============================================================

const resetForm = () => {
    formRef.value.resetFields();
    router.go(-1);
};

// ============================================================
// 十三、切换服务类型
// ============================================================

const changePackageType = (value) => {
    if (value == 1) {
        let currentDate = dayjs();
        let endOfMonth = currentDate.add(1, 'month');
        let endOfMonthInclusive = endOfMonth.subtract(1, 'day');

        formState.value.rangeDate = [
            currentDate.format('YYYY-MM-DD'),
            endOfMonthInclusive.format('YYYY-MM-DD'),
        ];

        formState.value.feature.length &&
            formState.value.feature.forEach((ele, eleIndex) => {
                formState.value.companyContactList[eleIndex] = {
                    type: ele,
                    price: 0,
                    count: 1,
                    isPresent: true,
                };
            });

        formRef.value.validateFields();
    } else {
        formState.value.rangeDate = [];

        formState.value.feature.forEach((ele, eleIndex) => {
            formState.value.companyContactList[eleIndex] = {
                type: ele,
                price: null,
                count: null,
                isPresent: false,
            };
        });
    }
};

// ============================================================
// 十四、服务有误事件
// ============================================================

const errorPackage = () => {
    modalTitleMsg.value = '服务信息异常提示';

    modalContMsg.value =
        '系统检测到当前服务中的【xxx】功能项时间周期与已有服务的时间有重叠，请核对服务信息进行时间调整并重新保存。';

    modalType.value = 'danger';
    cancelKey.value = false;
    okText.value = '我知道了';
    modalUlData.value = false;
    openTipsModal.value = true;
};

// ============================================================
// 十五、弹窗内容反馈
// ============================================================

const handleChangeModal = async (value) => {
    console.log(value);
    console.log(formState.value.file);

    if (value) {
        console.log('点击了确定按钮！！！');

        if (modalUlData.value) {
            const formatParams = [];

            formState.value.companyContactList.forEach(
                (ele, eleIndex) => {
                    let startTime = null;

                    let currentType =
                        formState.value.feature[eleIndex];

                    // 开始时间逻辑
                    if (
                        formatCurrentPackage(currentType) &&
                        formatCurrentPackage(currentType)['rangeDateEnd'] &&
                        formatCurrentPackage(currentType)['rangeDateEnd'] >=
                            dayjs().format('YYYY-MM-DD')
                    ) {
                        startTime = dayjs().format(
                            'YYYY-MM-DD 00:00:00'
                        );
                    } else {
                        startTime = dayjs(
                            formState.value.rangeDate[0]
                        ).format('YYYY-MM-DD 00:00:00');
                    }

                    // 结束时间逻辑
                    let endTime = null;

                    if (
                        formatCurrentPackage(currentType) &&
                        formatCurrentPackage(currentType)['rangeDateEnd'] &&
                        formatCurrentPackage(currentType)['rangeDateEnd'] >=
                            dayjs(
                                formState.value.rangeDate[1]
                            ).format('YYYY-MM-DD')
                    ) {
                        endTime = dayjs(
                            formatCurrentPackage(currentType)['rangeDateEnd']
                        ).format('YYYY-MM-DD 23:59:59');
                    } else {
                        endTime = dayjs(
                            formState.value.rangeDate[1]
                        ).format('YYYY-MM-DD 23:59:59');
                    }

                    let attachment = {};

                    if (
                        formState.value.file &&
                        formState.value.file.length
                    ) {
                        attachment.filename =
                            formState.value.file[0]['fileName'];

                        attachment.objectKey =
                            formState.value.file[0]['filePath'];
                    }

                    formatParams.push({
                        attachment: attachment,
                        companyId: route.query.id,
                        endTime: endTime,
                        isPresent: ele.isPresent ? 1 : 0,
                        itemType: formState.value.feature[eleIndex],
                        payNum: ele.count,
                        payPrice: ele.price,
                        payWay: formState.value.packageType,
                        remark: formState.value.remark
                            ? formState.value.remark
                            : '',
                        startTime: startTime,
                    });

                    if (!formatParams[eleIndex].attachment?.objectKey) {
                        delete formatParams[eleIndex].attachment;
                    }
                }
            );

            const res = await packageComboCreate(formatParams);

            if (res.code === 200) {
                message.success('服务添加成功', 3);
                openTipsModal.value = false;
                resetForm();
            }
        } else {
            openTipsModal.value = false;
        }
    } else {
        openTipsModal.value = false;
    }
};

// ============================================================
// 十六、上传附件
// ============================================================

const getUploadFile = (value) => {
    formState.value.file = [value];
};

// ============================================================
// 十七、选择功能
// ============================================================

const getFeatureValue = (e, type) => {
    formState.value.feature = Object.values(
        formState.value.allFeature
    ).flat();

    console.log('选择数据', formState.value.feature);

    formState.value.feature.length &&
        formState.value.feature.forEach((ele, eleIndex) => {
            formState.value.companyContactList[eleIndex] = {
                type: ele,
                price: formState.value.packageType == 1 ? 0 : null,
                count: formState.value.packageType == 1 ? 1 : null,
                isPresent: formState.value.packageType == 1
                    ? true
                    : false,
            };
        });
};

// ============================================================
// 十八、过滤得到原服务信息
// ============================================================

const formatCurrentPackage = (type) => {
    const index = currentPackageData.value.findIndex(
        (item) => item.type == type
    );

    if (index > -1) {
        if (currentPackageData.value[index]['rangeDateStart']) {
            return currentPackageData.value[index];
        } else {
            return null;
        }
    } else {
        return null;
    }
};

// ============================================================
// 十九、赠送状态
// ============================================================

const changeFreeState = (index) => {
    formState.value.companyContactList[index].price = 0;
};
</script>

<style scoped lang="scss">
    .custom-form-item-title {
        position: absolute;
        display: inline-block;
        width: 190px;
        line-height: 30px;
        font-size: 13px;
        left: -150px;
        color: #7c8294;
    }
    .form-item-list {
        position: relative;
    }
    .form-item-title {
        overflow: hidden;
        margin-bottom: 8px;
        &::after {
            margin-inline-end: 4px;
            color: #ff4d4f;
            font-size: 14px;
            font-family: SimSun, sans-serif;
            line-height: 1;
            content: '*';
            float: left;
            line-height: 24px;
        }
    }
    .service-list-all {
        padding-left: 15px;
        margin: 10px 0;
        .first-label {
            width: 100%;
            border-bottom: 1px solid #ccc;
            padding-bottom: 5px;
            margin-bottom: 15px;
            font-weight: 500;
        }
        .service-list {
            display: flex;
            margin: 12px 10px 0 10px;
            span {
                flex: 0 0 80px;
                margin-right: 10px;
                display: inline-block;
            }
            .service-list-checkbox {
                :deep(.ant-checkbox-group-item) {
                    margin-bottom: 10px;
                }
            }
            &:first-child {
                margin-top: 10px;
            }
        }
    }
</style>
