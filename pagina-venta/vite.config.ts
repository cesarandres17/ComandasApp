import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build` genera el sitio normal.
// `npm run build:preview` genera un único HTML autocontenido para compartir la vista previa.
export default defineConfig(({ mode }) => ({
  plugins: [vue(), tailwindcss(), ...(mode === 'singlefile' ? [viteSingleFile()] : [])],
}))
