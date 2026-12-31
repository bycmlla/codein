import { useEffect, useRef, useState } from 'react'
import './YouTubeVideo.css'

/** Símbolo do YouTube nas cores da marca. */
export function YouTubeMark() {
  return (
    <svg className="yt-mark" viewBox="0 0 28 20" aria-hidden="true">
      <rect width="28" height="20" rx="5" fill="#f03" />
      <path d="M11.2 5.6 18.6 10l-7.4 4.4z" fill="#fff" />
    </svg>
  )
}

/*
 * Vídeo do YouTube: mostra a capa e só carrega o player depois do clique,
 * para a página não depender do YouTube para abrir.
 *
 * Props:
 *   id     — código do vídeo (o que vem depois de "watch?v=")
 *   title  — nome do vídeo, usado nas descrições acessíveis
 *   poster — URL da capa
 */
export default function YouTubeVideo({ id, title, poster }) {
  const [playing, setPlaying] = useState(false)
  const frameRef = useRef(null)

  // O botão some ao dar play: o foco fica no quadro, e não perdido na página
  useEffect(() => {
    if (playing) frameRef.current?.focus({ preventScroll: true })
  }, [playing])

  return (
    <div className="yt-video" ref={frameRef} tabIndex={-1}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
          title={title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin" // sem isso o YouTube recusa o player
        />
      ) : (
        <button
          type="button"
          className="yt-play"
          onClick={() => setPlaying(true)}
          aria-label={`Assistir ao vídeo: ${title}`}
        >
          <img src={poster} alt="" decoding="async" />
          <span className="yt-play-label">
            <YouTubeMark />
            Assistir ao vídeo
          </span>
        </button>
      )}
    </div>
  )
}
