/*
 * Gera o HTML das páginas durante o build (ver scripts/prerender.mjs), para o visitante
 * ver o conteúdo antes de o JavaScript carregar. Não vai para o navegador.
 */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { serverPage } from './router.jsx'
import { appProjects, appProjectPath } from './data/appProjects.js'
import { dashboards, dashboardPath } from './data/dashboards.js'
import { serviceRedirects, services, servicePath } from './data/services.js'
import { siteProjects, siteProjectPath } from './data/siteProjects.js'
import { systemProjects, systemProjectPath } from './data/systemProjects.js'

/** Todos os endereços do site. */
export const paths = [
  '/',
  '/servicos',
  '/dashboards',
  ...services.map((service) => servicePath(service.slug)),
  ...Object.keys(serviceRedirects).map(servicePath),
  ...siteProjects.map((project) => siteProjectPath(project.id)),
  ...systemProjects.map((project) => systemProjectPath(project.id)),
  ...appProjects.map((project) => appProjectPath(project.id)),
  ...dashboards.map((dashboard) => dashboardPath(dashboard.slug)),
]

/** HTML, título e descrição da página de um endereço. */
export function render(pathname) {
  Object.assign(serverPage, { pathname, title: undefined, description: undefined })
  const html = renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
  return { html, title: serverPage.title, description: serverPage.description }
}
