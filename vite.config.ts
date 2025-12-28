import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// https://vite.dev/config/
export default defineConfig(() => {
  if (process.env.DEV) {
    return {
      plugins: [svelte(), tailwindcss()],
    }
  } else {
    return {
      plugins: [svelte(), tailwindcss(), viteSingleFile()],
    }
  }
})
