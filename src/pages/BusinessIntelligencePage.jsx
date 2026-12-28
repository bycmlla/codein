import { useEffect, useRef } from 'react'
import { Link, useDocumentMeta } from '../router.jsx'
import { whatsappLink } from '../data/contact.js'
import { dashboards } from '../data/dashboards.js'
import DashboardCard from '../components/DashboardCard.jsx'
import ServiceIcon from '../components/ServiceIcon.jsx'
import { useReveal } from '../components/useReveal.js'
import './ServicePage.css'
import './SitesPage.css'
import './AutomationsPage.css'
import './BusinessIntelligencePage.css'

const CONTACT = whatsappLink(
  'Olá! Gostaria de solicitar um orçamento de Business Intelligence e dashboards para minha empresa.',
)

const solutions = [
  { icon: 'finance', text: 'Dashboards financeiros e de faturamento' },
  { icon: 'trend', text: 'Análise de vendas e desempenho comercial' },
  { icon: 'truck', text: 'Indicadores logísticos e operacionais' },
  { icon: 'cost', text: 'Análise de custos e rentabilidade' },
  { icon: 'target', text: 'Acompanhamento de metas e indicadores (KPIs)' },
  { icon: 'workflow', text: 'Integração com ERPs, bancos de dados e planilhas' },
  { icon: 'database', text: 'Tratamento e modelagem de dados' },
  { icon: 'repeat', text: 'Automatização e atualização de relatórios gerenciais' },
]

export default function BusinessIntelligencePage({ service }) {
  const pageRef = useRef(null)
  const titleRef = useRef(null)
  useDocumentMeta(service.seoTitle, service.seoDescription)
  useReveal(pageRef)

  useEffect(() => {
    // foco no título ao abrir a página, exceto quando há âncora (ex.: voltar à galeria)
    if (!window.location.hash) titleRef.current?.focus({ preventScroll: true })
  }, [])

  return (
    <article className="service-page bi-page" ref={pageRef}>
      <div className="container">
        <nav aria-label="Você está em">
          <Link className="sp-back" to="/#servicos">
            <span aria-hidden="true">←</span> Voltar para serviços
          </Link>
        </nav>

        {/* 1. Apresentação */}
        <header className="sp-header bi-header">
          <div className="sp-header-icon">
            <ServiceIcon name={service.icon} />
          </div>
          <p className="eyebrow">Serviços · {service.number}</p>
          <h1 className="sp-title" ref={titleRef} tabIndex={-1}>
            {service.title}
          </h1>
          <p className="auto-subtitle">
            Transforme os dados da sua empresa em <span>decisões estratégicas.</span>
          </p>
          <p className="sp-intro">
            Desenvolvemos dashboards personalizados em Power BI que centralizam informações,
            automatizam relatórios e permitem acompanhar os principais indicadores da sua empresa de
            forma visual, interativa e intuitiva.
          </p>
          <Link className="btn btn-outline sites-intro-cta" to="#dashboards">
            Explorar dashboards
          </Link>
        </header>

        {/* 2. Soluções */}
        <section className="auto-benefits" aria-labelledby="bi-solutions-title">
          <div className="auto-reveal" data-reveal="">
            <p className="eyebrow">O que fazemos</p>
            <h2 className="auto-heading" id="bi-solutions-title">
              Principais soluções
            </h2>
          </div>
          <ul className="auto-benefits-list">
            {solutions.map((solution) => (
              <li className="auto-reveal" data-reveal="" key={solution.text}>
                <ServiceIcon name={solution.icon} />
                <span>{solution.text}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 3. Galeria */}
        <section className="sites-portfolio" id="dashboards" aria-labelledby="bi-gallery-title">
          <p className="eyebrow">Portfólio</p>
          <h2 className="sites-portfolio-title" id="bi-gallery-title">
            Explore nossos dashboards
          </h2>
          <p className="sites-portfolio-lead">
            Conheça alguns dos dashboards desenvolvidos por nossa equipe e explore, na prática, as
            possibilidades da análise de dados interativa.
          </p>

          <ul className="site-grid">
            {dashboards.map((dashboard) => (
              <li className="auto-reveal" data-reveal="" key={dashboard.id}>
                <DashboardCard dashboard={dashboard} />
              </li>
            ))}
          </ul>
          <p className="bi-note">
            Os dados exibidos são fictícios ou de fontes públicas, usados apenas para demonstração.
          </p>
        </section>

        {/* 4. Chamada comercial */}
        <section className="auto-final auto-reveal" data-reveal="" aria-labelledby="bi-final-title">
          <h2 className="auto-heading" id="bi-final-title">
            Quer visualizar os resultados da sua empresa dessa forma?
          </h2>
          <p className="auto-section-lead">
            Desenvolvemos soluções de Business Intelligence adaptadas à realidade do seu negócio,
            conectando suas informações e transformando dados em indicadores que facilitam a gestão.
          </p>
          <a
            className="btn btn-primary auto-contact"
            href={CONTACT}
            target="_blank"
            rel="noopener noreferrer"
          >
            Solicitar um orçamento<span aria-hidden="true">↗</span>
            <span className="auto-sr-only"> (abre o WhatsApp em uma nova aba)</span>
          </a>
        </section>
      </div>
    </article>
  )
}
