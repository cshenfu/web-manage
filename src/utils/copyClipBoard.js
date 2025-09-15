import { message } from "ant-design-vue";
export const copyClipBoard = (text) => {
    if (window.isSecureContext) {
        navigator.clipboard.writeText(text).then(res => {
            message.success("复制成功!");
        });
    } else {
        // 不安全域使用
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'absolute';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        message.success("复制成功!");
    }
}