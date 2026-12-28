import { useEffect, useRef } from 'react'
import { Link, useDocumentMeta } from '../router.jsx'
import QuoteLink from '../components/QuoteLink.jsx'
import { appProjects, appProjectPath } from '../data/appProjects.js'
import ProjectGallery from '../components/ProjectGallery.jsx'
import './ServicePage.css'
import './SitesPage.css'
import './SiteProjectPage.css'
import './SystemsPage.css'
import './AppsPage.css'

const BACK_TO_PROJECTS = '/servicos/aplicativos#projetos-aplicativos'

export default function AppProjectPage({ project }) {
  const titleRef = useRef(null)
  useDocumentMeta(`${project.name} — Desenvolvimento de Aplicativos | Vexo Tecnologia`, project.summary)

  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true })
  }, [project.id])

  const others = appProjects.filter((item) => item.id !== project.id)

  return (
    <article className="service-page project-page app-project-page">
      <div className="container">
        <nav aria-label="Você está em">
          <Link className="sp-back" to={BACK_TO_PROJECTS}>
            <span aria-hidden="true">←</span> Voltar para os aplicativos
          </Link>
        </nav>

        <header className="pp-header">
          <p className="eyebrow">Desenvolvimento de Aplicativos · Projeto {project.number}</p>
          <h1 className="sp-title" ref={titleRef} tabIndex={-1}>
            {project.name}
          </h1>
          <p className="sysp-category">{project.category}</p>
        </header>

        <div className="sysp-overview">
          <section aria-labelledby="app-about-title">
            <h2 className="sysp-label" id="app-about-title">Sobre o aplicativo</h2>
            <div className="sites-prose">
              {project.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </section>

          <section aria-labelledby="app-features-title">
            <h2 className="sysp-label" id="app-features-title">Principais funcionalidades</h2>
            <ul className="sysp-features">
              {project.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </section>
        </div>

        <section className="sysp-gallery" aria-labelledby="app-gallery-title">
          <div className="sysp-gallery-head">
            <h2 className="sysp-label" id="app-gallery-title">Telas do aplicativo</h2>
            <p className="sysp-gallery-note">Clique na imagem para ampliar.</p>
          </div>
          <ProjectGallery
            key={project.id}
            name={project.name}
            kind="do aplicativo"
            images={project.images}
            hasCover={Boolean(project.cover)}
          />
        </section>

        <section className="app-demo" aria-labelledby="app-demo-title">
          <h2 className="sysp-label" id="app-demo-title">Demonstração em vídeo</h2>
          <p className="sites-text app-demo-intro">Veja o {project.name} em funcionamento.</p>
          <div className="app-video-frame">
            <video
              key={project.id}
              className="app-video"
              controls
              playsInline
              preload="none"
              poster={project.gallery[0]?.full ?? project.cover?.full}
              aria-label={`Demonstração do aplicativo ${project.name}`}
            >
              <source src={project.video} type="video/mp4" />
              Seu navegador não suporta a reprodução de vídeo.{' '}
              <a href={project.video}>Abrir o vídeo do {project.name}</a>.
            </video>
          </div>
        </section>

        <section className="sp-cta sysp-cta" aria-labelledby="app-cta-title">
          <div>
            <h2 className="sp-cta-title" id="app-cta-title">Tem uma ideia de aplicativo?</h2>
            <p className="sp-cta-text">
              Conte o que você quer desenvolver e vamos conversar sobre o seu projeto.
            </p>
          </div>
          <QuoteLink className="btn btn-primary">Solicitar orçamento</QuoteLink>
        </section>

        {others.length > 0 && (
          <nav className="sp-others" aria-labelledby="app-others-title">
            <h2 className="sp-others-title" id="app-others-title">Outros aplicativos</h2>
            <ul className="pp-others">
              {others.map((item) => (
                <li key={item.id}>
                  <Link className="pp-other" to={appProjectPath(item.id)}>
                    {item.cover && <img src={item.cover.thumb} alt="" loading="lazy" decoding="async" />}
                    <span className="pp-other-name">{item.name}</span>
                    <span className="sp-other-arrow" aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="pp-footer">
          <Link className="btn btn-outline" to={BACK_TO_PROJECTS}>← Voltar para os aplicativos</Link>
        </div>
      </div>
    </article>
  )
}
