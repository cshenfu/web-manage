<template>
    <div class="soilProperty-component">
        <a-table
            :scroll="{ x: 3200 }"
            bordered
            :data-source="dataSource"
            :columns="columns"
            :pagination="false"
        >
            <template v-slot:headerCell="{ title, column }">
                <template v-if="title.split('|').length > 1">
                    <p class="custom-table-head">
                        <span>{{ title.split('|')[0] }}</span>
                        <span>{{ title.split('|')[1] }}</span>
                    </p>
                </template>
                <template v-else
                    ><i style="color: red; margin-right: 3px; font-weight: lighter" v-if="title"
                        >*</i
                    >{{ title }}</template
                >
            </template>
            <template #bodyCell="{ column, text, record }">
                <template v-if="column.dataIndex === 'value1'">
                    <div class="position-relative-cell">
                        <div v-if="props.isEdit" class="editable-cell-input-wrapper">
                            <a-input-number
                                style="width: 100%; font-size: 12px"
                                :controls="false"
                                v-model:value="record['value1']"
                                @pressEnter="save(record.key)"
                            />
                        </div>
                        <div v-else class="editable-cell-text-wrapper">
                            {{ record[column.dataIndex] }}
                        </div>
                        <!-- <iconpark-icon
                                v-if="props.isEdit && dataSource.length > 1"
                                @click="onDelete(record.key)"
                                :size="16"
                                class="del-cell"
                                name="shanjian"
                            ></iconpark-icon> -->
                    </div>
                </template>
                <template v-if="column.dataIndex === 'operationDelete'">
                    <iconpark-icon
                        v-if="props.isEdit && dataSource.length > 1"
                        @click="onDelete(record.key)"
                        :size="16"
                        class="del-cell"
                        name="shanjian"
                    ></iconpark-icon>
                </template>
                <template v-else>
                    <div class="editable-cell">
                        <div v-if="props.isEdit" class="editable-cell-input-wrapper">
                            <a-input
                                v-model:value="record[column.dataIndex]"
                                @pressEnter="save(record.key)"
                            />
                        </div>
                        <div v-else class="editable-cell-text-wrapper">
                            {{ record[column.dataIndex] }}
                        </div>
                    </div>
                </template>
            </template>
        </a-table>
        <span v-if="props.isEdit" class="editable-add-btn" @click="handleAdd">
            <iconpark-icon name="tianjia"></iconpark-icon>
            添加行
        </span>
    </div>
    <!-- <div @click="formatGetData">检验</div> -->
    <div class="errorMsg" v-if="errorMsg">请完整输入特征数据</div>
</template>
<script setup>
    import { computed, defineComponent, reactive, ref, onBeforeMount } from 'vue';
    import { CheckOutlined, EditOutlined } from '@ant-design/icons-vue';
    import { cloneDeep } from 'lodash-es';
    const props = defineProps({
        isEdit: {
            type: Boolean,
            default: true,
        },
    });
    const columns = ref([
        {
            title: '岩土名称',
            width: 120,
            dataIndex: 'name',
            align: 'center',
        },
        {
            title: '厚度|(mm)',
            width: 120,
            dataIndex: 'thickness',
            align: 'center',
        },
        // {
        //     title: '深度|(mm)',
        //     dataIndex: 'depth',
        //     align: 'center'
        // },
        {
            title: '重力密度|ρ(kN/cm3)',
            width: 120,
            dataIndex: 'gravityDensity',
            align: 'center',
        },
        {
            title: '压缩模量|Es(MPa)',
            width: 120,
            dataIndex: 'compressionModulus',
            align: 'center',
        },
        {
            title: '内聚力c|G(MPa)',
            width: 120,
            dataIndex: 'cohesion',
            align: 'center',
        },
        {
            title: '摩擦角|φ(°)',
            width: 120,
            dataIndex: 'angleFriction',
            align: 'center',
        },
        {
            title: '泊松比|υ',
            width: 120,
            dataIndex: 'poissonRatio',
            align: 'center',
        },
        // {
        //     title: '凝聚力|c (kPa)',
        //     dataIndex: 'operation',
        //     align: 'center'
        // },
        {
            title: '承载力特征值|fak(kPa)',
            width: 120,
            dataIndex: 'bearingCapacity',
            align: 'center',
        },
        {
            title: '桩侧阻力标准值|qsik(kPa)',
            width: 120,
            dataIndex: 'standardPileSideResistance',
            align: 'center',
        },
        {
            title: '桩端阻力标准值|qpk(kPa)',
            width: 120,
            dataIndex: 'standardPileEndResistance',
            align: 'center',
        },
        {
            title: '液化折减系数',
            width: 120,
            dataIndex: 'liquefactionFactor',
            align: 'center',
        },
        {
            title: '水平抗力比例系数m(kN/m4)',
            width: 120,
            dataIndex: 'horizontalResistanceRatioCoefficient',
            align: 'center',
        },
        {
            title: '抗拔系数',
            width: 120,
            dataIndex: 'pullOutCoefficient',
            align: 'center',
        },
        {
            title: '侧阻力尺寸效应系数',
            width: 130,
            dataIndex: 'sizeEffectCoefficientLateralResistance',
            align: 'center',
        },
        {
            title: '端阻力尺寸效应系数',
            width: 130,
            dataIndex: 'endEffectCoefficientLateralResistance',
            align: 'center',
        },
        {
            title: '负摩阻力系数',
            width: 120,
            dataIndex: 'negativeFrictionResistanceCoefficient',
            align: 'center',
        },
        {
            title: '深度承载力修正系数|ηd',
            width: 120,
            dataIndex: 'correctionFactorDeepBearCapacity',
            align: 'center',
        },
    ]);
    const errorMsg = ref(false);

    const columnOperation = {
        title: '',
        width: 50,
        dataIndex: 'operationDelete',
        align: 'center',
        fixed: 'right',
    };
    const customHeaderCell = (columns) => {
        console.log(columns);
    };
    const dataSource = ref([
        {
            // key: '0',
            // name: 'Edward King 0',
            // age: 32,
            // address: 'London, Park Lane no. 0',
            // operation: 20,
            // value1: 40,
        },
    ]);
    const count = computed(() => dataSource.value.length + 1);
    const editableData = reactive({});
    const edit = (key) => {
        editableData[key] = cloneDeep(dataSource.value.filter((item) => key === item.key)[0]);
    };
    const save = (key) => {
        Object.assign(dataSource.value.filter((item) => key === item.key)[0], editableData[key]);
        delete editableData[key];
    };
    const onDelete = (key) => {
        console.log(dataSource.value, 'key', key);

        dataSource.value = dataSource.value.filter((item) => item.key !== key);
        // dataSource.value.slice(0, dataSource.value.length - 1);
        // 删除最后一项
        if (dataSource.value.length === 1) {
            columns.value.pop();
        }
    };
    const handleAdd = () => {
        // 生成一个随机数作为key
        const newData = {
            name: '',
        };
        dataSource.value.push(newData);
        let isHasOperation = columns.value.filter((item) => item.dataIndex === 'operationDelete');
        if (!isHasOperation.length) {
            columns.value.push(columnOperation);
        }
    };
    onBeforeMount(() => {
        let isHasOperation = columns.value.filter((item) => item.dataIndex === 'operationDelete');
        if (!isHasOperation.length && props.isEdit) {
            columns.value.push(columnOperation);
        }
    });
    const formatGetData = () => {
        const formatResult = [];
        // dataSource.value = [
        //     {
        //         a: 1,
        //         b: 2,
        //         c: 3,
        //     },
        //     {
        //         a: 0,
        //         b: 2,
        //         c: 3,
        //     },
        //     {
        //         a: null,
        //         b: null,
        //         c: 3,
        //     },
        // ];
        dataSource.value.forEach((item) => {
            const isEffective = Object.values(item).every((ele) => ele || ele == 0);
            isEffective && formatResult.push(item);
        });
        errorMsg.value = formatResult.length == dataSource.value.length;
        return formatResult;
    };
    defineExpose({
        dataSource,
        formatGetData,
    });
</script>
<style lang="scss" scoped>
    .soilProperty-component {
        :deep(.editable-add-btn) {
            cursor: pointer;
            float: right;
            width: 100px;
            justify-content: flex-end;
            display: flex;
            align-items: center;
            margin: 10px 0;
            iconpark-icon {
                margin-right: 5px;
            }
        }
        :deep(.position-relative-cell) {
            position: relative;
            .del-cell {
                position: absolute;
                right: -50px;
                top: 0;
                margin-top: 8px;
                cursor: pointer;
            }
        }
        :deep(.ant-input-number-input) {
            font-size: 12px;
        }
    }
    .custom-table-head {
        display: flex;
        flex-direction: column;
        align-items: center;
        span {
            position: relative;
            &:first-child {
                &::after {
                    content: '*';
                    color: red;
                    position: absolute;
                    left: -10px;
                }
            }
        }
    }
    .errorMsg{
        font-size: 12px;
        color: #ff4d4f;
    }
</style>
