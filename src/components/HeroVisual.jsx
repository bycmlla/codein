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

    // Só toca com o vídeo na tela e a aba à frente, para não gastar bateria nem pesar na
    // rolagem; e só depois de a página carregar, para não disputar a rede com ela.
    let visible = false
    let loaded = document.readyState === 'complete'
    const update = () => {
      if (loaded && visible && !document.hidden) {
        video.play().catch(() => {}) // bloqueado pelo navegador: fica a imagem
      } else {
        video.pause()
      }
    }
    const onLoad = () => {
      loaded = true
      update()
    }
    const observer = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting
      update()
    })
    observer.observe(video)
    window.addEventListener('load', onLoad)
    document.addEventListener('visibilitychange', update)

    return () => {
      observer.disconnect()
      window.removeEventListener('load', onLoad)
      document.removeEventListener('visibilitychange', update)
    }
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
