import { useEffect } from 'react'

/** Marca o elemento de `ref` com `data-paused` enquanto ele está fora da tela, para o CSS pausar as animações. */
export function usePauseOffscreen(ref) {
  useEffect(() => {
    const element = ref.current
    if (!window.IntersectionObserver) return undefined

    const observer = new IntersectionObserver((entries) => {
      element.toggleAttribute('data-paused', !entries[entries.length - 1].isIntersecting)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref])
}
