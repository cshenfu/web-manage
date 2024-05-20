import {
    publicService
} from '@/api/base';
// 风电设备列表
export async function getwindPowerList(data) {
    return await publicService.get('/admin-api/device/list/page', data);
}
// 风电设备详情
export async function getwindPowerDetail(id) {
    return await publicService.get(`/admin-api/device/detail/${id}`);
}
// 删除风电设备
export async function delwindPower(id) {
    return await publicService.del(`/admin-api/device/delete/${id}`);
}
// 导入风机设备
export async function importwindPower(data) {
    return await publicService.post(`/admin-api/device/import`, data, {__isModifyHeader:true});
}