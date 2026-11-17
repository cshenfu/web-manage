import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import * as path from 'path';
import VueJsx from '@vitejs/plugin-vue-jsx';

// https://vitejs.dev/config/
const env = process.env.NODE_ENV;
const dropConsole = env === 'production';

export default defineConfig({
    base: './',
    server: {
        // open: 'http://localhost:3201',
        port: 3201,
        host: true,
        // https: true,
        proxy: {
            '/api': {
                target: 'https://testmapi.wh-ge.com',
                changeOrigin: true,
                // secure: true, // 是否是https接口
                rewrite: (path) => path.replace(/^\/api/, ''),
            },
        },
    },
    css: {
        preprocessorOptions: {
            less: {
                javascriptEnabled: true,
                // additionalData: '@root-entry-name: default;',
            },
            scss: {
                silenceDeprecations: ['import'],
            },
            sass: {},
        },
    },
    resolve: {
        extensions: ['.ts', '.js', '.vue', '.json'],
        alias: [
            {
                find: '@',
                replacement: path.resolve(import.meta.dirname, './src'),
            },
        ],
    },
    plugins: [
        VueJsx(),
        vue({
            template: {
                compilerOptions: {
                    isCustomElement: (tag) => tag.startsWith('iconpark-'),
                },
            },
        }),
    ],
    build: {
        cssMinify: 'esbuild',
        chunkSizeWarningLimit: 3000,
        sourcemap: false,
        // Vite 8 默认用 oxc 压缩。生产构建去掉 console / debugger，和原来的 terser 一致。
        minify: 'oxc',
        manifest: false,
        rollupOptions: {
            onwarn(warning, warn) {
                if (
                    warning.code == 'EVAL' &&
                    /[\\/]node_modules[\\/]firebase[\\/]/.test(warning.id)
                )
                    return;
                warn(warning);
            },
            output: {
                hashCharacters: 'hex',
                minify: dropConsole
                    ? { compress: { dropConsole: true, dropDebugger: true } }
                    : undefined,
                manualChunks(id) {
                    if (id.includes('node_modules')) {
                        return id.toString().split('node_modules/')[1].split('/')[0].toString();
                    }
                },
                chunkFileNames: (chunkInfo) => {
                    const facadeModuleId = chunkInfo.facadeModuleId
                        ? chunkInfo.facadeModuleId.split('/')
                        : [];
                    const fileName1 = facadeModuleId[facadeModuleId.length - 2] || '[name]';
                    return `js/${fileName1}/[name].[hash].js`;
                },
                entryFileNames: 'js/[name].[hash].js',
                assetFileNames: '[ext]/[name].[hash:4].[ext]',
            },
        },
    },
});
