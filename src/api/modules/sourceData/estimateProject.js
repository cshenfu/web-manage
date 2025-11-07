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
// 设备及安装树结构数据
export async function getDeviceInstallTree(estimateTemplateId) {
    return await publicService.get(`/admin-api/basic/equipmentInstall/getEquipmentInstallTree/${estimateTemplateId}`);
}
// 保存设备及安装树结构数据
export async function saveDeviceInstallTree(data) {
    return await publicService.post(`/admin-api/basic/equipmentInstall/saveEquipmentInstallTree`, data);
}
// 建筑工程树结构数据
export async function getConstructionTree(estimateTemplateId) {
    return await publicService.get(`/admin-api/basic/buildEngineer/getBuildEngineerTree/${estimateTemplateId}`);
}
// 保存建筑工程树结构数据
export async function saveConstructionTree(data) {
    return await publicService.post(`/admin-api/basic/buildEngineer/saveBuildEngineerTree`, data);
}
// 其他费用树结构数据
export async function getOtherCostTree(estimateTemplateId) {
    return await publicService.get(`/admin-api/basic/otherFee/getOtherFeeTree/${estimateTemplateId}`);
}
// 保存其他费用树结构数据
export async function saveOtherCostTree(data) {
    return await publicService.post(`/admin-api/basic/otherFee/saveOtherFeeTree`, data);
}


// 添加定额时候查询是否存在替换项
export async function getReplaceItem(quotaCatalogId, quotaCode) {
    return await publicService.get(`/admin-api/basic/quota-price/getQuotaSwapPriceByQuotaCode/${quotaCatalogId}/${quotaCode}`);
}
// 根据定额编码查询所有的单价
export async function getQuotaPriceByCode(quotaCatalogId, quotaCode) {
    return await publicService.get(`/admin-api/basic/quota-price/getEstimatePriceByQuotaCode/${quotaCatalogId}/${quotaCode}`);
}
// 根据费用id和定额code查询单个定额的单价
export async function getQuotaPriceByQuotaCode(quotaCatalogId,estimateItemId,itemType, quotaCode) {
    return await publicService.get(`/admin-api/basic/quota-price/getEstimatePriceByEstimateItemId/${quotaCatalogId}/${estimateItemId}/${itemType}/${quotaCode}`);
}