import { publicService } from '@/api/base';
// 测风塔数据列表
export async function getWindTowerList(data) {
    return await publicService.get('/admin-api/system/wind-tower/page', data);
}
// 新增测风塔数据
export async function addWindTower(data) {
    return await publicService.post('/admin-api/system/wind-tower/create', data,{__isModifyHeader:true});
}
// 删除测风塔数据
export async function deleteWindTower(id) {
    return await publicService.del(`/admin-api/system/wind-tower/delete/${id}`);
}
// 核对测风塔数据详情
export async function checkWindTowerDetail(id) {
    return await publicService.get(`/admin-api/system/wind-tower/collate-detail/${id}`);
}
//核对确认
export async function submitCheckWindTower(data) {
    return await publicService.put('/admin-api/system/wind-tower/update', data);
}
// 测风塔详情
export async function getWindTowerDetail(id) {
    return await publicService.get(`/admin-api/system/wind-tower/detail/${id}`);
}
// 电网现状列表
export async function getGridList(data) {
    return await publicService.post('/admin-api/system/power-grid-current/page', data);
}
// 新增电网现状
export async function addGrid(data) {
    return await publicService.post('/admin-api/system/power-grid-current/saveCurrentGrid', data);
}
// 新增电网现状-校验拐点坐标
export async function checkPointsExcel(data) {
    return await publicService.post('/admin-api/system/geology/checkPointsExcel', data, {__isModifyHeader:true});
}
// 禁用电网
export async function disableGrid(data) {
    return await publicService.post(`/admin-api/system/power-grid-current/updateGridStatus`,data);
}
// 电网详情
export async function getGridDetail(id) {
    return await publicService.get(`/admin-api/system/power-grid-current/info/${id}`);
}

// 更新电网现状
export async function updateGrid(data) {
    return await publicService.post('/admin-api/system/power-grid-current/updateCurrentGrid', data);
}
// 导入气候数据
export async function importClimateData(data) {
    return await publicService.post('/climate/temperature/import', data, {__isModifyHeader:true});
}