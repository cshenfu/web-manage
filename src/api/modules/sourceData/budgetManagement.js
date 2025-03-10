import { publicService } from '@/api/base';
// 定额目录列表
export function getQuotaCatalogList(params) {
    return publicService.post('/admin-api/basic/quota-catalog/list/page', params);
}
// 导入定额
export function importQuota(params) {
    return publicService.post('/admin-api/basic/quota/import', params,{__isModifyHeader:true});
}
// 查询定额分类树
export function getQuotaCategoryTree (quotaCatalogId) {
    return publicService.get(`/admin-api/basic/quota/getQuotaTree/${quotaCatalogId}`)
}
// 查询定额信息列表
export function getQuotaList(params) {
    return publicService.post('/admin-api/basic/quota/list/page', params);
}
// 查询定额详情
export function getQuotaDetail(quotaCatalogId,quotaCode) {
    return publicService.get(`/admin-api/basic/quota/getQuotaInfoById/${quotaCatalogId}/${quotaCode}`)
}
// 查询定额清单信息
export function getQuotaPriceByCode (quotaCatalogId,quotaCode) {
    return publicService.get(`/admin-api/basic/quota-price/getQuotaPriceByCode/${quotaCatalogId}/${quotaCode}`)
}

// 查询基础单价列表
export function getBasePriceList(params) { 
    return publicService.post('/admin-api/basic/basic-unit-price/list/page', params);
}
// 导入基础单价数据
export function importBasePrice(params) {
    return publicService.post ('/admin-api/basic/basic-unit-price/import', params,{__isModifyHeader:true});
}
// 查询基础单价分类树
export function getBasicUnitPriceTree (quotaCatalogId) {
    return publicService.get(`/admin-api/basic/basic-unit-price/getBasicUnitPriceTree/${quotaCatalogId}`)
}
// 查询基础单价列表
export function getBasicUnitPriceDetail (quotaCatalogId,unitPriceCode) {
    return publicService.get(`/admin-api/basic/basic-unit-price/detail/${quotaCatalogId}/${unitPriceCode}`)
}
// 查询定额编码查询单价清单
export function getBasicPriceInfoByCode(quotaCatalogId,unitPriceCode) {
    return publicService.get(`/admin-api/basic/price/getBasicPriceInfoByCode/${quotaCatalogId}/${unitPriceCode}`);
}