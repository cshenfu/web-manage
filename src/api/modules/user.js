import { publicService } from '@/api/base';
// 新增用户
export async function createUser(data) {
    return await publicService.post('/admin-api/system/user/create', data);
}
// 删除用户
export async function createUser(data) {
    return await publicService.delete('/admin-api/system/user/delete', data);
}