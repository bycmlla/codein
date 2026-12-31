import { Link } from '../router.jsx'
import { findSiteProject, siteProjectPath } from '../data/siteProjects.js'
import { findSystemProject, systemProjectPath } from '../data/systemProjects.js'
import Picture from './Picture.jsx'
import './Projects.css'

const site = (id) => ({ ...findSiteProject(id), type: 'Site', to: siteProjectPath(id) })
const system = (id) => ({ ...findSystemProject(id), type: 'Sistema', to: systemProjectPath(id) })

/** Projetos em destaque na home, na ordem de exibição. Os dados vêm dos portfólios em src/data. */
const featured = [site('gmac'), site('mdione'), system('portal-gmac'), system('swc')]

/** Espaço que a capa ocupa no card, para o navegador escolher o tamanho da imagem */
const COVER_SIZES = '(max-width: 900px) calc(100vw - 48px), (max-width: 1856px) calc(43vw - 16px), 784px'

export default function Projects() {
  return (
    <section className="projects" id="projetos">
      <div className="container">
        <p className="eyebrow">Portfólio</p>
        <h2 className="section-title">Projetos em destaque</h2>

        <ul className="projects-grid">
          {featured.map((p) => (
            <li key={p.to}>
              <Link overlay aria-haspopup="dialog" className="project-card" to={p.to}>
                <div className="project-preview">
                  {p.cover && <Picture image={p.cover} sizes={COVER_SIZES} />}
                </div>
                <div className="project-body">
                  <p className="project-category">{p.type}</p>
                  <h3 className="project-title">{p.name}</h3>
                  <p className="project-text">{p.summary ?? p.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
