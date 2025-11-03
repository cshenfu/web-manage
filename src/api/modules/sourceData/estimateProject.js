import { publicService } from '@/api/base';
// 概算模板列表
export async function getEstimateProjectList(data) {
    return await publicService.post(`/admin-api/basic/estimateTemplate/list/page`, data);
}
// 概算模板详情
export async function getEstimateProjectDetail(id) {
    return await publicService.get(`/admin-api/basic/estimateTemplate/getEstimateTemplateDetail/${id}`);
}
// 概算模板新增-编辑-复制
export async function createEstimateProject(data) {
    return await publicService.post(`/admin-api/basic/estimateTemplate/createOrUpdate`, data);
}
// 概算模板删除
export async function deleteEstimateProject(id) {
    return await publicService.post(`/admin-api/basic/estimateTemplate/delete/${id}`);
}
// 施工服务工程树结构数据
export async function getConstructionServiceTree(estimateTemplateId) {
    return await publicService.get(`/admin-api/basic/constructionAuxiliary/getConstructionAuxiliaryTree/${estimateTemplateId}`);
}
// 保存施工服务工程树结构数据
export async function saveConstructionServiceTree(data) {
    return await publicService.post(`/admin-api/basic/constructionAuxiliary/saveConstructionAuxiliaryTree`, data);
}