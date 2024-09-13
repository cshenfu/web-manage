import { publicService } from '@/api/base';
export async function getPageLogList(data) {
    return await publicService.post('/admin-api/system/log/getPageLogList', data);
}