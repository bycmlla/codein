import { useEffect, useRef } from 'react'
import { Link, useDocumentMeta } from '../router.jsx'
import ServiceIcon from '../components/ServiceIcon.jsx'
import automationImage from '../assets/automation-flow.webp'
import automationImageSmall from '../assets/automation-flow-small.webp'
import './ServicePage.css'
import './AutomationsPage.css'

const CONTACT = `https://wa.me/5533998759437?text=${encodeURIComponent(
  'Olá! Gostaria de conversar sobre uma solução de automação para minha empresa.',
)}`

const solutions = [
  {
    title: 'Automação de Relatórios Gerenciais',
    icon: 'report',
    description:
      'Coleta, tratamento e consolidação automática de dados, com geração e envio periódico de relatórios aos gestores, facilitando o acompanhamento de indicadores e a tomada de decisões.',
    tags: ['Relatórios', 'Dados', 'Gestão'],
  },
  {
    title: 'Integração de ERPs e APIs',
    icon: 'workflow',
    description:
      'Integração entre sistemas de gestão empresarial e plataformas externas, permitindo a troca automática de informações, sincronização de dados e eliminação de retrabalhos.',
    tags: ['ERP', 'APIs', 'Integração'],
  },
  {
    title: 'Atendimento Inteligente de Leads',
    icon: 'ai',
    description:
      'Automação da captação e do atendimento de leads imobiliários com inteligência artificial integrada ao WhatsApp, realizando o primeiro contato personalizado com potenciais clientes, inclusive durante a madrugada e fora do horário comercial.',
    tags: ['Inteligência Artificial', 'WhatsApp', 'CRM'],
  },
  {
    title: 'Automação de Processos Financeiros',
    icon: 'finance',
    description:
      'Automatização do lançamento de informações salariais em sistemas ERP durante o processamento da folha de pagamento, reduzindo o tempo operacional e a possibilidade de erros de digitação.',
    tags: ['Financeiro', 'ERP', 'RPA'],
  },
  {
    title: 'Macros e Automações em Excel',
    icon: 'spreadsheet',
    description:
      'Desenvolvimento de macros personalizadas para automatizar cálculos, cruzamento de informações, tratamento de dados, preenchimento de planilhas e geração de relatórios.',
    tags: ['Excel', 'VBA', 'Dados'],
  },
]

const benefits = [
  { icon: 'finance', text: 'Redução de custos operacionais' },
  { icon: 'repeat', text: 'Eliminação de tarefas repetitivas' },
  { icon: 'check', text: 'Redução de erros humanos' },
  { icon: 'trend', text: 'Maior produtividade das equipes' },
  { icon: 'workflow', text: 'Integração entre diferentes sistemas' },
  { icon: 'clock', text: 'Possibilidade de operações automatizadas 24 horas por dia' },
]

function ContactButton({ children }) {
  return (
    <a className="btn btn-primary auto-contact" href={CONTACT} target="_blank" rel="noopener noreferrer">
      {children}<span aria-hidden="true">↗</span>
      <span className="auto-sr-only"> (abre o WhatsApp em uma nova aba)</span>
    </a>
  )
}

export default function AutomationsPage({ service }) {
  const pageRef = useRef(null)
  const titleRef = useRef(null)
  useDocumentMeta(service.seoTitle, service.seoDescription)

  useEffect(() => {
    if (!window.location.hash) titleRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.IntersectionObserver) {
      return
    }

    const elements = [...pageRef.current.querySelectorAll('[data-reveal]')]
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.dataset.reveal = 'visible'
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.08 })

    elements.forEach((element) => {
      // O conteúdo permanece visível sem JavaScript ou sem suporte à animação.
      if (element.getBoundingClientRect().top >= window.innerHeight) {
        element.dataset.reveal = 'pending'
        observer.observe(element)
      }
    })

    return () => {
      observer.disconnect()
      elements.forEach((element) => { element.dataset.reveal = '' })
    }
  }, [])

  return (
    <article className="service-page automations-page" ref={pageRef}>
      <div className="container">
        <nav aria-label="Você está em">
          <Link className="sp-back" to="/#servicos">
            <span aria-hidden="true">←</span> Voltar para serviços
          </Link>
        </nav>

        <header className="auto-hero">
          <div className="auto-hero-content">
            <p className="eyebrow">Serviços · {service.number}</p>
            <h1 className="sp-title auto-title" ref={titleRef} tabIndex={-1}>
              Automação<br />de Processos
            </h1>
            <p className="auto-subtitle">
              Menos tarefas manuais.<br /><span>Mais produtividade.</span>
            </p>
            <div className="auto-description">
              <p>
                Transformamos tarefas manuais e repetitivas em processos automatizados, permitindo
                que sua empresa reduza custos operacionais, minimize erros humanos e aumente a
                produtividade.
              </p>
              <p>
                Desenvolvemos soluções personalizadas que conectam sistemas, automatizam fluxos de
                trabalho e utilizam inteligência artificial para otimizar atividades do dia a dia,
                de acordo com as necessidades de cada negócio.
              </p>
            </div>
            <ContactButton>Solicitar uma solução personalizada</ContactButton>
          </div>

          <div className="auto-visual">
            <div className="auto-visual-stage">
              <img
                src={automationImage}
                srcSet={`${automationImageSmall} 960w, ${automationImage} 1672w`}
                sizes="(max-width: 900px) calc(100vw - 48px), (max-width: 1600px) 55vw, 880px"
                width="1672"
                height="941"
                alt="Planilhas e bases de dados conectadas a um fluxo de automação que gera relatórios e integra o WhatsApp."
                fetchPriority="high"
                decoding="async"
              />
              <svg className="auto-flow" viewBox="0 0 1672 941" fill="none" aria-hidden="true">
                <path pathLength="1" d="M411 296H465Q513 296 513 345V365Q513 415 563 415H600" />
                <path pathLength="1" d="M411 634H465Q513 634 513 583V567Q513 518 563 518H600" />
                <path pathLength="1" d="M1057 415H1105Q1155 415 1155 365V346Q1155 296 1206 296H1238" />
                <path pathLength="1" d="M1057 518H1105Q1155 518 1155 567V583Q1155 634 1206 634H1238" />
              </svg>
            </div>
          </div>
        </header>

        <section className="auto-solutions" aria-labelledby="auto-solutions-title">
          <div className="auto-section-head auto-reveal" data-reveal="">
            <p className="eyebrow">Soluções na prática</p>
            <h2 className="auto-heading" id="auto-solutions-title">Automações que já desenvolvemos</h2>
            <p className="auto-section-lead">
              Conheça algumas das soluções que desenvolvemos para otimizar processos e resolver
              desafios reais de empresas de diferentes segmentos.
            </p>
          </div>

          <ul className="auto-solutions-grid">
            {solutions.map((solution, index) => (
              <li className="auto-solution auto-reveal" data-reveal="" key={solution.title}>
                <article className="auto-solution-card">
                  <div className="auto-card-top">
                    <span className="auto-card-icon"><ServiceIcon name={solution.icon} /></span>
                    <span className="auto-card-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <h3>{solution.title}</h3>
                  <p>{solution.description}</p>
                  <ul className="auto-tags" aria-label="Áreas da solução">
                    {solution.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                </article>
              </li>
            ))}
          </ul>
        </section>

        <section className="auto-benefits" aria-labelledby="auto-benefits-title">
          <div className="auto-reveal" data-reveal="">
            <p className="eyebrow">Impacto na sua operação</p>
            <h2 className="auto-heading" id="auto-benefits-title">
              O que sua empresa ganha com a automação?
            </h2>
          </div>
          <ul className="auto-benefits-list">
            {benefits.map((benefit) => (
              <li className="auto-reveal" data-reveal="" key={benefit.text}>
                <ServiceIcon name={benefit.icon} />
                <span>{benefit.text}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="auto-final auto-reveal" data-reveal="" aria-labelledby="auto-final-title">
          <p className="eyebrow">Vamos conversar sobre seu processo</p>
          <h2 className="auto-heading" id="auto-final-title">
            Sua equipe ainda realiza tarefas que poderiam ser automatizadas?
          </h2>
          <p className="auto-section-lead">
            Conte-nos como funciona o seu processo atual. Vamos identificar oportunidades de
            automação e desenvolver uma solução personalizada para a sua empresa.
          </p>
          <ContactButton>Quero automatizar meus processos</ContactButton>
        </section>
      </div>
    </article>
  )
}
