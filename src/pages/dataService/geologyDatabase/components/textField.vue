<template>
    <div class="text-field-components">
        <Toolbar
            style="border-bottom: 1px solid #ccc"
            :editor="editorRef"
            :defaultConfig="toolbarConfig"
            :mode="mode"
        />
        <Editor
            style="height: 500px; overflow-y: hidden"
            v-model="valueHtml"
            :defaultConfig="editorConfig"
            :mode="mode"
            @onCreated="handleCreated"
        />
    </div>
    <button @click="getValue">获取内容</button>
</template>
<script setup>
    import '@wangeditor/editor/dist/css/style.css';
    import { Editor, Toolbar } from '@wangeditor/editor-for-vue';
    import { reactive, ref, shallowRef } from 'vue';
    const editor = ref(null);
    const html = ref('<p>1111</p>');
    const toolbarConfig = reactive({});
    const editorConfig = reactive({
        placeholder: '请输入内容',
    });
    const mode = ref('default');

    const onCreated = (editor) => {};
    const editorRef = shallowRef();
    const handleCreated = (editor) => {
        editorRef.value = editor;
    };

    // 获取内容
    const getValue = () => {
        console.log(editorRef.value);
    }
</script>
