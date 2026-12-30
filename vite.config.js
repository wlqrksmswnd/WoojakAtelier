import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages는 /WoojakAtelier/ 아래에서 열린다. Vercel과 로컬은 그대로 /를 쓴다.
  base: globalThis.process.env.BASE_PATH ?? '/',
  plugins: [react()],
})
