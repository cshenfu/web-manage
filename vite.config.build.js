const { defineConfig, mergeConfig } = require('vite');
const baseConfig = require('./vite.config');

// https://vitejs.dev/config/
module.exports = mergeConfig(baseConfig, {
    // base: './whln-admin/',
    base: '/',
    build: {
        outDir: './dist',
    },
});
