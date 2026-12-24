import { Link } from '../router.jsx'

export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Vexo — página inicial">
      <svg className="logo-icon" viewBox="0 0 48 42" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="44" height="30" rx="5" stroke="currentColor" strokeWidth="2.5" />
        <path
          d="M15 13.5l4 7 4-7"
          stroke="var(--primary-light)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M26.5 20.5h6.5" stroke="var(--primary-light)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M17 39h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <span className="logo-text">
        Vexo<span className="logo-accent">.</span>
      </span>
    </Link>
  )
}
