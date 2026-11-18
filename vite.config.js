import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import * as path from 'path';
import VueJsx from '@vitejs/plugin-vue-jsx';
import { nodePolyfills } from 'vite-plugin-node-polyfills';

// https://vitejs.dev/config/
const env = process.env.NODE_ENV;
const dropConsole = env === 'production';

export default defineConfig({
    base: './',
    server: {
        port: 3201,
        host: true,
        proxy: {
            '/api': {
                target: 'https://testmapi.wh-ge.com',
                changeOrigin: true,
                rewrite: (path) => path.replace(/^\/api/, ''),
            },
        },
    },
    css: {
        preprocessorOptions: {
            less: {
                javascriptEnabled: true,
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
        // ============ 新增：Node Polyfill ============
        // 修复 @aws-sdk/lib-storage / s3-request-presigner / ali-oss / esdk-obs-browserjs
        // 引用了 Node 内置模块 buffer / stream / crypto 的问题
        nodePolyfills({
            globals: {
                Buffer: true,
                global: true,
                process: true,
            },
            include: ['buffer', 'stream', 'crypto', 'util', 'process', 'events'],
            protocolImports: true,
        }),
    ],
    build: {
        cssMinify: 'esbuild',
        chunkSizeWarningLimit: 3000,
        sourcemap: false,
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
                    if (!id.includes('node_modules')) return;

                    // 1. AWS SDK + smithy 必须整体切出，否则会碎成几十个 chunk 并循环引用
                    if (id.includes('@aws-sdk') || id.includes('@smithy')) {
                        return 'aws-sdk';
                    }
                    // 2. 其他云存储 SDK 独立切，方便定位问题
                    if (id.includes('ali-oss')) return 'ali-oss';
                    if (id.includes('esdk-obs-browserjs')) return 'esdk-obs';

                    // 3. 其他依赖按包名切（scoped 包取 @scope/name）
                    const rest = id.toString().split('node_modules/')[1];
                    if (!rest) return;
                    const parts = rest.split('/');
                    if (parts[0].startsWith('@')) {
                        return `${parts[0]}/${parts[1]}`.replace(/\//g, '_');
                    }
                    return parts[0];
                },
                chunkFileNames: 'js/[name].[hash].js',
                entryFileNames: 'js/[name].[hash].js',
                assetFileNames: '[ext]/[name].[hash:4].[ext]',
            },
        },
    },
});