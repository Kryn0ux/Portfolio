import { cpSync, existsSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), '..')
const sourceDir = join(projectRoot, '.output', 'public')
const generatedEntries = [
  'index.html',
  '200.html',
  '404.html',
  '_payload.json',
  'favicon.ico',
  'robots.txt',
  '_nuxt',
  'uploads',
  'textures',
]
const replaceDirs = ['_nuxt', 'uploads', 'textures']

if (!existsSync(join(sourceDir, 'index.html'))) {
  throw new Error('Missing .output/public/index.html. Run npm run generate first.')
}

for (const dir of replaceDirs) {
  const dest = join(projectRoot, dir)
  if (existsSync(dest)) {
    rmSync(dest, { recursive: true, force: true })
  }
}

for (const entry of generatedEntries) {
  const from = join(sourceDir, entry)
  if (!existsSync(from)) continue
  cpSync(from, join(projectRoot, entry), { recursive: true })
}

writeFileSync(join(projectRoot, '.nojekyll'), '')
console.log('Published GitHub Pages files to the repository root.')
