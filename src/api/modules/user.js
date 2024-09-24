import { publicService } from '@/api/base';
import qs from 'qs'
// 新增用户
export async function createUser(data) {
    return await publicService.post('/admin-api/company/create', data);
}
// 用户列表
export async function getCompanyPage(data) {
    return await publicService.get('/admin-api/company/page', data);
}
// 重置密码
export async function resetCompanyPassword(data) {
    return await publicService.put('/admin-api/company/reset/password', data);
}
// 冻结-解冻用户服务状态 
export async function stopCompanyFreeze(data) {
    return await publicService.put('/admin-api/company/status/stop', data);
}
// 停用-启用账户状态
export async function stopCompanyStatus(data) {
    return await publicService.put('/admin-api/company/status/freeze', data);
}
// 获取客户详情
export async function getCompanyDetail(data) {
    return await publicService.get(`/admin-api/company/detail/${data}`);
}
// 所有公司列表
export async function getCompanySimpleList(data) {
    return await publicService.get('/admin-api/company/simple-list', data);
}
// 编辑客户
export async function updateCompany(data) {
    return await publicService.put('/admin-api/company/update', data);
}



// 查询设备列表
export async function getDeviceList(data) {
    return await publicService.post(`/admin-api/company/company-ukey/page`,data);
}
// 查询公司已绑定设备
export async function getCompanyDevice(data) {
    return await publicService.get(`/admin-api/company/get/company-ukey/`,data);
}
// 查询设备是否被绑定
export async function getDeviceIsBind(data) {
    return await publicService.get(`/admin-api/company/query/company-ukey/status/`,data);
}
// 客户添加绑定设备
export async function companyBindDevice(data) {
    return await publicService.post('/admin-api/company/rela/company-ukey', data);
}
// 客户添加绑定设备
export async function addBindDevice(data) {
    return await publicService.post('/admin-api/company/save/company-ukey', data);
}
// 查询未绑定的设备列表
export async function getNoRelaListDevice() {
    return await publicService.get(`/admin-api/company/query/company-ukey/noRelaList`);
}
// 更改设备状态
export async function updateDeviceStatus(data) {
    return await publicService.post('/admin-api/company/update/status/company-ukey', data);
}
// 删除绑定设备
export async function delBindDevice(data) {
    return await publicService.post('/admin-api/company/delete/company-ukey', data);
}





// 查询系统管理员
export async function getAdminList(data) {
    return await publicService.get(`/admin-api/company/get/system-contact/${data}`);
}
// 绑定系统管理员
export async function bindAdmin(data) {
    return await publicService.put('/admin-api/company/update/system-contact', data);
}
// 客户服务详情
export async function getCompanyServiceDetail(data) {
    return await publicService.get(`/admin-api/company/package/detail`,data);
}
// 客户服务订单分页列表
export async function getCompanyServiceOrderPage(data) {
    return await publicService.get(`/admin-api/company/package/order/page`,data);
}
// 客户服务明细分页列表
export async function getCompanyServiceDetailPage(data) {
    return await publicService.get(`/admin-api/company/package/detail/page`,data);
}

// 服务列表
export async function getPackageList(data) {
    return await publicService.get('/admin-api/company/package/page', data);
}
// 客户模糊搜索
export async function getCompanyLikeSearch(data) {
    return await publicService.get('/admin-api/company/query/company/like', data);
}