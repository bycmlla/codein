/*
 * Galeria de dashboards da página Business Intelligence.
 *
 * Para adicionar um dashboard:
 *   1. coloque a captura de tela em src/assets/Dashboards (de preferência 16:9, com 1600px ou mais);
 *   2. rode `py scripts/optimize_site_images.py`;
 *   3. acrescente um item em `dashboardList` abaixo, na posição em que deve aparecer.
 * O card e a página /dashboards/<slug> são criados a partir daqui.
 *
 *   imagem     — nome do arquivo da captura, sem a extensão (sem imagem, o card mostra "Prévia em breve")
 *   powerBiUrl — link de "Publicar na Web" do Power BI, que abre sem login
 *                (com &pageName=<id> no fim, o relatório abre em uma página específica)
 */
import { indexImages } from './projectImages.js'

const dashboardList = [
  {
    id: 1,
    slug: 'analise-de-vendas',
    titulo: 'Análise de Vendas',
    categoria: 'Comercial',
    descricao:
      'Acompanha faturamento, pedidos e ticket médio por loja, com os vendedores de melhor resultado, os produtos mais vendidos e a distribuição das vendas no mapa.',
    imagem: 'dashboard 1',
    powerBiUrl:
      'https://app.powerbi.com/view?r=eyJrIjoiNDg4NWU3ZjgtYjdiOS00MThiLTlkMTktZjllNWU2NGZhYzQwIiwidCI6IjJhYTE4ODc1LTgwMjktNDkzZi1iMWEzLTE1M2FlNzllMjc4MCJ9&pageName=ReportSection',
  },
  {
    id: 2,
    slug: 'vendedores-e-clientes',
    titulo: 'Acompanhamento de Vendedores e Clientes',
    categoria: 'Comercial',
    descricao:
      'Compara vendas, metas e ticket médio por vendedor e região. Uma segunda página mostra os clientes ativos, a frequência de compra e as cidades e estados com mais clientes.',
    imagem: 'dashboard 4',
    powerBiUrl:
      'https://app.powerbi.com/view?r=eyJrIjoiY2M2MGU4ZWUtNzYwOC00YWFjLTliM2EtZjFkYjcwNjM0NWQ4IiwidCI6IjJhYTE4ODc1LTgwMjktNDkzZi1iMWEzLTE1M2FlNzllMjc4MCJ9',
  },
  {
    id: 3,
    slug: 'jornada-de-motoristas',
    titulo: 'Jornada de Motoristas',
    categoria: 'Logística',
    descricao:
      'Reúne consumo de combustível por motorista, tempo de condução e inatividade, custo médio de manutenção por veículo, quilômetros rodados e abastecimentos.',
    imagem: 'dashboard 5',
    powerBiUrl:
      'https://app.powerbi.com/view?r=eyJrIjoiNDU1MWE0YzYtNzJjYi00MjJmLWI1OTQtZDQ2ZWE3Y2RmMjY5IiwidCI6IjJhYTE4ODc1LTgwMjktNDkzZi1iMWEzLTE1M2FlNzllMjc4MCJ9',
  },
  {
    id: 4,
    slug: 'churn-e-clientes',
    titulo: 'Monitoramento de Churn e Acompanhamento de Clientes',
    categoria: 'Clientes',
    descricao:
      'Mede a taxa de rotatividade de clientes (churn), os motivos de cancelamento e os contratos por cidade, para entender por que os clientes saem e onde agir.',
    imagem: 'dashboard 6',
    powerBiUrl:
      'https://app.powerbi.com/view?r=eyJrIjoiMzZiMGRmYTctNjE5OS00OTFmLWI4YTktNzNjMWE5Yjc2MjM4IiwidCI6IjJhYTE4ODc1LTgwMjktNDkzZi1iMWEzLTE1M2FlNzllMjc4MCJ9&pageName=10402655dadeb565b5b9',
  },
  {
    id: 5,
    slug: 'provantage-solutions',
    titulo: 'Análise de Desenvolvimento: ProVantage Solutions',
    categoria: 'Gestão de Equipes',
    descricao:
      'Avalia o desempenho das equipes de uma empresa fictícia: tempo de conclusão, atividades concluídas e em andamento, satisfação do cliente e funcionários por departamento.',
    imagem: 'dashboard 13',
    powerBiUrl:
      'https://app.powerbi.com/view?r=eyJrIjoiZjMwMmNlNDAtZTAxOC00NjQxLWIxMGItNWFiODNlYTZkZGE0IiwidCI6IjJhYTE4ODc1LTgwMjktNDkzZi1iMWEzLTE1M2FlNzllMjc4MCJ9&pageName=0262dd75e14362398e2b',
  },
  {
    id: 6,
    slug: 'world-top-companies',
    titulo: 'World Top Companies: Key Financial Analysis',
    categoria: 'Financeiro',
    descricao:
      'Analisa receita, lucro e valor de mercado das maiores empresas do mundo, com comparações por empresa e por país.',
    imagem: 'dashboard 10',
    powerBiUrl:
      'https://app.powerbi.com/view?r=eyJrIjoiN2MyYTUzYzYtYTM4Zi00OWE1LTk5NWItMmIwNjc5ZWU3MDVmIiwidCI6IjJhYTE4ODc1LTgwMjktNDkzZi1iMWEzLTE1M2FlNzllMjc4MCJ9',
  },
  {
    id: 7,
    slug: 'acoes-da-nvidia',
    titulo: 'Análise de Ações da NVIDIA',
    categoria: 'Mercado Financeiro',
    descricao:
      'Explora o histórico das ações da NVIDIA: maiores e menores valores, volume mensal e média móvel por ano.',
    imagem: 'dashboard 15',
    powerBiUrl:
      'https://app.powerbi.com/view?r=eyJrIjoiN2QzNDFmMmEtY2VhZi00NzcxLWI0MGYtYjkzNzRiZDM3NmU1IiwidCI6IjJhYTE4ODc1LTgwMjktNDkzZi1iMWEzLTE1M2FlNzllMjc4MCJ9',
  },
  {
    id: 8,
    slug: 'indicadores-do-ibge',
    titulo: 'Principais Indicadores do IBGE',
    categoria: 'Indicadores Econômicos',
    descricao:
      'Apresenta os principais indicadores do Brasil segundo o IBGE: população, inflação, PIB, desemprego e escolarização.',
    imagem: 'dashboard 14',
    powerBiUrl:
      'https://app.powerbi.com/view?r=eyJrIjoiOTZlNzRiY2UtZWJjNS00MTliLThmYWUtODg1NDRmNzZmNzE1IiwidCI6IjJhYTE4ODc1LTgwMjktNDkzZi1iMWEzLTE1M2FlNzllMjc4MCJ9',
  },
  {
    id: 9,
    slug: 'avaliacoes-do-iphone',
    titulo: 'Análise de Avaliações do iPhone',
    categoria: 'Produto',
    descricao:
      'Examina as avaliações do iPhone ao longo dos meses: nota média, quantidade de avaliações e as variantes com melhor e pior resultado.',
    imagem: 'Dashboard 7',
    powerBiUrl:
      'https://app.powerbi.com/view?r=eyJrIjoiMmI4YTg0ZTQtMGJiZi00ZTFjLTgxMGItM2U5NjZjYmQ5NWM4IiwidCI6IjJhYTE4ODc1LTgwMjktNDkzZi1iMWEzLTE1M2FlNzllMjc4MCJ9',
  },
  {
    id: 10,
    slug: 'uso-de-dispositivos-moveis',
    titulo: 'Uso de Dispositivos Móveis',
    categoria: 'Comportamento',
    descricao:
      'Mostra como as pessoas usam o celular: consumo de bateria por modelo, tempo de tela e quantidade de aplicativos instalados por perfil de comportamento.',
    imagem: 'Dashboard 8',
    powerBiUrl:
      'https://app.powerbi.com/view?r=eyJrIjoiMGEyNDY2ODItOGNlMS00N2I3LTg3MWUtMWY0MTgwNzYxMzdmIiwidCI6IjJhYTE4ODc1LTgwMjktNDkzZi1iMWEzLTE1M2FlNzllMjc4MCJ9',
  },
  {
    id: 11,
    slug: 'catalogo-da-netflix',
    titulo: 'Análise do Catálogo da Netflix',
    categoria: 'Entretenimento',
    descricao:
      'Explora o catálogo da Netflix por gênero, diretor, país e período, além dos títulos de maior duração.',
    imagem: 'dashboard 11',
    powerBiUrl:
      'https://app.powerbi.com/view?r=eyJrIjoiYmQ4MDYwYjctNzcxOS00OTExLTgxMzMtYjAxZDUzNGRkZGY1IiwidCI6IjJhYTE4ODc1LTgwMjktNDkzZi1iMWEzLTE1M2FlNzllMjc4MCJ9&pageName=497ce4e306802030ca6a',
  },
  {
    id: 12,
    slug: 'covid-19-em-2021',
    titulo: 'Análise Global sobre Covid-19 em 2021',
    categoria: 'Saúde',
    descricao:
      'Visualiza os casos e as mortes por Covid-19 em 2021, por país e continente, em relação à população.',
    imagem: 'dashboard 9',
    powerBiUrl:
      'https://app.powerbi.com/view?r=eyJrIjoiNzdkNzdkZjctYzMwNS00OWUxLTlmNDItYWZiYTY1MGExY2Y3IiwidCI6IjJhYTE4ODc1LTgwMjktNDkzZi1iMWEzLTE1M2FlNzllMjc4MCJ9',
  },
  {
    id: 13,
    slug: 'comentarios-sobre-round-6',
    titulo: 'Análise de Comentários sobre Round 6',
    categoria: 'Redes Sociais',
    descricao:
      'Analisa 55 mil tweets sobre a série Round 6: origem das publicações, perfis com mais seguidores e localização dos usuários.',
    imagem: 'dashboard 12',
    powerBiUrl:
      'https://app.powerbi.com/view?r=eyJrIjoiNjA5ZDRhMGEtOTBlZC00MTIwLWEzYmEtZDA5NjE0MDdjODA1IiwidCI6IjJhYTE4ODc1LTgwMjktNDkzZi1iMWEzLTE1M2FlNzllMjc4MCJ9',
  },
]

// Versões otimizadas (WebP) — só URLs, nada é embutido no JS
// (a versão grande de cada um não é usada no site e fica de fora)
const files = import.meta.glob(
  ['../assets/dashboards-web/*.*.webp', '!../assets/dashboards-web/dashboard {2,3}.*'], // fora da lista
  { eager: true, query: '?url', import: 'default' },
)

const capas = new Map(
  indexImages(files, '../assets/dashboards-web/').map((image) => [image.name, image]),
)

export const dashboards = dashboardList.map((d) => ({ ...d, capa: capas.get(d.imagem) ?? null }))

export const findDashboard = (slug) => dashboards.find((d) => d.slug === slug)

export const dashboardPath = (slug) => `/dashboards/${slug}`

export const DASHBOARDS_GALLERY = '/servicos/business-intelligence#dashboards'
