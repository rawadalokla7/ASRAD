import sharp from 'sharp'
import { mkdirSync, copyFileSync, readdirSync, statSync, existsSync } from 'node:fs'
mkdirSync('media', { recursive: true })
for (const [family, sub, filename] of [
  ['cairo', 'arabic', 'text'],
  ['cairo', 'latin', 'latin'],
  ['noto-naskh-arabic', 'arabic', 'display'],
]) {
  const dir = 'node_modules/@fontsource-variable/' + family
  copyFileSync(dir + '/files/' + family + '-' + sub + '-wght-normal.woff2', 'media/' + filename + '.woff2')
  copyFileSync(dir + '/LICENSE', 'media/LICENSE-' + family + '.txt')
}
const images = readdirSync('images').filter((n) => n.endsWith('.png'))
let bytes = 0
for (const f of images) {
  const src = 'images/' + f
  const name = f.slice(0, -4)
  for (const width of name === 'asrad-logo' ? [120] : [640, 1440]) {
    const dest = 'media/' + name + '-' + width + '.webp'
    if (!existsSync(dest) || statSync(src).mtimeMs > statSync(dest).mtimeMs)
      await sharp(src)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: width === 640 ? 79 : 85, effort: 5 })
        .toFile(dest)
    if (width !== 640) bytes += statSync(dest).size
  }
}
await sharp('images/asrad_brand.png')
  .resize(1200, 630)
  .jpeg({ quality: 87, mozjpeg: true })
  .toFile('media/cover.jpg')
console.log('Full size WebP set', bytes, 'bytes')
