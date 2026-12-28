import { useEffect, useRef } from 'react'
import { Link, useDocumentMeta } from '../router.jsx'
import { DASHBOARDS_GALLERY } from '../data/dashboards.js'
import DashboardViewer from '../components/DashboardViewer.jsx'
import './ServicePage.css'
import './DashboardPage.css'

/** Página interna de um dashboard; a mesma para todos os itens de src/data/dashboards.js. */
export default function DashboardPage({ dashboard }) {
  const titleRef = useRef(null)
  const { titulo, categoria, descricao, powerBiUrl, capa } = dashboard

  useDocumentMeta(`${titulo} — Dashboards | Vexo Tecnologia`, descricao)

  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true })
  }, [])

  return (
    <article className="service-page dash-page">
      <div className="container">
        <nav aria-label="Você está em">
          <Link className="sp-back" to={DASHBOARDS_GALLERY}>
            <span aria-hidden="true">←</span> Voltar para a galeria
          </Link>
        </nav>

        <header className="dash-header">
          <p className="eyebrow">{categoria}</p>
          <h1 className="sp-title dash-title" ref={titleRef} tabIndex={-1}>
            {titulo}
          </h1>
          <p className="sp-intro dash-intro">{descricao}</p>
        </header>
      </div>

      <div className="dash-wide">
        <DashboardViewer titulo={titulo} powerBiUrl={powerBiUrl} capa={capa} />
      </div>
    </article>
  )
}
