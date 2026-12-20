import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' يخلّي ملفات البيلد تشتغل من أي مسار فرعي،
// زي GitHub Pages (username.github.io/repo-name) من غير أي إعداد زيادة.
export default defineConfig({
  plugins: [react()],
  base: './',
  server: { port: 5173 },
  preview: { port: 4173 },
})
