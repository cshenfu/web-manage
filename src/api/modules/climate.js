
import { publicService } from '@/api/base';
// 雷暴列表
export const getThunderstormList = async(params) => {
    return await publicService.get('/admin-api/basic/climate/thunderstorm/page', params);
}
// 雷暴详情
export const  getThunderstormDetail = async(id) => {
    return await publicService.get(`/admin-api/basic/climate/thunderstorm/get/${id}`);
}
// 新增雷暴
export async function addThunderstorm(data) {
    return await publicService.post('/admin-api/basic/climate/thunderstorm/create', data);
}
// 雷暴删除
export const  deleteThunderstorm = async(id) => {
    return await publicService.del(`/admin-api/basic/climate/thunderstorm/delete/${id}`)
}
// 更新雷暴
export async function updateThunderstorm(data) { 
    return await publicService.put('/admin-api/basic/climate/thunderstorm/update', data);
}
// 酸雨列表
export const getDryRainList = async(params) => {
    return await publicService.get('/admin-api/basic/climate/acid-rain/page', params);
}
// 酸雨详情
export const  getDryRainDetail = async(id) => {
    return await publicService.get(`/admin-api/basic/climate/acid-rain/get/${id}`);
}
// 酸雨新增
export const addDryRain = async(data) => {
    return await publicService.post('/admin-api/basic/climate/acid-rain/create', data);
}
// 酸雨更新
export const updateDryRain = async(data) => {
    return await publicService.put('/admin-api/basic/climate/acid-rain/update', data);
}
// 酸雨删除
export const deleteDryRain = async(id) => {
    return await publicService.del(`/admin-api/basic/climate/acid-rain/delete/${id}`)
}
// 温度列表
export const getTemperatureList = async(params) => {
    return await publicService.get('/admin-api/basic/climate/temperature/page', params);
}
// 温度详情
export const getTemperatureDetail = async(id) => { 
    return await publicService.get(`/admin-api/basic/climate/temperature/get/${id}`);
}
// 温度新增
export const addTemperature = async(data) => {
    return await publicService.post('/admin-api/basic/climate/temperature/create', data);
}
// 温度删除
export const deleteTemperature = async(id) => {
    return await publicService.del(`/admin-api/basic/climate/temperature/delete/${id}`)
}
// 温度更新
export const updateTemperature = async(data) => {
    return await publicService.put('/admin-api/basic/climate/temperature/update', data);
}
// 风压列表
export const getWindPressureList = async(params) => {
    return await publicService.get('/admin-api/basic/climate/wind-pressure/page', params);
}
// 新增风压
export async function addWindPressure(data) {
    return await publicService.post('/admin-api/basic/climate/wind-pressure/create', data);
}
// 风压更新
export async function updateWindPressure(data) {
    return await publicService.put('/admin-api/basic/climate/wind-pressure/update', data);
}
//  风压详情
export const getWindPressureDetail = async(id) => {
    return await publicService.get(`/admin-api/basic/climate/wind-pressure/get/${id}`);
}
// 风压删除
export const deleteWindPressure = async(id) => {
    return await publicService.del(`/admin-api/basic/climate/wind-pressure/delete/${id}`)
}
// 当前城市级别是否包含数据
export async function isHaveDataByAreaBizStatus(data) {
    return await publicService.get('/admin-api/basic/area/biz/status', data);
}
// 雪压列表
export const getSnowPressureList = async(params) => {
    return await publicService.get('/admin-api/basic/climate/snow-pressure/page', params);
}
// 降水列表
export const getRainFallList = async(params) => {
    return await publicService.get('/admin-api/basic/climate/rainfall/page', params);
}
// 沙尘暴列表
export const getDustStormList = async(params) => {
    return await publicService.get('/admin-api/basic/climate/dustDay/page', params);
}
// 风速度
export const getWindSpeedList = async(params) => {
    return await publicService.get('/admin-api/basic/climate/wind-speed/page', params);
}
// 雾列表
export const getFogList = async(params) => {
    return await publicService.get('/admin-api/basic/climate/fog/page', params);
}
