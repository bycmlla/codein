import Logo from './Logo.jsx'
import QuoteLink from './QuoteLink.jsx'
import { Link } from '../router.jsx'
import { navLinks } from '../data/navigation.js'
import './Header.css'

export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <Logo />
        <nav className="nav" aria-label="Navegação principal">
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link className="nav-link" to={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <QuoteLink className="btn btn-outline nav-cta">
            Orçamento
          </QuoteLink>
        </nav>
      </div>
    </header>
  )
}
