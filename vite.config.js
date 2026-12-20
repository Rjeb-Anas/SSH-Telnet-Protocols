import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

const notices = readFileSync(new URL('./THIRD_PARTY_NOTICES.txt', import.meta.url), 'utf8')
export default defineConfig({
  base: './',
  plugins: [
    react(),
    viteSingleFile(),
    {
      name: 'third-party-notices',
      transformIndexHtml(html) {
        return html.replace('</body>', '<!--\n' + notices.replaceAll('--', '—') + '\n-->\n</body>')
      },
    },
  ],
})
