import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// โหมดเดโม (npm run build:demo): ใช้ข้อมูลตัวอย่างในเบราว์เซอร์ ไม่ต้องมี backend
// ไฟล์ออกไปที่ dist-demo และอ้างไฟล์แบบ relative เพื่อเปิดจากลิงก์ไหนก็ได้
const demoHtml = {
  name: 'demo-html',
  transformIndexHtml: (html) => html
    .replace(/<link rel="icon"[^>]*>/, '<link rel="icon" type="image/svg+xml" href="./demo-icon.svg" />')
    .replace(/\s*<link rel="apple-touch-icon"[^>]*>/, '')
    .replace('</title>', '</title>\n    <meta name="claude:search" content="Prototype of a web system for reporting campus accidents and viewing accident statistics. Visitors fill in an accident report form with severity level 1-4 and photos; a demo admin views a dashboard of charts, searches the report list and exports it. Sample data only, no real records." />'),
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => mode === 'demo'
  ? {
      plugins: [react(), demoHtml],
      base: './',
      define: { 'import.meta.env.VITE_DEMO': JSON.stringify('1') },
      build: { outDir: 'dist-demo', emptyOutDir: true },
    }
  : { plugins: [react()] })
