import { publicService } from '@/api/base';
// 风电项目工具列表
export async function getWindToolsList(data) {
    return publicService.post('/admin-api/tt/project/list/page',data)
}
// 风电项目工具详情
export async function getWindToolsDetail(data) {
    return publicService.get('/admin-api/tt/project/get',data)
}
// 风电项目工具删除
export async function deletTTProject(projectId) {
    return publicService.get(`/admin-api/tt/project/deleteTTProject/${projectId})`)
}
// 风电项目工具终止
export async function stopWindProject(data) {
    return publicService.get(`/admin-api/tt/project/ttProjectStop)`,data)
}
// 预览获取项目详情
export async function getProjectPreviewDetail(projectId) {
    return await publicService.get('/admin-api/tt/project/detail/' + projectId);
}