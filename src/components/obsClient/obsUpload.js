import {
    ref
} from 'vue';
import {
    obsClientInfo
} from '@/assets/js/static';
import {
    getCertificate
} from '@/api/modules/public.js';
import ObsClient from 'esdk-obs-browserjs';
export function useObsUpload() {
    // const bucketname = 'test-dt';
    const bucketname = obsClientInfo.bucketname;
    const objectname = ref('');
    const urlPath = ref('');
    const processSize = ref(0);
    const UploadId = ref('');
    const isEnd = ref(false);
    let cp = ref();
    let hook = ref();
    let obsClient = null;
    obsClient = new ObsClient({
        access_key_id: obsClientInfo.ak ||  infos['ak'], // ak
        secret_access_key: obsClientInfo.sk || infos['sk'], // sk
        // security_token: infos['securityToken'],
        server: obsClientInfo['endPoint'], // endPoint
    });

    const getObsClient = async () => {
        // 临时token逻辑
        // await getCertificate().then(res => {
        //     if (res && res.data) {
        //         const infos = {
        //             ak: res.data.access,
        //             sk: res.data.secret,
        //             securityToken: res.data.securityToken,
        //             endPoint: obsClientInfo.endPoint,
        //         }
        //         sessionStorage.setItem('obsInfo', JSON.stringify(infos));
        //         obsClient = new ObsClient({
        //             access_key_id: infos['ak'], // ak
        //             secret_access_key: infos['sk'], // sk
        //             security_token: infos['securityToken'],
        //             server: infos['endPoint'], // endPoint
        //         });
        //     }
        // })
        // 永久token逻辑
                const infos = {
                    ak: obsClientInfo['ak'],
                    sk: obsClientInfo['sk'],
                    securityToken: '',
                    endPoint: obsClientInfo.endPoint,
                }
                sessionStorage.setItem('obsInfo', JSON.stringify(infos));
                obsClient = new ObsClient({
                    access_key_id: obsClientInfo.ak ||  infos['ak'], // ak
                    secret_access_key: obsClientInfo.sk || infos['sk'], // sk
                    // security_token: infos['securityToken'],
                    server: infos['endPoint'], // endPoint
                });
    }
    // if (!sessionStorage.getItem('obsInfo')) {
    //     getObsClient();
    // } else {
    //     const infos = JSON.parse(sessionStorage.getItem('obsInfo'));
    //     if (new Date().getTime() < infos.expiresAt) {
    //         // 临时token还在有效期
    //         obsClient = new ObsClient({
    //             access_key_id: obsClientInfo.ak ||  infos['ak'], // ak
    //             secret_access_key: obsClientInfo.sk || infos['sk'], // sk
    //             // security_token: infos['securityToken'],
    //             server: infos['endPoint'], // endPoint
    //         });
    //     } else {
    //         getObsClient();
    //     }
    // }
    const uploadFile = async (files, storePath) => {
        const file = files;
        // objectname.value = (storePath ? storePath : 'one-step2/point-file/custom/') + file.name;
        objectname.value = (sessionStorage.getItem('obsPath')
        ? sessionStorage.getItem('obsPath')  : 'one-step2/point-file/custom/') + file.name;
        console.log(objectname.value);
        // 判断文件的大小选择合适的上传方式
        if (file.size < 1024 * 1024 * 5) {
            console.log('小于5MB，使用简单上传', obsClient);
            return new Promise((resolve, reject) => {
                // 小于5MB，使用简单上传
                obsClient.putObject({
                        Bucket: bucketname,
                        Key: objectname.value, // 路径+文件名
                        SourceFile: file,
                        ACL: 'public-read',
                        ProgressCallback: function (transferredAmount, totalAmount, totalSeconds) {
                            // processSize.value =Math.floor((transferredAmount * 100.0) / totalAmount);
                            processSize.value = (transferredAmount * 100.0) / totalAmount;
                            console.log('transferredAmount', processSize.value);
                            // console.log((transferredAmount * 1.0) / totalSeconds / 1024);
                            // console.log((transferredAmount * 100.0) / totalAmount);
                        },
                    },
                    (err, result) => {
                        if (err) {
                            console.log(err);
                        }
                        resolve(result);
                        // console.log(url, '结果', result);
                    },
                );
            }).then(async (res) => {
                return new Promise(async (resolve, reject) => {
                    await getFileUrl();
                    let file = res;
                    // file.obsPath = urlPath.value;
                    // 公共桶拼接返回永久路径
                    file.obsPath = `https://${obsClientInfo.bucketname}.${obsClientInfo.endPointShort}/${objectname.value}`;
                    console.log('res---+++', file);
                    resolve(file);
                });
            }).catch((err) => {
                console.log('err', err);

            });
        } else {
            return await uploadToObs(file);
        }
    };
    // 断点续传
    const uploadToObs = async (file) => {
        isEnd.value = false;
        // let cp;
        // let hook;
        // 断点续传
        console.log(obsClient);
        return new Promise((resolve, reject) => {
            obsClient.uploadFile({
                    Bucket: bucketname,
                    Key: objectname.value, // 路径+文件名
                    SourceFile: file,
                    PartSize: 5 * 1024 * 1024,
                    ProgressCallback: function (transferredAmount, totalAmount, totalSeconds) {
                        // processSize.value =Math.floor((transferredAmount * 100.0) / totalAmount);
                        processSize.value = (transferredAmount * 100.0) / totalAmount;
                        // console.log((transferredAmount * 1.0) / totalSeconds / 1024);
                        // console.log((transferredAmount * 100.0) / totalAmount);
                    },
                    EventCallback: function (eventType, eventParam, eventResult) {
                        // 处理事件响应
                        UploadId.value = eventParam.uploadId;
                        objectname.value = eventParam.key;
                    },
                    ResumeCallback: function (resumeHook, uploadCheckpoint) {
                        // 获取取消断点续传上传任务控制参数
                        hook.value = resumeHook;
                        // 记录断点
                        cp.value = uploadCheckpoint;
                    },
                },
                function (err, result) {
                    const resultInfo = uploadEvent(err, result)
                    resultInfo ? resolve(resultInfo) : reject();
                },
            );

        }).then((res) => {
            return new Promise(async (resolve, reject) => {
                // await getFileUrl();
                let file = res;
                file.obsPath = `https://${obsClientInfo.bucketname}.${obsClientInfo.endPointShort}/${objectname.value}`;
                resolve(file);
            });
        }).catch((err) => {
            console.log('err', err);
        })
    };
    const uploadEvent = function (err, result) {
        if (err) {
            if (isEnd.value) {
                processSize.value = 0;
                UploadId.value && obsClient.abortMultipartUpload({
                    Bucket: bucketname,
                    Key: objectname.value,
                    UploadId: UploadId.value,
                }, function (err, result) {
                    if (err) {
                        console.error('Error-->' + err);
                    } else {
                        console.log('Status-->' + result.CommonMsg.Status);
                    }
                })
                return false
            }
            obsClient.uploadFile({
                    UploadCheckpoint: cp.value,
                    ProgressCallback: function (
                        transferredAmount,
                        totalAmount,
                        totalSeconds,
                    ) {
                        // console.log((transferredAmount * 100.0) / totalAmount);
                        processSize.value = (transferredAmount * 100.0) / totalAmount;
                        // processSize.value = Math.floor((transferredAmount * 100.0) / totalAmount);
                    },
                    EventCallback: function (eventType, eventParam, eventResult) {
                        // 处理事件响应
                    },
                },
                function (err, result) {
                    if (err) {
                        console.error('Error-->' + err);
                    } else {
                        if (result.CommonMsg.Status < 300) {
                            resolve(result);
                            console.log(
                                'RequestId-->' + result.InterfaceResult.RequestId,
                            );
                            console.log('Bucket-->' + result.InterfaceResult.Bucket);
                            console.log('Key-->' + result.InterfaceResult.Key);
                            console.log(
                                'Location-->' + result.InterfaceResult.Location,
                            );
                        } else {
                            console.log('Code-->' + result.CommonMsg.Code);
                            console.log('Message-->' + result.CommonMsg.Message);
                        }
                    }
                },
            );
        } else {
            if (result.CommonMsg.Status < 300 && result.InterfaceResult) {
                console.log(result);
                console.log('RequestId-->' + result.InterfaceResult.RequestId);
                // resolve(result);
                return result;
            }
        }
    }
    // 获取文件的url
    const getFileUrl = async (filePath) => {
        // if (!sessionStorage.getItem('obsInfo')) {
        //     await getObsClient();
        // } else {
        //     const infos = JSON.parse(sessionStorage.getItem('obsInfo'));
        //     if (new Date().getTime() < infos.expiresAt) {
        //         obsClient = new ObsClient({
        //             access_key_id: obsClientInfo.ak ||  infos['ak'], // ak
        //             secret_access_key: obsClientInfo.sk || infos['sk'], // sk
        //             // security_token: infos['securityToken'],
        //             server: infos['endPoint'], // endPoint
        //         });
        //     } else {
        //         await getObsClient();
        //     }
        // }
        return new Promise((resolve, reject) => {
            console.log('filePath======obsClient', obsClient);
            obsClient.getObject({
                Bucket: bucketname,
                Key: filePath ? filePath : objectname.value, // 路径+文件名
                SaveByType: 'file',
            },
            function (err, result) {
                if (err) {
                    console.error('Error-->' + err);
                } else {
                    console.log('Status-->', result.InterfaceResult);
                    if (result.CommonMsg.Status < 300 && result.InterfaceResult) {
                        // 获取下载对象的路径
                        console.log(result.InterfaceResult.Content.SignedUrl);
                        urlPath.value = result.InterfaceResult.Content.SignedUrl;
                        resolve(result.InterfaceResult.Content.SignedUrl)
                    } else {
                        console.log('Status-->', result.InterfaceResult);
                        if (result.CommonMsg.Status < 300 && result.InterfaceResult) {
                            // 获取下载对象的路径
                            console.log(result.InterfaceResult.Content.SignedUrl);
                            urlPath.value = result.InterfaceResult.Content.SignedUrl;
                            resolve(result.InterfaceResult.Content.SignedUrl)
                        } else {
                            urlPath.value = '';
                        }
                    }
                }
            },
        )}).then((res) => {
            return res
        })
    };
    // 手动取消上传任务
    const abortUpload = () => {
        isEnd.value = true;
        hook.value.cancel();
    }
    return {
        uploadFile,
        processSize,
        getFileUrl,
        urlPath,
        abortUpload
    };
}