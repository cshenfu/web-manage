import { publicService } from '@/api/base';
// 上传模版
export async function templateUpload(data) {
    return await publicService.post('/admin-api/template/upload', data,{__isModifyHeader:true});
}
// 模版列表
export async function templateList(data) {
    return await publicService.get('/admin-api/template/page', data);
}
// 更新模版
export async function templateUpdate(data) {
    return await publicService.post('/admin-api/template/update', data);
}
// 取消上传
export async function templateCancel(data) {
    return await publicService.post('/admin-api/template/cancel', data);
}
// 历史版本
export async function templateHistory(data) {
    return await publicService.get('/admin-api/template/historyPage', data);
}