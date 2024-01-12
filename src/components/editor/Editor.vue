<template>
  <div class="editor-content">
    <div style="border: 1px solid #ccc;width: 100%; overflow-y: hidden;z-index: 111111;" >
        <Toolbar
            v-if="!readOnly"
            style="border-bottom: 1px solid #ccc"
            :editor="editorRef"
            :defaultConfig="toolbarConfig"
            :mode="mode"
        />
        <Editor
            style="width: 100%; "
            :style="{height:height}"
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
    import { ref, shallowRef,onMounted, onBeforeUnmount, watch,nextTick  } from 'vue';
    import  {useObsUpLoadFile } from '../../components/obsClient/obsUpload'
    const props = defineProps({
      id: {
            type: String,
            default: '',
        },
        dataHtml: {
            type: String,
            default: '',
        },
        height:{
          type:String,
          default:'300px'
        },
        // 是否只读
        readOnly:{
          type:Boolean,
          default: false
        },
        zIndexSelf: {
          type: Number,
          default: 1001
        }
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
    const emit = defineEmits(['update:dataHtml','blur']);
    const editorRef = shallowRef();
    const mode = ref('default');
    const valueHtml = ref(props.dataHtml);
    const toolbarConfig = {
      excludeKeys: ['uploadVideo','insertVideo','emotion'],
    };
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
    onMounted(()=>{
    })
  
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
      if (text ||!isEmpty) {
        emit('update:dataHtml', valueHtml.value);
      } else {
        emit('update:dataHtml', '');
      }
     
      console.log(isEmpty,'---数据', text);
    };
    const blur = ()=> {
      const isEmpty = editorRef.value.isEmpty();
      if (!isEmpty) {
        emit('blur', valueHtml.value);
      } else {
        emit('blur', '');
      }
     
    }
    defineExpose({
        editorRef,
    });
</script>
<style  lang="scss">
.editor-content{
  position: relative;
  // :deep(.w-e-toolbar .w-e-bar-item:last-child .w-e-menu-tooltip-v5) {
  //   display: none;
  // }
  

}



</style>
