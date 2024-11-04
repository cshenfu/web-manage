import { publicService } from '@/api/base';
// 生成水印操作
export const generateWaterMark = async(params) => {
    return await publicService.post('/admin-api/admin/system/base/tool/watermark/create', params);
}
// 获取水印文件
export const getWaterMark = async(params) => {
    return await publicService.get('/admin-api/admin/system/base/tool/watermark/get', params);
}
