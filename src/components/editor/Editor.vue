<template>
    <div style="border: 1px solid #ccc;width: 100%; overflow-y: hidden" :style="{height:height}">
        <Toolbar
            v-if="!readOnly"
            style="border-bottom: 1px solid #ccc"
            :editor="editorRef"
            :defaultConfig="toolbarConfig"
            :mode="mode"
        />
        <Editor
            style="width: 100%; height: 500px; overflow-y: hidden;background: red;"
            v-model="valueHtml"
            :defaultConfig="editorConfig"
            :mode="mode"
            @onCreated="handleCreated"
            @onChange="change"
            @onBlur="blur"
        />
    </div>
</template>
<script setup>
    import '@wangeditor/editor/dist/css/style.css';
    import { Editor, Toolbar } from '@wangeditor/editor-for-vue';
    import { ref, shallowRef, onBeforeUnmount, watch } from 'vue';
    import  {useObsUpLoadFile } from '../../components/obsClient/obsUpload'
    const props = defineProps({
        dataHtml: {
            type: String,
            default: '',
        },
        height:{
          type:String,
          default:'160px'
        },
        // 是否只读
        readOnly:{
          type:Boolean,
          default: false
        }
    });
    watch(
        () => props.dataHtml,
        (newVal, oldVal) => {
            valueHtml.value = newVal;
        },
    );
    const emit = defineEmits(['update:dataHtml','blur']);
    const editorRef = shallowRef();
    const mode = ref('default');
    const valueHtml = ref(props.dataHtml);
    const toolbarConfig = {};
    const editorConfig =ref({ 
      placeholder: '请输入描述',
      readOnly: props.readOnly,
      MENU_CONF: {
        uploadImage:{
          async customUpload(file, insertFn) {
            uploadImage(file).then((res)=>{
              console.log('222222',res);
              insertFn(res, '测试图片','')
            })
            console.log('file',file);
          },
        }
      }
    }) ;
    const  uploadImage = async (file)=> {
      return new Promise(async(resolve, reject) => {
        let aa =  useObsUpLoadFile()
         await aa.uploadFile(file)
        resolve(aa.urlPath.value) 
      })
      
      // return path
    }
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
      if (text) {
        emit('update:dataHtml', valueHtml.value);
      } else {
        emit('update:dataHtml', '');
      }
      console.log(valueHtml.value, '---数据', text);
    };
    const blur = ()=> {
      const text = editorRef.value.getText();
      if (text) {
        emit('blur', valueHtml.value);
      } else {
        emit('blur', '');
      }
    }
    defineExpose({
        editorRef,
    });
</script>
<style scoped></style>
