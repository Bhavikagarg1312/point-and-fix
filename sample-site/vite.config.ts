import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import pointAndFix from '../packages/vite-plugin/index.js'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.PF_BASE ?? '/',
  plugins: [pointAndFix(), react()],
})
