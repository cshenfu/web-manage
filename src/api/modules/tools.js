import { publicService } from '@/api/base';
// 生成水印操作
export const generateWaterMark = async(params) => {
    return await publicService.post('/admin-api/basic/tool/watermark/create', params);
}
// 获取水印文件
export const getWaterMark = async(params) => {
    return await publicService.get('/admin-api/basic/tool/watermark/get', params);
}
// 暂停运营设置
export const pauseOperation = async(params) => {
    return await publicService.post('/admin-api/basic/tool/setErpStop', params);
}
// 获取暂停运营设置
export const getPauseOperation = async(params) => {
    return await publicService.get('/admin-api/basic/tool/getErpStopForAdmin');
}