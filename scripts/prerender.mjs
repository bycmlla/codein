/*
 * Última etapa do build: grava em dist/ o HTML pronto de cada página do site.
 *
 * Sem isto, o visitante vê uma tela vazia até o JavaScript baixar e executar, e o GitHub Pages
 * responde 404 em tudo que não é a home. O JavaScript assume a página pronta em src/main.jsx.
 *
 * Interrompe o build se algo não sair como esperado, para não publicar uma página quebrada.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const DIST = path.join(ROOT, 'dist')
const SERVER = path.join(ROOT, 'node_modules', '.prerender', 'entry-server.js')

const { paths, render } = await import(pathToFileURL(SERVER))

/** Troca um trecho que precisa existir exatamente uma vez. */
function replaceOnce(text, search, replacement) {
  const parts = text.split(search)
  if (parts.length !== 2) throw new Error(`Esperava um só trecho "${search}" no index.html`)
  return parts.join(replacement)
}

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// O CSS vai dentro do HTML: é pequeno e, em um arquivo à parte, seguraria a primeira pintura
let template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8')
const [stylesheet, cssUrl] = template.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/) ?? []
if (!stylesheet) throw new Error('Folha de estilos não encontrada no index.html')
const css = fs.readFileSync(path.join(DIST, cssUrl), 'utf8').trim()
template = replaceOnce(template, stylesheet, `<style>${css}</style>`)

const TITLE = template.match(/<title>.*?<\/title>/)?.[0]
const DESCRIPTION = template.match(/<meta name="description"[^>]*>/)?.[0]
const EMPTY_ROOT = '<div id="root"></div>'

function pageHtml(pathname, rootAttributes) {
  const { html, title, description } = render(pathname)
  // O React põe no início os avisos de pré-carregamento de imagens; o lugar deles é o <head>
  const [preloads] = html.match(/^(?:<link rel="preload"[^>]*>)*/)

  let page = replaceOnce(template, EMPTY_ROOT, `<div id="root"${rootAttributes}>${html.slice(preloads.length)}</div>`)
  if (title) page = replaceOnce(page, TITLE, `${preloads}<title>${escapeHtml(title)}</title>`)
  if (description) {
    page = replaceOnce(page, DESCRIPTION, `<meta name="description" content="${escapeHtml(description)}" />`)
  }

  for (const [, file] of page.matchAll(/["'( ](\/assets\/[^"')\s]+)/g)) {
    if (!fs.existsSync(path.join(DIST, decodeURIComponent(file)))) {
      throw new Error(`${pathname}: ${file} não existe em dist`)
    }
  }
  return page
}

for (const pathname of paths) {
  // /servicos/sites → servicos/sites.html: o GitHub Pages serve sem a extensão e sem redirecionar
  const file = path.join(DIST, pathname === '/' ? 'index.html' : `${pathname}.html`)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, pageHtml(pathname, ` data-path="${pathname}"`))
}

// Endereço desconhecido. Sem data-path: o JavaScript monta a página do zero para o endereço aberto
fs.writeFileSync(path.join(DIST, '404.html'), pageHtml('/404', ''))

console.log(`${paths.length} páginas prontas em dist/`)
