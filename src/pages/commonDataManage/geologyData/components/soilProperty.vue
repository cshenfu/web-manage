<template>
    <div class="soilProperty-component">
        <a-table bordered :data-source="dataSource" :columns="columns" :pagination="false">
            <template #bodyCell="{ column, text, record }">
                <template v-if="column.dataIndex === 'value1'">
                    <div class="position-relative-cell">
                        <div v-if="props.isEdit" class="editable-cell-input-wrapper">
                            <a-input-number :controls="false" v-model:value="record['value1']" @pressEnter="save(record.key)" />
                        </div>
                        <div v-else class="editable-cell-text-wrapper">
                            {{ record[column.dataIndex] }}
                        </div>
                        <iconpark-icon
                            v-if="props.isEdit"
                            @click="onDelete(record.key)"
                            :size="16"
                            class="del-cell"
                            name="shanjian"
                        ></iconpark-icon>
                    </div>
                </template>
                <template v-else>
                    <div class="editable-cell">
                        <div v-if="props.isEdit" class="editable-cell-input-wrapper">
                            <a-input-number :controls="false" v-model:value="record[column.dataIndex]" @pressEnter="save(record.key)" />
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
</template>
<script setup>
    import { computed, defineComponent, reactive, ref } from 'vue';
    import { CheckOutlined, EditOutlined } from '@ant-design/icons-vue';
    import { cloneDeep } from 'lodash-es';
    const props = defineProps({
        isEdit: {
            type: Boolean,
            default: true,
        },
    });
    const columns = [
        {
            title: '岩土层名称',
            dataIndex: 'name',
        },
        {
            title: '厚度（mm）',
            dataIndex: 'age',
        },
        {
            title: '深度（mm）',
            dataIndex: 'address',
        },
        {
            title: '天然密度 （ρ（g/cm3））',
            dataIndex: 'operation',
        },
        {
            title: '泊松比 υ',
            dataIndex: 'operation',
        },
        {
            title: '压缩 模量 Es(MPa)',
            dataIndex: 'operation',
        },
        {
            title: '动态压 缩模量 G(MPa)',
            dataIndex: 'operation',
        },
        {
            title: '凝聚力 c (kPa)',
            dataIndex: 'operation',
        },
        {
            title: '内摩擦角 φ(°)',
            dataIndex: 'operation',
        },
        {
            title: '承载力特征值 fak(kPa)',
            dataIndex: 'value1',
        },
    ];
    const dataSource = ref([
        {
            key: '0',
            name: 'Edward King 0',
            age: 32,
            address: 'London, Park Lane no. 0',
            operation: 20,
            value1: 40
        },
        {
            key: '1',
            name: 'Edward King 1',
            age: 32,
            address: 'London, Park Lane no. 1',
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
        dataSource.value = dataSource.value.filter((item) => item.key !== key);
    };
    const handleAdd = () => {
        const newData = {
            key: `${count.value}`,
            name: `Edward King ${count.value}`,
            age: 32,
            address: `London, Park Lane no. ${count.value}`,
        };
        dataSource.value.push(newData);
    };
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
        :deep(.position-relative-cell){
            position: relative;
            .del-cell{
                position: absolute;
                right: -50px;
                top: 0;
                margin-top: 8px;
                cursor: pointer;
            }
        }
    }
</style>
