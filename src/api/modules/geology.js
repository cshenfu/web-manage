import {
    publicService
} from '@/api/base';
// 地质数据列表
export async function getGeologyList(data) {
    return await publicService.post('/admin-api/system/geology/page', data);
}
// 地质数据详情
// export async function getGeologyDetail(data) {
//     return await publicService.get('/admin-api/system/geology/info/', data);
// }
// 地质数据详情(new)
export async function getGeologyDetail(data) {
    return await publicService.post('/rpc-api/system/basearea/geology/getGeologyByProjectInfo', data);
}
// 新增地质数据
export async function createGeology(data) {
    return await publicService.post('/admin-api/system/geology/saveGeology', data);
}
// 新增地质文件数据
export async function submitFileGeology(data) {
    return await publicService.post('/admin-api/system/geology/saveGeologyFile', data);
}
// 验证坐标文件
