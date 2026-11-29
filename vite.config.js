
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'
import { readdirSync, cpSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('.', import.meta.url))

function getHtmlFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = resolve(directory, entry.name)

    if (entry.isDirectory()) {
      return getHtmlFiles(fullPath)
    }

    return entry.isFile() && entry.name.endsWith('.html') ? [fullPath] : []
  })
}

// Copy the original folders into docs after build
function copyOriginalFolders() {
  return {
    name: 'copy-original-folders',
    closeBundle() {
      cpSync(resolve(root, 'assets'), resolve(root, 'docs/assets'), {
        recursive: true,
      })

      cpSync(resolve(root, 'src'), resolve(root, 'docs/src'), {
        recursive: true,
      })
    },
  }
}

export default defineConfig({
  plugins: [
    tailwindcss(),
    copyOriginalFolders(),
  ],

  base: '/School-dashbord/',

  build: {
    outDir: 'docs',
    emptyOutDir: true,

    rolldownOptions: {
      input: [
        resolve(root, 'index.html'),
        ...getHtmlFiles(resolve(root, 'pages')),
      ],
    },
  },
})
