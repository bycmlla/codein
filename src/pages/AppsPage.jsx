import { Link } from '../router.jsx'
import { appProjects, appProjectPath } from '../data/appProjects.js'
import Picture from '../components/Picture.jsx'
import ServicePage from './ServicePage.jsx'
import './SitesPage.css'
import './AppsPage.css'

/** Espaço que a capa ocupa no card (.app-grid, em AppsPage.css) */
const COVER_SIZES = '(max-width: 640px) calc(100vw - 48px), (max-width: 1856px) calc(43vw - 12px), 788px'

export default function AppsPage({ service }) {
  return (
    <ServicePage service={service}>
      <section
        className="sites-portfolio"
        id="projetos-aplicativos"
        aria-labelledby="apps-portfolio-title"
      >
        <p className="eyebrow">Portfólio</p>
        <h2 className="sites-portfolio-title" id="apps-portfolio-title">
          Alguns que já desenvolvemos.
        </h2>
        <p className="sites-portfolio-lead">
          Conheça os aplicativos que desenvolvemos e explore suas funcionalidades, telas e vídeos.
        </p>

        <ul className="site-grid app-grid">
          {appProjects.map((project) => (
            <li key={project.id}>
              <Link
                overlay
                aria-haspopup="dialog"
                className="site-card app-card"
                to={appProjectPath(project.id)}
              >
                <div className="site-card-media">
                  {project.cover && (
                    <Picture
                      image={project.cover}
                      sizes={COVER_SIZES}
                      alt={`Capa do aplicativo ${project.name}`}
                    />
                  )}
                </div>
                <div className="site-card-body">
                  <p className="app-card-category">
                    <span aria-hidden="true">{project.number} · </span>
                    {project.category}
                  </p>
                  <h3 className="site-card-title">{project.name}</h3>
                  <p className="site-card-text">{project.summary}</p>
                  <span className="app-card-media-label">Imagens e vídeo</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </ServicePage>
  )
}
