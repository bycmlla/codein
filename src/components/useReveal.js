import { useEffect } from 'react'

/** Revela, conforme a rolagem, os elementos com `data-reveal` (classe .auto-reveal) dentro de `ref`. */
export function useReveal(ref) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.IntersectionObserver) {
      return
    }

    const elements = [...ref.current.querySelectorAll('[data-reveal]')]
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
  }, [ref])
}
