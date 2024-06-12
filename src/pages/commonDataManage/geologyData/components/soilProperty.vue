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
                        <span><i style="color: #FF3E3E; margin-right: 3px; font-weight: lighter" v-if="title && column.required">
                    *
                    </i>{{ title.split('|')[0] }}</span>
                        <span style="margin-top: -8px">{{ title.split('|')[1] }}</span>
                    </p>
                </template>
                <template v-else>
                    <i style="color: #FF3E3E; margin-right: 3px; font-weight: lighter" v-if="title && column.required">
                    *
                    </i>
                    {{ title }}
                </template>
            </template>
            <template #bodyCell="{ column, text, record, index }">
                <template v-if="column.dataIndex === 'operationDelete'">
                    <iconpark-icon
                        v-if="props.isEdit && dataSource.length > 1"
                        @click="onDelete(index)"
                        :size="16"
                        class="del-cell"
                        name="shanjian"
                    ></iconpark-icon>
                </template>
                <template v-else>
                    <div class="editable-cell">
                        <div v-if="props.isEdit" class="editable-cell-input-wrapper">
                            <a-input
                                v-if="column.isText"
                                v-model:value="record[column.dataIndex]"
                                @pressEnter="save(record.key)"
                            />
                            <a-input-number v-else @pressEnter="save(record.key)" :controls="false" v-model:value="record[column.dataIndex]"></a-input-number>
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
    import { computed, defineComponent, reactive, ref, onBeforeMount, watch } from 'vue';
    import { CheckOutlined, EditOutlined } from '@ant-design/icons-vue';
    import { cloneDeep } from 'lodash-es';
    const props = defineProps({
        isEdit: {
            type: Boolean,
            default: true,
        },
        detailData: {
            type: Array,
            default: () => [{}],
        }
    });
    const columns = ref([
        {
            title: '岩土名称',
            width: 160,
            dataIndex: 'name',
            align: 'left',
            required: true,
            isText: true,
        },
        {
            title: '厚度(m)',
            width: 120,
            dataIndex: 'thickness',
            align: 'left',
            required: true,
        },
        // {
        //     title: '深度|(mm)',
        //     dataIndex: 'depth',
        //     align: 'center'
        // },
        {
            title: '重力密度ρ(kN/cm3)',
            width: 148,
            dataIndex: 'gravityDensity',
            align: 'left',
            required: true,
        },
        {
            title: '压缩模量Es(MPa)',
            width: 130,
            dataIndex: 'compressionModulus',
            align: 'left',
            required: true,
        },
        {
            title: '内聚力c G(MPa)',
            width: 120,
            dataIndex: 'cohesion',
            align: 'left'
        },
        {
            title: '摩擦角 φ(°)',
            width: 120,
            dataIndex: 'angleFriction',
            align: 'left',
            required: true,
        },
        {
            title: '泊松比 υ',
            width: 120,
            dataIndex: 'poissonRatio',
            align: 'left',
        },
        // {
        //     title: '凝聚力|c (kPa)',
        //     dataIndex: 'operation',
        //     align: 'center'
        // },
        {
            title: '承载力特征值fak(kPa)',
            width: 150,
            dataIndex: 'bearingCapacity',
            align: 'left',
            required: true,
        },
        {
            title: '宽度承载力修正系数ηb',
            width: 145,
            dataIndex: 'widthBearCapacityCorrectionFactor',
            align: 'left',
        }, 
        {
            title: '深度承载力修正系数ηd',
            width: 145,
            dataIndex: 'correctionFactorDeepBearCapacity',
            align: 'left',
        },
        {
            title: '地基抗震承载力修正系数ζa',
            width: 168,
            dataIndex: 'correctionSeismicBearCapacityFoundation',
            align: 'left',
        },
        {
            title: '桩侧阻力标准值qsik(kPa)',
            width: 130,
            dataIndex: 'standardPileSideResistance',
            align: 'left',
        },
        {
            title: '桩端阻力标准值qpk(kPa)',
            width: 150,
            dataIndex: 'standardPileEndResistance',
            align: 'left',
        },
        { 
            title: '液化折减系数',
            width: 120,
            dataIndex: 'liquefactionFactor',
            align: 'left',
        },
        {
            title: '水平抗力比例系数m(kN/m4)',
            width: 150,
            dataIndex: 'horizontalResistanceRatioCoefficient',
            align: 'left',
        },
        {
            title: '抗拔系数',
            width: 120,
            dataIndex: 'pullOutCoefficient',
            align: 'left', 
        },
        {
            title: '侧阻力尺寸效应系数',
            width: 130,
            dataIndex: 'sizeEffectCoefficientLateralResistance',
            align: 'left',
        },
        {
            title: '端阻力尺寸效应系数',
            width: 130,
            dataIndex: 'endEffectCoefficientLateralResistance',
            align: 'left',
        },
        {
            title: '负摩阻力系数',
            width: 120,
            dataIndex: 'negativeFrictionResistanceCoefficient',
            align: 'left',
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
        // console.log(columns);
    };
    const dataSource = ref([
        {},
    ]);
    watch(()=> {props.detailData}, () => {
        dataSource.value = cloneDeep(props.detailData);
    }, {
        deep: true,
        immediate: true
    })
    const count = computed(() => dataSource.value.length + 1);
    const editableData = reactive({});
    const edit = (key) => {
        editableData[key] = cloneDeep(dataSource.value.filter((item) => key === item.key)[0]);
    };
    const save = (key) => {
        Object.assign(dataSource.value.filter((item) => key === item.key)[0], editableData[key]);
        delete editableData[key];
    };
    const onDelete = (index) => {
        dataSource.value.splice(index, 1);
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
        dataSource.value.forEach((item) => {
            const isEffective = columns.value.every(ele => {
                if (ele.required) {
                    // console.log(ele.required, item[ele.dataIndex]);
                    return ele.required && (item[ele.dataIndex] || item[ele.dataIndex] == 0)
                } else {
                    return true;
                }
            })
            isEffective && formatResult.push(item);
        });
        // console.log(dataSource.value);
        // console.log(formatResult);
        errorMsg.value = formatResult.length !== dataSource.value.length;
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
            font-size: 14px;
        }
        :deep(.ant-input-number) {
            width: 100%;
        }

    }
    .custom-table-head {
        display: flex;
        flex-direction: column;
        // align-items: center;
        align-items: flex-start;
        span {
            position: relative;
            // &:first-child {
            //     &::after {
            //         content: '*';
            //         color: red;
            //         position: absolute;
            //         left: -10px;
            //     }
            // }
        }
    }
    .errorMsg{
        font-size: 12px;
        color: #ff4d4f;
    }
</style>
