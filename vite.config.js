import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/', // o site fica na raiz do domínio (https://vexotecnologia.site) e do localhost
  plugins: [react()],
  build: { assetsInlineLimit: 0 }, // imagens pequenas ficam em arquivos, e não dentro do JavaScript
  define: { __BUILD_YEAR__: new Date().getFullYear() }, // rodapé
})
