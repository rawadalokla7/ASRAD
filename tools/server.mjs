import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname } from 'node:path'
import { pathToFileURL } from 'node:url'
export const server = createServer(async (req, res) => {
  try {
    const path = new URL(req.url, 'http://localhost').pathname
    const file = path.endsWith('/') ? path + 'index.html' : path
    if (!/^\/(?:en\/index\.html|index\.html|style\.css|script\.js|media\/[\w.-]+)$/.test(file))
      throw Error()
    const types = {
      '.html': 'text/html; charset=utf-8',
      '.css': 'text/css',
      '.js': 'text/javascript',
      '.webp': 'image/webp',
      '.woff2': 'font/woff2',
      '.jpg': 'image/jpeg',
    }
    const data = await readFile('.' + file)
    res.writeHead(200, { 'Content-Type': types[extname(file)] })
    res.end(data)
  } catch {
    res.writeHead(404)
    res.end()
  }
})
if (import.meta.url === pathToFileURL(process.argv[1]).href)
  server.listen(4173, '127.0.0.1', () => console.log('http://127.0.0.1:4173/'))
