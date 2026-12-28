import { useRef } from 'react'
import QuoteLink from './QuoteLink.jsx'
import { useReveal } from './useReveal.js'
import './QuoteCta.css'

/** Chamada final da home para pedir um orçamento. */
export default function QuoteCta() {
  const sectionRef = useRef(null)
  useReveal(sectionRef)

  return (
    <section className="quote-cta" aria-labelledby="quote-cta-title" ref={sectionRef}>
      <div className="container">
        <div className="quote-cta-box auto-reveal" data-reveal="">
          <h2 className="sites-final-title" id="quote-cta-title">
            Vamos tirar seu projeto do papel?
          </h2>
          <p className="sites-final-text">
            Conte um pouco sobre o que sua empresa precisa e descubra como podemos ajudar.
          </p>
          <QuoteLink className="btn btn-primary">Solicitar orçamento</QuoteLink>
        </div>
      </div>
    </section>
  )
}
