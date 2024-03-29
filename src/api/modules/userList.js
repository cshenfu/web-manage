import { publicService } from '@/api/base';
// 账号列表
export const getUserList = async(params) => {
    return await publicService.post('/posts', params);
}
