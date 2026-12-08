/*
 * Portfólio de sites — "Alguns que já fizemos."
 *
 * Para adicionar um projeto:
 *   1. coloque as capturas em src/assets/Sites/<pasta> (use "capa" ou indique `coverName`);
 *   2. rode `python scripts/optimize_site_images.py`;
 *   3. acrescente um item em `siteProjectList` abaixo.
 *
 * As imagens são encontradas automaticamente na pasta otimizada (src/assets/sites-web),
 * com a capa primeiro e as demais em ordem numérica natural (img2 antes de img10).
 */
import { collectImages } from './projectImages.js'

const siteProjectList = [
  {
    id: 'gmac',
    name: 'GMAC',
    folder: 'GMAC/GMAC Site',
    description: 'Site institucional para uma empresa metalúrgica, com destaque para seus serviços e soluções industriais.',
  },
  {
    id: 'jtd-transportes',
    name: 'JTD Transportes',
    folder: 'JTD Transportes',
    description: 'Site institucional para uma transportadora, com apresentação da empresa e dos serviços de transporte.',
  },
  {
    id: 'mdione',
    name: 'MDione',
    folder: 'MDione',
    description: 'Site profissional para uma especialista em vendas da Moura Dubeux, com destaque para empreendimentos imobiliários.',
  },
  {
    id: 'portfolio-camila-carvalho',
    name: 'Portfólio Camila Carvalho',
    folder: 'Portfólio Camila Carvalho',
    coverName: '01',
    description: 'Portfólio profissional com apresentação, projetos, serviços e formas de contato.',
    url: 'https://camilacarvalho.site',
  },
]

// Todas as versões otimizadas (WebP) — só URLs, nada é embutido no JS
const files = import.meta.glob('../assets/sites-web/**/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})

const BASE = '../assets/sites-web/'

export const siteProjects = siteProjectList.map((p, i) => ({
  ...p,
  number: String(i + 1).padStart(2, '0'),
  ...collectImages(files, BASE, p.folder, p.coverName),
}))

export const findSiteProject = (id) => siteProjects.find((p) => p.id === id)

export const siteProjectPath = (id) => `/servicos/sites/${id}`
