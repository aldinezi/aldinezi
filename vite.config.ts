import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { profileMetadata } from './scripts/metadata.ts'

// https://vitejs.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  base: '/aldinezi/',
  plugins: [react(), tailwindcss(), !isSsrBuild && profileMetadata()],
  define: { __CV_YEAR__: new Date().getUTCFullYear() },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  build: {
    outDir: 'docs',
    assetsDir: 'assets',
    emptyOutDir: true,
  },
}))
