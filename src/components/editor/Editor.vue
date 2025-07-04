<template>
    <div class="editor-content">
        <div style="border: 1px solid #ccc; width: 100%; overflow-y: hidden; z-index: 111111">
            <Toolbar
                v-if="!readOnly"
                style="border-bottom: 1px solid #ccc"
                :editor="editorRef"
                :defaultConfig="toolbarConfig"
                :mode="mode"
            />
            <Editor
                style="width: 100%"
                v-model:defaultContent="defaultContent"
                :style="{ height: height }"
                v-model="valueHtml"
                :defaultConfig="editorConfig"
                :mode="mode"
                @onCreated="handleCreated"
                @onChange="change"
                @onBlur="blur"
            />
        </div>
    </div>
</template>
<script setup>
    import '@wangeditor/editor/dist/css/style.css';
    import { Editor, Toolbar } from '@wangeditor/editor-for-vue';
    import { ref, shallowRef, onMounted, onBeforeUnmount, watch, nextTick } from 'vue';
    import { useOssUpload } from '@/components/ossClient/index';
    const props = defineProps({
        id: {
            type: String,
            default: '',
        },
        dataHtml: {
            type: String,
            default: '',
        },
        height: {
            type: String,
            default: '300px',
        },
        // 是否只读
        readOnly: {
            type: Boolean,
            default: false,
        },
        zIndexSelf: {
            type: Number,
            default: 1001,
        },
    });
    watch(
        () => props.dataHtml,
        (newVal, oldVal) => {
            valueHtml.value = newVal;
        },
    );
    const handleFullscreen = (event) => {
        console.log('进入了全屏模式', event);
        // 在这里可以执行你需要的操作
    };
    const emit = defineEmits(['update:dataHtml', 'blur']);
    const editorRef = shallowRef();
    const mode = ref('default');
    const valueHtml = ref(props.dataHtml);
    const toolbarConfig = {
        excludeKeys: ['insertVideo', 'uploadVideo', 'editVideoSize', 'emotion'],
    };
    const defaultContent = [
        {
            type: 'paragraph',
            lineHeight: '1.5',
            children: [{ text: '', fontFamily: '宋体', fontSize: '12px' }],
        },
    ];
    const editorConfig = ref({
        placeholder: '请输入描述',
        readOnly: props.readOnly,
        MENU_CONF: {
            fontSize: {
                fontSizeList: [
                    '12px',
                    '14px',
                    '18px',
                    '20px',
                    '22px',
                    '24px',
                    '26px',
                    '28px',
                    '30px',
                    '40px',
                ],
            },
            uploadImage: {
                async customUpload(file, insertFn) {
                    await uploadImage(file).then((res) => {
                        insertFn(res, file.name, '');
                    });
                },
            },
        },
    });

    const uploadImage = async (file) => {
        return new Promise(async (resolve, reject) => {
            let aa = useOssUpload();
            let result = await aa.uploadFile(file);
            console.log('上传结果', result);
            resolve(result.obsPath);
        });

        // return path
    };
    onMounted(() => {
        nextTick(() => {
            // console.log('editor.getAllMenuKeys()',editorRef.value.getEditableContainer());
        });
    });

    onBeforeUnmount(() => {
        // const editor = editorRef.value;
        if (editorRef.value == null) return;
        editorRef.value.destroy();
        // editorRef.destroy();
    });
    const handleCreated = (editor) => {
        editorRef.value = editor; // 记录 editor 实例，重要！
    };
    const change = () => {
        const text = editorRef.value.getText();
        const isEmpty = editorRef.value.isEmpty();
        if (text || !isEmpty) {
            emit('update:dataHtml', escape2Html(valueHtml.value));
        } else {
            emit('update:dataHtml', '');
        }
    };
    const blur = () => {
        const isEmpty = editorRef.value.isEmpty();
        if (!isEmpty) {
            emit('blur', escape2Html(valueHtml.value));
        } else {
            emit('blur', '');
        }
    };
    const escape2Html = (str) => {
        let arrEntities = { lt: '<', gt: '>', nbsp: ' ', amp: '&', quot: '"' };
        return str.replace(/&(lt|gt|nbsp|amp|quot);/gi, function (all, t) {
            return arrEntities[t];
        });
    };
    defineExpose({
        editorRef,
    });
</script>
<style lang="scss">
    .editor-content {
        position: relative;
        // :deep(.w-e-toolbar .w-e-bar-item:last-child .w-e-menu-tooltip-v5) {
        //   display: none;
        // }
    }
</style>
