import { publicService } from '@/api/base';
// 地质数据列表
export async function getGeologyList(data) {
    return await publicService.post('/admin-api/system/geology/page', data);
}
// 地质数据详情
export async function getGeologyDetail(data) {
    return await publicService.get('/admin-api/system/geology/info/', data);
}