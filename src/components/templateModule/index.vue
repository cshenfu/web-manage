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
                :style="{ height: height }"
                v-model="valueHtml"
                :defaultConfig="editorConfig"
                :mode="mode"
                @onCreated="handleCreated"
                @onChange="change"
                @onBlur="blur"
            />
        </div>

        <div class="custom">
            外层触发菜单点击效果
            <button @click="customMenusClick"></button>
        </div>
    </div>
</template>
<script setup>
    import '@wangeditor/editor/dist/css/style.css';
    import { Editor, Toolbar } from '@wangeditor/editor-for-vue';
    import { Boot } from '@wangeditor/editor';
    import { ref, shallowRef, onMounted, onBeforeUnmount, watch, nextTick, reactive } from 'vue';
    import { useObsUpLoadFile } from '../../components/obsClient/obsUpload';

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
    const toolbarConfig = {};
    const editorConfig = ref({
        placeholder: '请输入描述',
        readOnly: props.readOnly,
        MENU_CONF: {
            uploadImage: {
                async customUpload(file, insertFn) {
                    uploadImage(file).then((res) => {
                        console.log('222222', res);
                        insertFn(res, '测试图片', '');
                    });
                    console.log('file', file);
                },
            },
        },
    });
    const customMenuData = reactive([
        {
            name: '工程项目名称',
            value: 'value1',
        },
        {
            name: '拐点坐标',
            value: 'value2',
        },
        {
            name: '规划容量',
            value: 'value3',
        },
        {
            name: '本期容量',
            value: 'value4',
        },
    ]);
    class MyDropPanelMenu {
        constructor() {
            this.title = '插入变量';
            this.tag = 'button';
            this.showDropPanel = true;
            this.dropPanelWidth = 100;
        }
        // 菜单是否需要激活
        isActive(editor) {
            return false;
        }
        // 获取菜单执行时候的value
        getValue(editor) {
            return '~~~';
        }
        exec(editor, value) {}
        isDisabled(editor) {
            return false;
        }
        // 定义DropPanel内部的DOM
        getPanelContentElem(editor) {
            const oUL = document.createElement('ul');
            oUL.setAttribute('class', 'custom-ul-aaa');
            let str = '';
            customMenuData.forEach((ele) => {
                str += `<li ref="${ele.value}" class="${ele['value']}">${ele['name']}</li>`;
            });
            oUL.innerHTML = oUL.innerHTML + `一个input位置` +str;
            console.log(oUL.innerHTML);
            const oLI = oUL.getElementsByTagName('li');
            for (let index = 0; index < oLI.length; index++) {
                const element = oLI[index];
                element.onclick = function () {
                    editor.insertText(' &$(' + element.getAttribute('class') + ') ').addMark('color','#ff00ff');
                    editor.insertText(' ');
                };
            }
            return oUL;
        }
    }
    const menu1Conf = {
        key: 'menu1',
        factory() {
            return new MyDropPanelMenu();
        },
    };
    Boot.registerMenu(menu1Conf);
    toolbarConfig.insertKeys = {
        index: 0,
        keys: ['menu1'],
    };
    const value1 = ref(null);

    const customMenusClick = () => {
        console.log(value1.value);
        value1.ref.onclick = function() {
            console.log(this);
            console.log(111);
        }
    }

    const uploadImage = async (file) => {
        return new Promise(async (resolve, reject) => {
            let aa = useObsUpLoadFile();
            await aa.uploadFile(file);
            resolve(aa.urlPath.value);
        });

        // return path
    };
    onMounted(() => {});

    onBeforeUnmount(() => {
        const editor = editorRef.value;
        if (editor == null) return;
        editor.destroy();
    });
    const handleCreated = (editor) => {
        editorRef.value = editor; // 记录 editor 实例，重要！
    };
    const change = () => {
        const text = editorRef.value.getText();
        const isEmpty = editorRef.value.isEmpty();
        if (text || !isEmpty) {
            emit('update:dataHtml', valueHtml.value);
        } else {
            emit('update:dataHtml', '');
        }
        console.log(isEmpty, '---数据', editorRef.value.getHtml());
    };
    const blur = () => {
        const isEmpty = editorRef.value.isEmpty();
        if (!isEmpty) {
            emit('blur', valueHtml.value);
        } else {
            emit('blur', '');
        }
    };
    defineExpose({
        editorRef,
    });
</script>
<style lang="scss">
    .editor-content {
        position: relative;
        .custom-ul-aaa {
            li {
                cursor: pointer;
                padding: 5px;
                &:hover {
                    color: #036b64;
                    background: #fafafa;
                }
            }
        }
    }
</style>
