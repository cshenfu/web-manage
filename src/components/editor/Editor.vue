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
    let isInternalUpdate = false;
    // ✅ 修复后
    watch(
        () => props.dataHtml,
        (newVal) => {
            if (isInternalUpdate) return;  // ← 内部更新触发的，跳过，避免循环
            const formattedHtml = formatHtmlContent(newVal)
            valueHtml.value = formattedHtml
        },
    );

// 数据处理核心函数：只清理 p 标签内的 span，保留 img / 其他所有内容
const formatHtmlContent = (html) => {
  if (!html) return ''
  
  let processedHtml = html
  
  // ========== 清理 ${} 中的多余标签（保留原有功能）==========
  processedHtml = processedHtml.replace(
    /\$\{([\s\S]*?)\}/g, 
    (match, content) => {
      const pureVarName = content.replace(/<[^>]*>/g, '').trim()
      return `\${${pureVarName}}`
    }
  )

  // ========== 只移除 <p> 内的 <span> 标签，保留内容 + 保留 img ==========
  const tempDiv = document.createElement('div')
  tempDiv.innerHTML = processedHtml

  const pTags = tempDiv.querySelectorAll('p')
  pTags.forEach(p => {
    // 找到 p 里面所有 span
    const spans = p.querySelectorAll('span')
    
    // 倒序删除，避免 DOM 遍历异常
    Array.from(spans).reverse().forEach(span => {
      // 删除 span 标签，但把里面的内容留在原地
      span.replaceWith(...span.childNodes)
    })
  })

  // 获取处理完的 HTML
  processedHtml = tempDiv.innerHTML

  // 额外优化
  processedHtml = processedHtml
    .replace(/\n+/g, '\n')
    .replace(/\s+/g, ' ')
    .trim()

  return processedHtml
}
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

    const ossUploadInstance = useOssUpload();  // ← 只创建一次
        const uploadImage = async (file) => {
        const aa = useOssUpload();
        
        // 生成唯一文件名，避免同名文件互相覆盖
        const ext = file.name.split('.').pop() || 'png';
        const uniqueFileName = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${ext}`;
        const uniqueFile = new File([file], uniqueFileName, { type: file.type });
        
        const result = await aa.uploadFile(uniqueFile);
        return result.obsPath;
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
    // change 和 blur 里 emit 前先设标志，nextTick 后复位
    const change = () => {
        const text = editorRef.value.getText();
        const isEmpty = editorRef.value.isEmpty();
        isInternalUpdate = true;
        if (text || !isEmpty) {
            emit('update:dataHtml', escape2Html(valueHtml.value));
        } else {
            emit('update:dataHtml', '');
        }
        nextTick(() => { isInternalUpdate = false; });
    };

    const blur = () => {
        const isEmpty = editorRef.value.isEmpty();
        isInternalUpdate = true;
        if (!isEmpty) {
            emit('blur', escape2Html(valueHtml.value));
        } else {
            emit('blur', '');
        }
        nextTick(() => { isInternalUpdate = false; });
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
