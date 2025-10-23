import { publicService } from '@/api/base';
//获取项目的主要过程数据
export async function getResourceManage(projectId) {
    return await publicService.get(`/admin-api/wind/project/process/data/${projectId}`);
}
//更新保存项目过程数据
export async function updateProcessData(data) {
    return await publicService.post(`/admin-api/wind/project/process/updateBatchProjectReportProcessData`, data);
}