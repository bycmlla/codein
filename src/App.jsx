import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import Projects from './components/Projects.jsx'
import About from './components/About.jsx'
import QuoteCta from './components/QuoteCta.jsx'
import Footer from './components/Footer.jsx'
import ProjectModal from './components/ProjectModal.jsx'
import ServicePage from './pages/ServicePage.jsx'
import SitesPage from './pages/SitesPage.jsx'
import SystemsPage from './pages/SystemsPage.jsx'
import AppsPage from './pages/AppsPage.jsx'
import AutomationsPage from './pages/AutomationsPage.jsx'
import BusinessIntelligencePage from './pages/BusinessIntelligencePage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import NotFound from './pages/NotFound.jsx'
import { findService, serviceRedirects } from './data/services.js'
import { findSiteProject } from './data/siteProjects.js'
import { findSystemProject } from './data/systemProjects.js'
import { findAppProject } from './data/appProjects.js'
import { DASHBOARDS_GALLERY, findDashboard } from './data/dashboards.js'
import { Redirect, useDocumentMeta, useLocation, useScrollOnNavigate } from './router.jsx'

const HOME_TITLE = 'Vexo Tecnologia'
const HOME_DESCRIPTION = 'Vexo Tecnologia — software, sites e suporte de TI para o seu negócio.'

function Home() {
  useDocumentMeta(HOME_TITLE, HOME_DESCRIPTION)
  return (
    <>
      <Hero />
      <Services />
      <Projects />
      <About />
      <QuoteCta />
    </>
  )
}

const findProject = {
  sites: findSiteProject,
  sistemas: findSystemProject,
  aplicativos: findAppProject,
}

/** Projetos do portfólio: /servicos/<sites|sistemas|aplicativos>/<projeto> */
function matchProject(pathname) {
  const match = pathname.match(/^\/servicos\/(sites|sistemas|aplicativos)\/([^/]+)\/*$/)
  const project = match && findProject[match[1]](decodeURIComponent(match[2]))
  return project ? { kind: match[1], project } : null
}

function Routes({ pathname }) {
  const path = pathname.replace(/\/+$/, '') || '/'

  if (path === '/') return <Home />

  // Dashboards: /dashboards/<slug>, todos na mesma página, a partir de src/data/dashboards.js
  if (path === '/dashboards') return <Redirect to={DASHBOARDS_GALLERY} />
  const dashboardMatch = path.match(/^\/dashboards\/([^/]+)$/)
  if (dashboardMatch) {
    const dashboard = findDashboard(decodeURIComponent(dashboardMatch[1]))
    return dashboard ? <DashboardPage key={dashboard.slug} dashboard={dashboard} /> : <NotFound />
  }

  const match = path.match(/^\/servicos\/([^/]+)$/)
  const service = match && findService(match[1])
  if (service?.slug === 'sites') return <SitesPage service={service} />
  if (service?.slug === 'sistemas') return <SystemsPage service={service} />
  if (service?.slug === 'aplicativos') return <AppsPage service={service} />
  if (service?.slug === 'automacoes') return <AutomationsPage service={service} />
  if (service?.slug === 'business-intelligence') return <BusinessIntelligencePage service={service} />
  if (service) return <ServicePage service={service} />
  if (match && serviceRedirects[match[1]]) return <Redirect to={serviceRedirects[match[1]]} />
  if (path === '/servicos') return <Redirect to="/#servicos" />

  return <NotFound />
}

export default function App() {
  const location = useLocation()
  const open = matchProject(location.pathname)
  // O projeto abre em um modal sobre a página de onde veio o clique; aberto direto
  // pelo endereço, sobre a lista de projetos do serviço.
  const pagePath = open
    ? (location.background ?? `/servicos/${open.kind}`)
    : location.pathname
  useScrollOnNavigate(location, open ? `projetos-${open.kind}` : undefined)

  return (
    <>
      <Header />
      <main>
        <Routes pathname={pagePath} />
      </main>
      <Footer />
      {open && <ProjectModal key={location.pathname} {...open} />}
    </>
  )
}
