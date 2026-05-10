import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      Assets: path.resolve(__dirname, './src/Assets'),
      Components: path.resolve(__dirname, './src/Components'),
      components: path.resolve(__dirname, './src/components'),
      Context: path.resolve(__dirname, './src/Context'),
      Css: path.resolve(__dirname, './src/Css'),
      HOCs: path.resolve(__dirname, './src/HOCs'),
      Hooks: path.resolve(__dirname, './src/Hooks'),
      HttpServices: path.resolve(__dirname, './src/HttpServices'),
      Layout: path.resolve(__dirname, './src/Layout'),
      Pages: path.resolve(__dirname, './src/Pages'),
      Redux: path.resolve(__dirname, './src/Redux'),
      Routes: path.resolve(__dirname, './src/Routes'),
      Utils: path.resolve(__dirname, './src/Utils'),
    },
  },
})