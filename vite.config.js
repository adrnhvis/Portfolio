import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { cpSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = fileURLToPath(new URL('.', import.meta.url))

/**
 * Keeps the original `data/` folder untouched while making it available
 * at `/data/...` in dev and in the production build (`dist/data/...`).
 */
function copyPortfolioData() {
  return {
    name: 'copy-portfolio-data',
    apply: 'build',
    closeBundle() {
      const source = resolve(rootDir, 'data')
      const target = resolve(rootDir, 'dist/data')
      if (existsSync(source)) {
        cpSync(source, target, { recursive: true })
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), copyPortfolioData()],
  server: {
    port: 5173,
  },
  preview: {
    port: 4173,
  },
  build: {
    target: 'es2020',
    sourcemap: false,
  },
})
