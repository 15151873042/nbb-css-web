import { fileURLToPath, URL } from 'node:url'

import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

import { createSvgIconsPlugin } from "vite-plugin-svg-icons";
import { resolve } from 'path'




// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd())
  const { VITE_API_URL } = env
  console.log('VITE_API_URL = ', VITE_API_URL)
  return {
    plugins: [
      createSvgIconsPlugin({
        iconDirs: [resolve(process.cwd(), "src/assets/svgs")],
        symbolId: "icon-[dir]-[name]",
        svgoOptions: true,
      }),
      vue(),
      vueDevTools(),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      },
    }
  }
})

