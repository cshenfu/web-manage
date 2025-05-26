import { publicService } from '@/api/base';
// 光伏项目列表
export async function getLightProject(data) {
    return await publicService.get(`/admin-api/pv/project/list/page`,data);
}
//  光伏项目审核通过
export async function auditLightProject(projectId) {
    return await publicService.put(`/admin-api/pv/project/update-status/${projectId}`)
}
// 光伏项目详情
export async function getLightProjectDetail(projectId) {
    return await publicService.get(`/admin-api/pv/project/get/admin/${projectId}`);
}
// 光伏项目删除
export async function deleteLightProject(projectId) {
    return await publicService.del(`/admin-api/pv/project/delete/${projectId}`);
}
// 光伏项目建议书上传地形图文件
export async function uploadPvProjectGeoFile(data) {
    return await publicService.post('/admin-api/pv/project/proposal/topographic/file/upload', data, {__isModifyHeader:true});
}