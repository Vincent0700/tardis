import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

export default defineConfig({
  plugins: [
    pluginReact()
  ],
  resolve: {
    alias: {
      '@': './src',
    },
  },
  html: {
    template: './index.html',
  },
  server: {
    port: 4399,
    proxy: {
      '/api': {
        changeOrigin: true,
        target: 'http://127.0.0.1:4400',
      },
    },
  },
});
