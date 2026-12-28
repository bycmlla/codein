import { useCallback, useEffect, useRef, useState } from 'react'
import { closeOverlay, useDocumentMeta } from '../router.jsx'
import { Lightbox, useImageLabel } from './ProjectGallery.jsx'
import QuoteLink from './QuoteLink.jsx'
import YouTubeVideo, { YouTubeMark } from './YouTubeVideo.jsx'
import '../pages/SiteProjectPage.css'
import './ProjectModal.css'

/*
 * Modal com as informações e as imagens de um projeto do portfólio.
 * Abre por cima da página atual (ver `overlay` em Link, no router.jsx).
 *
 * Props:
 *   kind    — "sites", "sistemas" ou "aplicativos"
 *   project — item de siteProjects, systemProjects ou appProjects
 */

const kinds = {
  sites: { service: 'Desenvolvimento de Sites', of: 'do site' },
  sistemas: {
    service: 'Sistemas Sob Medida',
    of: 'do sistema',
    cta: 'Solicitar um sistema semelhante',
  },
  aplicativos: {
    service: 'Desenvolvimento de Aplicativos',
    of: 'do aplicativo',
    cta: 'Solicitar orçamento',
  },
}

export default function ProjectModal({ kind, project }) {
  const { service, of, cta } = kinds[kind]
  const { images, tags, features, video, youtube, url } = project
  const name = project.shortName ?? project.name
  // O vídeo do YouTube ocupa o lugar da imagem principal
  const hasMainImage = !youtube
  const paragraphs = project.about ?? [project.description].flat().filter(Boolean)

  const panelRef = useRef(null)
  const titleRef = useRef(null)
  const closing = useRef(false)
  const pressedBackdrop = useRef(false)
  const [zoomed, setZoomed] = useState(null)
  const label = useImageLabel(name, of, images, Boolean(project.cover))

  useDocumentMeta(
    `${name} — ${service} | Vexo Tecnologia`,
    project.summary ?? paragraphs[0] ?? `Conheça o projeto ${name}.`,
  )

  const close = useCallback(() => {
    if (closing.current) return // evita voltar duas páginas em um clique duplo
    closing.current = true
    closeOverlay(`/servicos/${kind}`)
  }, [kind])

  const closeZoom = useCallback(() => setZoomed(null), [])

  // Leva o foco ao modal, trava a rolagem da página e desfaz tudo ao fechar
  useEffect(() => {
    const previous = document.activeElement
    const { style } = document.body
    const { overflow, paddingRight } = style
    const scrollbar = window.innerWidth - document.documentElement.clientWidth

    titleRef.current?.focus({ preventScroll: true })
    style.overflow = 'hidden'
    if (scrollbar > 0) style.paddingRight = `${scrollbar}px` // a página não "pula" sem a barra

    return () => {
      style.overflow = overflow
      style.paddingRight = paddingRight
      previous?.focus?.({ preventScroll: true })
    }
  }, [])

  // Com uma imagem ampliada, o Esc fecha só a imagem (tratado no Lightbox)
  useEffect(() => {
    if (zoomed !== null) return undefined
    const onKey = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [zoomed, close])

  /** Mantém o Tab dentro do modal: ao passar de uma ponta, volta pela outra. */
  function focusEdge(edge) {
    const items = panelRef.current.querySelectorAll('a[href], button, video')
    items[edge === 'first' ? 0 : items.length - 1]?.focus()
  }

  return (
    <>
      <div
        className="pm-overlay"
        onPointerDown={(e) => {
          pressedBackdrop.current = e.target === e.currentTarget
        }}
        // só fecha se o clique começou e terminou fora do modal (e não ao selecionar texto)
        onClick={(e) => e.target === e.currentTarget && pressedBackdrop.current && close()}
      >
        <div
          className={`pm-panel pm-${kind}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="pm-title"
          ref={panelRef}
        >
          <span tabIndex={0} onFocus={() => focusEdge('last')} />
          <button type="button" className="pm-close" onClick={close} aria-label="Fechar projeto">
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
            </svg>
          </button>

          <div className="pm-scroll">
            <div className="pm-info">
              <h2 className="pm-title" id="pm-title" ref={titleRef} tabIndex={-1}>
                {project.title ?? project.name}
              </h2>
              {project.category && <p className="pm-category">{project.category}</p>}
              {tags?.length > 0 && (
                <ul className="pm-tags" aria-label="Tecnologias">
                  {tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              )}

              <div className="pm-text">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {features?.length > 0 && (
                <>
                  <h3 className="pm-label">Principais funcionalidades</h3>
                  <ul className="pm-features">
                    {features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </>
              )}

              {url && (
                <a className="btn btn-primary pm-action" href={url} target="_blank" rel="noopener noreferrer">
                  Visitar site <span aria-hidden="true">↗</span>
                </a>
              )}
              {cta && (
                <QuoteLink className="btn btn-primary pm-action">
                  {cta}
                </QuoteLink>
              )}
            </div>

            <div className="pm-media">
              {youtube && (
                <YouTubeVideo id={youtube.videoId} title={youtube.title} poster={youtube.poster} />
              )}
              {images.length > 0 ? (
                <ul className="pm-gallery" aria-label={`Imagens ${of} ${name}`}>
                  {youtube?.playlist && (
                    <li>
                      <a
                        className="pm-shot pm-playlist"
                        href={youtube.playlist.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <img src={youtube.playlist.image} alt="" />
                        <span className="pm-playlist-label">
                          <YouTubeMark />
                          <span>
                            Ver playlist no YouTube <span aria-hidden="true">↗</span>
                          </span>
                        </span>
                      </a>
                    </li>
                  )}
                  {images.map((img, i) => (
                    <li key={img.full} className={i === 0 && hasMainImage ? 'pm-main' : undefined}>
                      <button
                        type="button"
                        className="pm-shot"
                        onClick={() => setZoomed(i)}
                        aria-label={`Ampliar: ${label(i)}`}
                      >
                        <img src={i === 0 && hasMainImage ? img.full : img.thumb} alt="" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="pm-text">As imagens deste projeto ainda não foram adicionadas.</p>
              )}

              {video && (
                <>
                  <h3 className="pm-label">Demonstração em vídeo</h3>
                  <video
                    className="pm-video"
                    controls
                    playsInline
                    preload="none"
                    poster={project.gallery[0]?.full ?? project.cover?.full}
                    aria-label={`Demonstração ${of} ${name}`}
                  >
                    <source src={video} type="video/mp4" />
                    Seu navegador não suporta a reprodução de vídeo.{' '}
                    <a href={video}>Abrir o vídeo do {name}</a>.
                  </video>
                </>
              )}
            </div>
          </div>
          <span tabIndex={0} onFocus={() => focusEdge('first')} />
        </div>
      </div>

      {zoomed !== null && (
        <Lightbox
          name={name}
          images={images}
          index={zoomed}
          label={label}
          onChange={setZoomed}
          onClose={closeZoom}
        />
      )}
    </>
  )
}
