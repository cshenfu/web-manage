import {
    publicService
} from '@/api/base';
// 所有套餐
export async function packageList(companyId) {
    return await publicService.get(`/admin-api/system/company/package/${companyId}`);
}
// 新增套餐
export async function createPackage(data) {
    return await publicService.post('/admin-api/system/company/package/order/create', data);
}
// 客户套餐详情
export async function packageDetail(data) {
    return await publicService.get('/admin-api/system/company/package/detail', data);
}
// 套餐订单分页列表
export async function packageOrder(data) {
    return await publicService.get('/admin-api/system/company/package/order/page', data);
}
// 套餐明细分页列表
export async function packageDetailList(data) {
    return await publicService.get('/admin-api/system/company/package/detail/page', data);
}
// 新增组合套餐
export async function packageComboCreate(data) {
    return await publicService.post('/admin-api/system/company/package/order/packCreate', data);
}