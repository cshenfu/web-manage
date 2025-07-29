import { publicService } from '@/api/base';
// 项目列表
export async function getProjectList(data) {
    return await publicService.get('/admin-api/wind/project/list/page', data);
}
// 项目详情
export async function getProjectDetail(data) {
    return await publicService.get('/admin-api/wind/project/get/' + data);
}
// 重新计算
export async function againProject(data) {
    return await publicService.put('/admin-api/wind/project/again/' + data);
}
// 重启计算
export async function restartProject(data) {
    return await publicService.put('/admin-api/wind/project/restart/' + data);
}
// 继续计算
export async function continueProject(id) {
    return await publicService.put(`/admin-api/wind/project/revise/goon/${id}`);
}
// 终止计算
export async function stopProject(data) {
    return await publicService.put('/admin-api/wind/project/stop' , data);
}
// 调整队列
export async function updateQueue(data) {
    return await publicService.put('/admin-api/wind/project/update-queue', data);
}
// 资源下载
export async function downloadReportFile(data) {
    return await publicService.get('/admin-api/wind/project/report/resource/list/' + data);
}
// 审核项目
export async function updateStatus(data) {
    return await publicService.put(`/admin-api/wind/project/update-status/${data}`);
}
// 项目删除
export async function deleteProject(data) {
    return await publicService.post(`/admin-api/wind/project/delete`,data,{__isModifyHeader:true});
}
// 报告替换
export async function replaceReport(data) {
    return await publicService.post('/admin-api/wind/project/report/file/update', data,{__isModifyHeader:true});
}
// 重新生成报告
export async function replaceReportFileAgain(projectId) {
    return await publicService.get(`/admin-api/wind/project/report/generate/again/${projectId}`)
}
// 项目设备发电量审核列表
export async function getReviseListPage (data) {
    return await publicService.get('/admin-api/wind/project/revise/list/page', data);
}
// 项目设备发电量详情
export async function getReviseDetail (projectId) {
    return await publicService.get('/admin-api/wind/project/revise/get/' + projectId);
}
// 项目发电量调整
export async function updateRevise(data) {
    return await publicService.put(`/admin-api/wind/project/revise/update`,data);
}
// 任务队列列表
export async function getQueueList(data) {
    return await publicService.post('/admin-api/basic/queue/admin/queueList', data);
}
// 重新发送
export async function resendTask(data) {
    return await publicService.get(`/admin-api/basic/queue/admin/restartRemoveQueueList/${data.reverseAppCode}/${data.projectId}`);
}
// 置顶
export async function topUpQueue(data) {
    return await publicService.get(`/admin-api/basic/queue/admin/setElementToTo/${data.reverseAppCode}/${data.projectId}`);
}
// 删除任务
export async function deleteTask(data) {
    return await publicService.get(`/admin-api/basic/queue/admin/removeAppLock/${data.reverseAppCode}/${data.projectId}`);
}
// 模型切换
export async function changeModel(data) {
    return await publicService.put(`/admin-api/wind/project/model-change/${data.projectId}/${data.model}`)
}
// 排队中的数据 取消操作
export async function cancelProjectQueue(data) {
    return await publicService.get(`/admin-api/basic/queue/admin/cancelProjectInLineUpQueue/${data.reverseAppCode}/${data.projectId}`);
}