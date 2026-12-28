import { Link } from '../router.jsx'
import { dashboardPath } from '../data/dashboards.js'

/* Card da galeria de dashboards. Só a imagem estática é carregada; o relatório abre na página interna. */
export default function DashboardCard({ dashboard }) {
  const { slug, titulo, categoria, capa } = dashboard

  return (
    <Link className="site-card dash-card" to={dashboardPath(slug)}>
      <div className="site-card-media">
        {capa ? (
          <img
            src={capa.thumb}
            srcSet={`${capa.thumb} 900w, ${capa.full} 1800w`}
            sizes="(max-width: 640px) 90vw, (max-width: 1100px) 45vw, 520px"
            alt={`Prévia do dashboard ${titulo}`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <span className="dash-card-empty">Prévia em breve</span>
        )}
      </div>
      <div className="site-card-body">
        <p className="dash-card-category">{categoria}</p>
        <h3 className="site-card-title">{titulo}</h3>
        {/* o card inteiro é o link; este é apenas o botão visual */}
        <span className="dash-card-btn">
          Explorar dashboard{' '}
          <span className="site-card-arrow" aria-hidden="true">
            →
          </span>
        </span>
      </div>
    </Link>
  )
}
