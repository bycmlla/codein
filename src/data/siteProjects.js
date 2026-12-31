/*
 * Portfólio de sites — "Alguns que já fizemos."
 *
 * Para adicionar um projeto:
 *   1. coloque as capturas em src/assets/Sites/<pasta> (use "capa" ou indique `coverName`);
 *   2. rode `python scripts/optimize_site_images.py`;
 *   3. acrescente um item em `siteProjectList` abaixo.
 *
 * `description` aparece no card; `title`, `tags`, `about` (parágrafos) e `url`, no modal do projeto.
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
    title: 'GMAC Metalúrgica - Website',
    tags: ['React JS', 'Node JS'],
    about: [
      'Este projeto é um site profissional desenvolvido para a GMAC Metalúrgica, empresa localizada em Feira de Santana. A página foi criada para apresentar a metalúrgica, destacar seus serviços e fortalecer sua presença digital.',
      'Com uma estrutura responsiva e uma comunicação clara, o site facilita o contato com clientes e transmite a experiência, a qualidade e a confiança da empresa.',
    ],
    url: 'https://gmacmetalurgica.com.br',
  },
  {
    id: 'jtd-transportes',
    name: 'JTD Transportes',
    folder: 'JTD Transportes',
    description: 'Site institucional para uma transportadora, com apresentação da empresa e dos serviços de transporte.',
    title: 'JTD Transportes - Website',
    tags: ['React JS', 'Node JS'],
    about: [
      'Este projeto consiste no desenvolvimento do website institucional da JTD Transportes, criado para fortalecer a presença digital da empresa e facilitar a comunicação com clientes e parceiros.',
      'O site apresenta informações sobre a empresa, serviços oferecidos, áreas de atuação e canais de contato, com layout moderno, responsivo e otimizado para diferentes dispositivos. A estrutura foi pensada para oferecer navegação simples, rápida e objetiva, destacando credibilidade e profissionalismo da marca.',
    ],
    url: 'https://www.jtdtransportes.com.br',
  },
  {
    id: 'mdione',
    name: 'MDione',
    folder: 'MDione',
    description: 'Site profissional para uma especialista em vendas da Moura Dubeux, com destaque para empreendimentos imobiliários.',
    title: 'Dione Menezes - Website',
    tags: ['React JS', 'Node JS'],
    about: [
      'Este projeto é um site profissional desenvolvido para Dione Menezes, especialista de vendas. A página foi criada para fortalecer sua presença digital, apresentar sua trajetória e destacar seu trabalho de forma clara, elegante e confiável.',
      'Com uma navegação responsiva e uma comunicação objetiva, o site facilita o contato com clientes e valoriza a experiência profissional da especialista.',
    ],
    url: 'https://mdioneimoveis.com.br',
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
const files = import.meta.glob(
  ['../assets/sites-web/**/*.{webp,avif}', '!../assets/sites-web/GMAC/GMAC ERP/**'], // sem projeto
  { eager: true, query: '?url', import: 'default' },
)

const BASE = '../assets/sites-web/'

export const siteProjects = siteProjectList.map((p, i) => ({
  ...p,
  number: String(i + 1).padStart(2, '0'),
  ...collectImages(files, BASE, p.folder, p.coverName),
}))

export const findSiteProject = (id) => siteProjects.find((p) => p.id === id)

export const siteProjectPath = (id) => `/servicos/sites/${id}`
