import { publicService } from '@/api/base';
//获取全国地址信息
export async function getProvince() {
    return await publicService.get('/rpc-api/system/basearea/all/area');
}
// 生成文档随机唯一标识
export function uniqueIdentification() {
    const str = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    return String.prototype.toLocaleUpperCase.call(str);
}