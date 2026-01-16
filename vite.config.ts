import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
//   server: {
//   proxy: {
//     '/reservations': {
//       target: 'http://localhost:3000',
//       changeOrigin: true
//     },
//     '/email-settings': {
//       target: 'http://localhost:3000',
//       changeOrigin: true
//     },
//     '/availability-calendar': {
//       target: 'http://localhost:3000',
//       changeOrigin: true
//     },
//     '/dashboard': {
//       target: 'http://localhost:3000',
//       changeOrigin: true
//     },
//     '/equipment-history': {
//       target: 'http://localhost:3000',
//       changeOrigin: true
//     }
//   }
// }

})
