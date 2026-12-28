import { useRef } from 'react'
import AboutVisual from './AboutVisual.jsx'
import { useReveal } from './useReveal.js'
import './About.css'

/*
 * Foto dos fundadores. Enquanto for `null`, aparece o símbolo da Vexo (AboutVisual).
 * Para trocar, salve a foto em src/assets (de preferência 5:4, com 1300px ou mais), importe-a
 * no topo deste arquivo e preencha:
 *
 *   import founders from '../assets/fundadores.webp'
 *   const photo = { src: founders, alt: 'Camila Carvalho e Gustavo Assunção, fundadores da Vexo' }
 *
 * A moldura já tem o tamanho certo; `position` é opcional e ajusta o enquadramento (ex.: '50% 30%').
 */
const photo = null

export default function About() {
  const sectionRef = useRef(null)
  useReveal(sectionRef)

  return (
    <section className="about" id="sobre" aria-labelledby="about-title" ref={sectionRef}>
      <div className="container about-grid">
        <div className="auto-reveal" data-reveal="">
          <p className="eyebrow">Sobre nós</p>
          <h2 className="services-title" id="about-title">
            Conheça a <span className="highlight">Vexo.</span>
          </h2>
          <p className="services-lead about-text">
            A Vexo Tecnologia foi fundada por <strong>Camila Carvalho</strong> e{' '}
            <strong>Gustavo Assunção</strong>, ambos graduados em Análise e Desenvolvimento de
            Sistemas pelo Instituto Federal Baiano (IF&nbsp;Baiano).
          </p>
          <p className="services-lead about-text">
            Combinamos conhecimento técnico, experiência prática e visão de negócio para desenvolver
            soluções tecnológicas que simplificam processos e impulsionam o crescimento das empresas.
          </p>
        </div>

        <div className="about-media auto-reveal" data-reveal="">
          {photo ? (
            <img
              className="about-photo"
              src={photo.src}
              alt={photo.alt}
              style={{ objectPosition: photo.position }}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <AboutVisual />
          )}
        </div>
      </div>
    </section>
  )
}
