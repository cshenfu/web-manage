

const requestConfig = {
    development: {
        publicServiceUrl: 'https://i-testmapi.wh-ge.com/',
        // publicServiceUrl: 'https://mapi-ali.wh-ge.com/',
        // publicServiceUrl: 'http://120.46.205.206:10004/',
    },
    test: {
        publicServiceUrl: 'https://i-testmapi.wh-ge.com/',
        // publicServiceUrl: ' http://120.46.205.206:10004/',
    },
    production: {
        publicServiceUrl: 'https://i-mapi-ali.wh-ge.com/',
    },
    'k8s-test': {
        publicServiceUrl: 'https://devk8sapi.enableai.cn',
    },
};

export function getEnvUrl() {
    const env = process.env.NODE_ENV;

    console.log('config.ts:28 ==> env-->', env);

    return requestConfig[env];
}
