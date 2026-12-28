import { QUOTE_LINK } from '../data/contact.js'

/** Botão de orçamento: abre o WhatsApp da Vexo com a mensagem pronta. */
export default function QuoteLink({ className, children }) {
  return (
    <a className={className} href={QUOTE_LINK} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="auto-sr-only"> (abre o WhatsApp em uma nova aba)</span>
    </a>
  )
}
