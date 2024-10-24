import { publicService } from '@/api/base';
// 项目风机主要数据
export async function getDeviceData(projectId) {
    return await publicService.get(`/admin-api/system/project/device/${projectId}`);
}
// 选定机型发电量表
export async function getPowerList(projectId) {
    return await publicService.get(`/admin-api/system/project/device/powerList/${projectId}`);
}
// 项目设备点位
export async function getDevicePoint(projectId) {
    return await publicService.get(`/admin-api/system/project/device/devicePoint/${projectId}`);
}
// 项目发电量调整
export async function adjustPower(data) {
    return await publicService.post(`/admin-api/system/project/device/cas/import-power-excel`, data,{__isModifyHeader:true});
}