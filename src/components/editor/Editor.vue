<template>
    <div style="border: 1px solid #ccc;height: 160px;overflow-y: hidden;">
      <Toolbar
        style="border-bottom: 1px solid #ccc"
        :editor="editorRef"
        :defaultConfig="toolbarConfig"
        :mode="mode"
      />
      <Editor
        style="height: 500px; overflow-y: hidden;"
        v-model="valueHtml"
        :defaultConfig="editorConfig"
        :mode="mode"
        @onCreated="handleCreated"
        @onChange="blur"
      />
    </div>
</template>
<script setup>
import '@wangeditor/editor/dist/css/style.css'
import { Editor, Toolbar } from '@wangeditor/editor-for-vue'
import {ref,shallowRef,onBeforeUnmount,watch} from 'vue'
const props = defineProps({
  dataHtml:{
    type: String,
    default: ''
  }
})
watch(()=>props.dataHtml,(newVal,oldVal)=>{
  console.log('观察',valueHtml.value);
  
  }
)
const emit = defineEmits(['update:dataHtml'])
const editorRef = shallowRef()
const mode = ref('default')
const valueHtml = ref(props.dataHtml)
const toolbarConfig = {}
const editorConfig = { placeholder: '请输入描述' }
onBeforeUnmount(() => {
    const editor = editorRef.value
    if (editor == null) return
    editor.destroy()
})
const handleCreated = (editor) => {
    editorRef.value = editor // 记录 editor 实例，重要！
}
const blur = () => {
    const text = editorRef.value.getText()
    if(text) {
      emit('update:dataHtml',valueHtml.value)
    }
    console.log(valueHtml.value,'---数据',text);
    
}
defineExpose({
  editorRef
})
</script>
<style scoped>
</style>