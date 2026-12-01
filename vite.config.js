import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const memberFile = fileURLToPath(new URL('./member.json', import.meta.url))

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'publish-member-roster',
      apply: 'build',
      async buildStart() {
        this.addWatchFile(memberFile)
        this.emitFile({ type: 'asset', fileName: 'member.json', source: await readFile(memberFile) })
      },
    },
  ],
})
