import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/', // o site fica na raiz do domínio (https://vexotecnologia.site) e do localhost
  plugins: [react()],
})
