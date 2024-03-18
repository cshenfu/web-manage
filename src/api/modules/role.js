import { publicService } from '@/api/base';
// 新增角色
export async function createRole(data) {
    return await publicService.post('/admin-api/system/role/create', data);
}