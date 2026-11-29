
import { cpSync, existsSync, mkdirSync } from 'node:fs'

const folders = ['assets', 'src/css']

mkdirSync('docs', { recursive: true })

for (const folder of folders) {
  if (existsSync(folder)) {
    cpSync(folder, `docs/${folder}`, {
      recursive: true,
      force: true,
    })
  }
}

console.log('Static folders copied to docs successfully!')
