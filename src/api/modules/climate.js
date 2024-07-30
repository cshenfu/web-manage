
import { publicService } from '@/api/base';
// 雷暴列表
export const getThunderstormList = async(params) => {
    return await publicService.get('/admin-api/climate/thunderstorm/page', params);
}
// 雷暴详情
export const  getThunderstormDetail = async(id) => {
    return await publicService.get(`/admin-api/climate/thunderstorm/get/${id}`);
}
// 酸雨列表
export const getDryRainList = async(params) => {
    return await publicService.get('/admin-api/climate/acid-rain/page', params);
}
// 酸雨详情
export const  getDryRainDetail = async(id) => {
    return await publicService.get(`/admin-api/climate/acid-rain/get/${id}`);
}
// 温度列表
export const getTemperatureList = async(params) => {
    return await publicService.get('/admin-api/climate/temperature/page', params);
}
// 温度详情
export const getTemperatureDetail = async(id) => { 
    return await publicService.get(`/admin-api/climate/temperature/get/${id}`);
}
// 风压列表
export const getWindPressureList = async(params) => {
    return await publicService.get('/admin-api/climate/wind-pressure/page', params);
}
//  风压详情
export const getWindPressureDetail = async(id) => {
    return await publicService.get(`/admin-api/climate/wind-pressure/get/${id}`);
}