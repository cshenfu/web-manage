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
            console.log('原始数据：', newVal)
            // 处理数据
            const formattedHtml = formatHtmlContent(newVal)
            console.log('处理后数据：', formattedHtml)
            valueHtml.value = formattedHtml
        },
    );

    // // 数据处理核心函数
const formatHtmlContent = (html) => {
  if (!html) return ''
  
  let processedHtml = html
  
  // ========== 问题1：清理 ${} 中的多余标签 ==========
  // 正则匹配 ${} 中包含标签的情况，提取变量名重新拼接
  processedHtml = processedHtml.replace(
    /\$\{([\s\S]*?)\}/g, 
    (match, content) => {
      // 移除内容中的所有HTML标签，只保留纯文本变量名
      const pureVarName = content.replace(/<[^>]*>/g, '').trim()
      return `\${${pureVarName}}`
    }
  )

    // ========== 问题2：移除 p 标签内嵌套的 span 等标签 ==========
    // 步骤1：创建临时DOM元素解析HTML（不渲染到页面）
    const tempDiv = document.createElement('div')
    tempDiv.innerHTML = processedHtml

    // 步骤2：遍历所有 p 标签，清理内部嵌套的 span 等标签
    const pTags = tempDiv.querySelectorAll('p')
    pTags.forEach(p => {
        // 只保留 p 标签的文本内容和样式属性，移除所有子标签
        // 方法：提取所有文本内容 + 保留p标签原有样式
        const textContent = p.textContent.trim()
        // 保留p标签原有的style属性
        const styleAttr = p.getAttribute('style') || ''
        // 重新构建p标签（只保留最外层p + 原有样式 + 纯文本内容）
        p.innerHTML = ''
        p.textContent = textContent
        if (styleAttr) {
        p.setAttribute('style', styleAttr)
        }
    })

    // 步骤3：获取处理后的HTML
    processedHtml = tempDiv.innerHTML

    // 额外优化：清理多余的空行和空格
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
