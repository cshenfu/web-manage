
import { publicService } from '@/api/base';
// 代理管理列表
export const getAgentList = async(params) => {
    return await publicService.get('/admin-api/basic/customer/agent/page', params);
}
// 新增代理
export const addAgent = async(params) => {
    return await publicService.post('/admin-api/basic/customer/agent/create', params);
}
// 更新代理
export const updateAgent = async(params) => {
    return await publicService.put('/admin-api/basic/customer/agent/update', params);
}
// 代理详情
export const getAgentDetail = async(id) => {
    return await publicService.get(`/admin-api/basic/customer/agent/get/${id}`,);
}
// 重置密钥
export const resetSecret = async(id) => {
    return await publicService.put(`/admin-api/basic/customer/agent/reset-secret/${id}`,);
}
// 代理管理所有列表
export const getAllAgentList = async (data)=> {
    return await publicService.get('/admin-api/basic/customer/agent/simple-list',data);
}