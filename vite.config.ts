import { reactRouter } from '@react-router/dev/vite'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// BASE_PATH is "/" for https://<user>.github.io and "/<repo>/" for a project site.
// The deploy workflow sets it from GitHub Pages; locally it defaults to "/".
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [tailwindcss(), reactRouter()],
})
