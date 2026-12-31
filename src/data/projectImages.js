/*
 * Monta a lista de imagens de um projeto a partir das versões otimizadas (WebP)
 * geradas por scripts/optimize_site_images.py.
 *
 * `files` é o resultado de um import.meta.glob (caminho → URL) e `base` o prefixo
 * da pasta otimizada. A capa ("capa") vem primeiro; as demais seguem em ordem
 * numérica natural (img2 antes de img10). `coverName` permite indicar outra capa.
 *
 * Cada imagem tem:
 *   thumb  — miniatura (até 900px), usada quando o navegador não entende `srcSet`
 *   srcSet — todos os tamanhos para cards e galeria (ver components/Picture.jsx)
 *   ratio  — proporção ("1280 / 596"), quando há outros tamanhos
 *   full, avif — versões para a visualização ampliada; `avif` é a mais leve
 */

/** Ordenação natural: compara trechos numéricos como números ("img2" < "img10"). */
const collator = new Intl.Collator('pt-BR', { numeric: true, sensitivity: 'base' })

/** <nome>.webp, <nome>.thumb.webp, <nome>.<largura>x<altura>.webp ou <nome>.avif */
const FILE = /^(.+?)(?:\.(thumb)|\.(\d+)x(\d+))?\.(webp|avif)$/

/** Largura das miniaturas; as de capturas menores que isso não são ampliadas. */
const THUMB_WIDTH = 900

/** Agrupa por imagem os arquivos que estão direto na pasta `prefix`. */
export function indexImages(files, prefix) {
  const byName = new Map()

  for (const [path, url] of Object.entries(files)) {
    if (!path.startsWith(prefix)) continue
    const rest = path.slice(prefix.length)
    if (rest.includes('/')) continue // ignora subpastas (outros projetos)
    const [, name, thumb, width, height, type] = rest.match(FILE)
    if (!byName.has(name)) byName.set(name, { name, sizes: [] })
    const entry = byName.get(name)
    if (width) entry.sizes.push({ url, width: Number(width), height: Number(height) })
    else if (thumb) entry.thumb = url
    else entry[type === 'avif' ? 'avif' : 'full'] = url
  }

  return [...byName.values()].map(({ sizes, ...img }) => {
    const thumb = img.thumb ?? img.full
    if (sizes.length === 0) return { ...img, thumb }

    const srcSet = [...sizes, { url: thumb, width: THUMB_WIDTH }]
      .sort((a, b) => a.width - b.width)
      .map((size) => `${size.url} ${size.width}w`)
      .join(', ')
    return { ...img, thumb, srcSet, ratio: `${sizes[0].width} / ${sizes[0].height}` }
  })
}

/** Espaço que a imagem ocupa nos cards de .site-grid (SitesPage.css), para o `sizes` do navegador. */
export const CARD_SIZES =
  '(max-width: 640px) calc(100vw - 48px), (max-width: 1100px) calc(50vw - 36px), (max-width: 1856px) calc(28.7vw - 16px), 518px'

export function collectImages(files, base, folder, coverName = 'capa') {
  const all = indexImages(files, `${base}${folder}/`)

  const cover = all.find((img) => img.name.toLowerCase() === coverName.toLowerCase()) ?? null
  const gallery = all
    .filter((img) => img !== cover)
    .sort((a, b) => collator.compare(a.name, b.name))

  return {
    cover,
    gallery,
    /** Capa + demais capturas, na ordem de exibição */
    images: cover ? [cover, ...gallery] : gallery,
  }
}
