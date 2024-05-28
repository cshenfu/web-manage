import {
    publicService
} from '@/api/base';
// 新增套餐
export async function createPackage(data) {
    return await publicService.post('/admin-api/company/package/order/create', data);
}
// 客户套餐详情
export async function packageDetail(data) {
    return await publicService.get('/admin-api/company/package/detail', data);
}