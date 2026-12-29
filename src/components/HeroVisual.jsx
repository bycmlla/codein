import { useEffect, useRef, useState } from 'react'
import posterDesktop from '../assets/hero/hero-desktop.webp'
import posterMobile from '../assets/hero/hero-mobile.webp'
import videoDesktop from '../assets/hero/hero-desktop.mp4'
import videoMobile from '../assets/hero/hero-mobile.mp4'
import './HeroVisual.css'

const DESKTOP = '(min-width: 961px)'

/*
 * Processador visto de cima, com uma luz que passa por ele (loop de 6s, sem áudio).
 *
 * A imagem é o primeiro quadro do vídeo: aparece na hora e continua no lugar quando
 * o vídeo não toca (movimento reduzido, economia de dados ou de bateria). Os pretos
 * do vídeo já foram igualados ao fundo do site (--bg); se ele mudar, gere de novo.
 */
export default function HeroVisual() {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      navigator.connection?.saveData
    ) {
      return
    }

    video.muted = true // exigido pelos navegadores para tocar sem clique

    // Só toca enquanto está na tela, para não gastar bateria no resto da página.
    const observer = new IntersectionObserver((entries) => {
      if (entries[entries.length - 1].isIntersecting) {
        video.play().catch(() => {}) // bloqueado pelo navegador: fica a imagem
      } else {
        video.pause()
      }
    }, { rootMargin: '200px' }) // começa a carregar um pouco antes de aparecer
    observer.observe(video)

    return () => observer.disconnect()
  }, [])

  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="hero-media">
        <picture>
          <source media={DESKTOP} srcSet={posterDesktop} />
          <img src={posterMobile} alt="" decoding="async" fetchPriority="high" />
        </picture>

        <video
          ref={videoRef}
          className={playing ? 'is-playing' : undefined}
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
        >
          <source media={DESKTOP} src={videoDesktop} type="video/mp4" />
          <source src={videoMobile} type="video/mp4" />
        </video>
      </div>
    </div>
  )
}
