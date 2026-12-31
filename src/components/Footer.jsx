import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'
import QuoteLink from './QuoteLink.jsx'
import ServiceIcon from './ServiceIcon.jsx'
import { Link } from '../router.jsx'
import { EMAIL, SERVICE_AREA, phones, socials } from '../data/contact.js'
import { navLinks } from '../data/navigation.js'
import './Footer.css'

function backToTop() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
}

/** Rodapé de todas as páginas. Os contatos e as redes sociais ficam em src/data/contact.js. */
export default function Footer() {
  // Começa com o ano do build, igual ao do HTML pronto, e corrige se ele já tiver virado
  const [year, setYear] = useState(__BUILD_YEAR__)
  useEffect(() => setYear(new Date().getFullYear()), [])

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo />
            <p className="footer-about">
              Desenvolvimento de software e soluções em tecnologia para empresas de todos os
              segmentos.
            </p>
            {socials.length > 0 && (
              <ul className="footer-socials" aria-label="Redes sociais">
                {socials.map((s) => (
                  <li key={s.name}>
                    <a
                      className="footer-icon-btn"
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${s.name} (abre em uma nova aba)`}
                    >
                      <ServiceIcon name={s.icon} />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <nav aria-labelledby="footer-nav-title">
            <h2 className="footer-title" id="footer-nav-title">
              Navegação
            </h2>
            <ul className="footer-list">
              <li>
                <Link className="footer-link" to="/">
                  Início
                </Link>
              </li>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link className="footer-link" to={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <QuoteLink className="footer-link">Solicitar orçamento</QuoteLink>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="footer-title">Contato</h2>
            <ul className="footer-list">
              {phones.map((phone) => (
                <li key={phone.href}>
                  <a
                    className="footer-link footer-item"
                    href={phone.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ServiceIcon name="call" />
                    <span>
                      {phone.label}
                      <span className="auto-sr-only"> (abre o WhatsApp em uma nova aba)</span>
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <a className="footer-link footer-item" href={`mailto:${EMAIL}`}>
                  <ServiceIcon name="mail" />
                  <span className="footer-email">{EMAIL}</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer-title">Área de atuação</h2>
            <p className="footer-item footer-area">
              <ServiceIcon name="pin" />
              <span>{SERVICE_AREA}</span>
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-legal">
            © {year} Vexo Tecnologia. Todos os direitos reservados.
          </p>
          <button
            type="button"
            className="footer-icon-btn"
            onClick={backToTop}
            aria-label="Voltar ao topo da página"
          >
            <ServiceIcon name="arrowUp" />
          </button>
        </div>
      </div>
    </footer>
  )
}
