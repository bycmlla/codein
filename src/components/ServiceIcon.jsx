const paths = {
  // Contato e redes sociais — rodapé
  call: (
    <path d="M6.2 3.5h2.6a1 1 0 0 1 1 .8l.7 3.2a1 1 0 0 1-.5 1.1L8.2 9.7a12 12 0 0 0 6.1 6.1l1.1-1.8a1 1 0 0 1 1.1-.5l3.2.7a1 1 0 0 1 .8 1v2.6a2.2 2.2 0 0 1-2.4 2.2A16.4 16.4 0 0 1 4 5.9a2.2 2.2 0 0 1 2.2-2.4z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.2" />
      <path d="m3.8 7 8.2 6 8.2-6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-6.1 7-11.4A7 7 0 0 0 5 9.6C5 14.9 12 21 12 21z" />
      <circle cx="12" cy="9.8" r="2.5" />
    </>
  ),
  arrowUp: <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" />,
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.8" />
      <circle cx="12" cy="12" r="4" />
      <path d="M16.9 7.1h.01" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M8 10.8V16M8 8h.01M11.5 16v-5.2M11.5 13a2.2 2.2 0 0 1 4.4 0v3" />
    </>
  ),
  facebook: <path d="M14.5 21v-7.5h2.7l.5-3.2h-3.2V8.4c0-1 .5-1.7 1.8-1.7h1.5V3.8c-.6-.1-1.3-.2-2-.2-2.8 0-4.5 1.6-4.5 4.4v2.3H8.5v3.2h2.8V21z" />,
  youtube: (
    <>
      <rect x="2.8" y="5.5" width="18.4" height="13" rx="3.6" />
      <path d="m10.3 9.3 4.7 2.7-4.7 2.7z" />
    </>
  ),
  // Gráfico com linha de tendência — business intelligence
  analytics: (
    <>
      <path d="M3.5 3.5v17h17" />
      <path d="M8 17v-4M12.5 17V10.5M17 17v-6" />
      <path d="m7.5 8.5 4-3.5 3.5 2.5 5-4.5" />
    </>
  ),
  truck: (
    <>
      <path d="M2.5 5.5h11.5v11H9.5M4.5 16.5h-2v-11M14 9.5h4l3.5 3.5v3.5h-2M14 16.5h.5" />
      <circle cx="7" cy="17" r="2.2" />
      <circle cx="17" cy="17" r="2.2" />
    </>
  ),
  cost: (
    <>
      <path d="M12 3.5a8.5 8.5 0 1 0 8.5 8.5H12z" />
      <path d="M15.5 3.5a7 7 0 0 1 5 5h-5z" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 12h.01" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
      <path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13" />
      <path d="M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8" />
    </>
  ),
  expand: <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />,
  collapse: <path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5" />,
  external: <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />,
  report: (
    <>
      <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
      <path d="M14 3v6h6M8 16v2M12 13v5M16 11v7" />
    </>
  ),
  finance: (
    <>
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <circle cx="12" cy="12" r="3" />
      <path d="M6 9h.01M18 15h.01M2.5 9A4 4 0 0 0 6.5 5M17.5 19a4 4 0 0 1 4-4" />
    </>
  ),
  spreadsheet: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 8h18M3 14h18M9 8v13M15 8v13" />
    </>
  ),
  repeat: (
    <>
      <path d="m16 3 4 4-4 4M20 7H8a4 4 0 0 0-4 4M8 21l-4-4 4-4M4 17h12a4 4 0 0 0 4-4" />
    </>
  ),
  check: (
    <>
      <path d="m12 3 8 3v6c0 4-3.5 7-8 9-4.5-2-8-5-8-9V6z" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </>
  ),
  trend: (
    <>
      <path d="M3 4v16h18M6 15l5-5 4 3 6-7M16 6h5v5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  // Globo — sites
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17" />
      <path d="M12 3.5c2.4 2.4 3.5 5.3 3.5 8.5s-1.1 6.1-3.5 8.5c-2.4-2.4-3.5-5.3-3.5-8.5S9.6 5.9 12 3.5z" />
    </>
  ),
  // Camadas — sistemas
  layers: (
    <>
      <path d="M12 3.5 3.5 8 12 12.5 20.5 8 12 3.5z" />
      <path d="M3.5 12 12 16.5 20.5 12" />
      <path d="M3.5 16 12 20.5 20.5 16" />
    </>
  ),
  // Smartphone — aplicativos
  phone: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M10.5 18.2h3" />
    </>
  ),
  // Fluxo / conexões — automações e integrações
  workflow: (
    <>
      <rect x="3" y="3.5" width="7" height="6" rx="1.5" />
      <rect x="14" y="14.5" width="7" height="6" rx="1.5" />
      <path d="M6.5 9.5v3.5a2 2 0 0 0 2 2H14" />
      <path d="M10 6.5h5.5a2 2 0 0 1 2 2v6" />
    </>
  ),
  // Chip / circuito — inteligência artificial
  ai: (
    <>
      <rect x="6.5" y="6.5" width="11" height="11" rx="2" />
      <path d="M10 2.5v4M14 2.5v4M10 17.5v4M14 17.5v4M2.5 10h4M2.5 14h4M17.5 10h4M17.5 14h4" />
      <path d="M10 14.5l1.4-5h1.2l1.4 5M10.5 13h3" />
    </>
  ),
  // Monitor — suporte e infraestrutura
  support: (
    <>
      <rect x="3" y="4" width="18" height="12.5" rx="2" />
      <path d="M8.5 20h7" />
      <path d="M12 16.5V20" />
      <path d="M9.5 10.5l1.8 1.8 3.2-3.6" />
    </>
  ),
  // Megafone — presença e divulgação
  megaphone: (
    <>
      <path d="M4 10v4a1 1 0 0 0 1 1h2.5L14 19V5L7.5 9H5a1 1 0 0 0-1 1z" />
      <path d="M7.5 15l1 4.5" />
      <path d="M17.5 9.5a3.5 3.5 0 0 1 0 5" />
      <path d="M20 7a7 7 0 0 1 0 10" />
    </>
  ),
}

export default function ServiceIcon({ name, className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}
