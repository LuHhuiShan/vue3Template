import { defineConfig, loadEnv } from 'vite'
import AutoImport from 'unplugin-auto-import/vite';
import vue from '@vitejs/plugin-vue'
import path from 'path'

const BASE_URL = loadEnv(process.env.NODE_ENV as string, './').VITE_APP_URL;

export default defineConfig({

  plugins: [
    vue(),
    AutoImport({
      include: [
        /\.[tj]sx?$/,
        /\.vue$/,
        /\.vue\?vue/,
      ],
      imports: ['vue', "vue-router"],
      dts: 'auto-import.d.ts',
    }),
  ],
  base: './',
  resolve: {
    alias: {
      '~': path.resolve(__dirname, './'),
      '@': path.resolve(__dirname, 'src')
    }
  },
  server: {
    host: '0.0.0.0',
    port: 3001,
    open: true,
    proxy: {
      '/api': {
        target: `http://${BASE_URL}`,
        ws: true,
        changeOrigin: true,
        rewrite: (path) => path.replace(new RegExp(`^/api`), ''),
      },
    },
  },
})
