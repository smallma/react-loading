import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: fileURLToPath(new URL('./lib/react-loading.js', import.meta.url)),
      name: 'Loading',
      formats: ['umd'],
      fileName: () => 'react-loading.js'
    },
    rolldownOptions: {
      external: ['react'],
      output: { globals: { react: 'React' } }
    }
  }
})
