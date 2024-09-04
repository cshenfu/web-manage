import { publicService } from '@/api/base';
// 线索列表
export const getPotentialList = async(params) => {
    return await publicService.post('/admin-api/system/customer/potential/list/page', params);
}
// 线索跟进
export const saveCustomerFollow = async(params)=> {
    return await publicService.post('/admin-api/system/customer/potential/saveCustomerPotentialFellow', params);
}
// 线索跟进详情
export const getCustomerPotentialFellowByPotentialId = async(params)=> {
    return await publicService.get('/admin-api/system/customer/potential/getCustomerPotentialFellowByPotentialId', params);
}
// 线索数据统计
export const getPotentialStatistics = async(params)=> {
    return await publicService.get('/admin-api/system/customer/potential/getEveryStatusSize', params);
}
// 上传客户试用信息
export async function createPotentialUser(data) {
    return await publicService.post('/admin-api/system/customer/potential/save', data);
}
// 线索详情
export async function getCustomerPotentialById(data) {
    return await publicService.get('/admin-api/system/customer/potential/getCustomerPotentialById', data);
}
// 更新线索
export async function updateClue(data) {
    return await publicService.post('/admin-api/system/customer/potential/update', data);
}


