import { publicService } from '@/api/base';
// 新增用户
export async function createUser(data) {
    return await publicService.post('/admin-api/system/user/create', data);
}
// 用户列表
export async function getUserList(data) {
    return await publicService.get('/admin-api/system/user/page', data);
}
