<template>
    <div>
        新增账户
        <button @click="Jump">回退</button>
        <a-form
            ref="formRef"
            name="advanced_search"
            class="ant-advanced-search-form"
            :model="formState"
            @finish="onFinish"
        >
            <a-row :gutter="24">
                <template v-for="i in 10" :key="i">
                    <a-col v-show="expand || i <= 6" :span="8">
                        <a-form-item
                            :name="`field-${i}`"
                            :label="`field-${i}`"
                            :rules="[{ required: true, message: 'input something' }]"
                        >
                            <a-input
                                v-model:value="formState[`field-${i}`]"
                                placeholder="placeholder"
                            ></a-input>
                        </a-form-item>
                    </a-col>
                </template>
            </a-row>
            <a-row>
                <a-col :span="24" style="text-align: right">
                    <a-button type="primary" html-type="submit">Search</a-button>
                    <a-button style="margin: 0 8px" @click="() => formRef.resetFields()"
                        >Clear</a-button
                    >
                    <a style="font-size: 12px" @click="expand = !expand">
                        <template v-if="expand">
                            <UpOutlined />
                        </template>
                        <template v-else>
                            <DownOutlined />
                        </template>
                        Collapse
                    </a>
                </a-col>
            </a-row>
        </a-form>
        <div class="search-result-list">Search Result List</div>
    </div>
</template>
<script setup>
    import { useRouter, useRoute } from 'vue-router';
    import { onMounted } from 'vue';
    // const Jump = () => {
    //    router.push({
    //     path: '/userList'
    //    })
    // }
    import { reactive, ref } from 'vue';
    import { DownOutlined, UpOutlined } from '@ant-design/icons-vue';
    const router = useRouter();
    const route = useRoute();
    onMounted(() => {
        console.log(router);
        console.log(route);
    });
    const expand = ref(false);
    const formRef = ref();
    const formState = reactive({});
    const onFinish = (values) => {
        console.log('Received values of form: ', values);
        console.log('formState: ', formState);
    };
</script>
