import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  build: {
    // 打包时强制清空dist目录
    emptyOutDir: true,
  },
  // 禁用缓存
  cache: false,
  plugins: [vue()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  },
  server: {
    port: 5000,
    open: true,
    proxy: {
      '/api': {
        target: 'http://192.168.2.13:3000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '/api/v1')
      }
    }
  }
})


