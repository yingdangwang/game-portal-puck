import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Use relative base so built assets work both at root (/) and GitHub Pages subpaths (/<repo>/).
export default defineConfig({
  base: './',
  plugins: [react()],
})
