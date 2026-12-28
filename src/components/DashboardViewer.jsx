import { useCallback, useEffect, useRef, useState } from 'react'
import ServiceIcon from './ServiceIcon.jsx'
import './DashboardViewer.css'

/** O Power BI ainda monta os gráficos por alguns instantes depois de a página dele carregar. */
const REVEAL_DELAY = 4000
/** A partir daqui, avisa que a demora é normal. */
const SLOW_AFTER = 12000

/*
 * Relatório do Power BI incorporado, com carregamento, tela cheia e link para abrir fora do site.
 * O iframe só existe enquanto este componente está na tela.
 */
export default function DashboardViewer({ titulo, powerBiUrl, capa }) {
  const rootRef = useRef(null)
  const [loaded, setLoaded] = useState(false)
  const [ready, setReady] = useState(false)
  const [slow, setSlow] = useState(false)
  const [native, setNative] = useState(false) // tela cheia do navegador
  const [expanded, setExpanded] = useState(false) // alternativa onde ela não existe (ex.: iPhone)
  const isFull = native || expanded

  useEffect(() => {
    if (!loaded) return undefined
    const timer = setTimeout(() => setReady(true), REVEAL_DELAY)
    return () => clearTimeout(timer)
  }, [loaded])

  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), SLOW_AFTER)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const onChange = () => setNative(document.fullscreenElement === rootRef.current)
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  useEffect(() => {
    if (!expanded) return undefined
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setExpanded(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = overflow
      window.removeEventListener('keydown', onKey)
    }
  }, [expanded])

  const toggleFull = useCallback(async () => {
    if (document.fullscreenElement) {
      await document.exitFullscreen()
    } else if (expanded) {
      setExpanded(false)
    } else {
      try {
        await rootRef.current.requestFullscreen()
      } catch {
        setExpanded(true)
        return
      }
      // no celular, já vira para a horizontal onde o navegador permite
      if (window.matchMedia('(max-width: 760px)').matches) {
        screen.orientation?.lock?.('landscape').catch(() => {})
      }
    }
  }, [expanded])

  return (
    <section
      className={`dv${isFull ? ' is-full' : ''}${expanded ? ' is-expanded' : ''}`}
      ref={rootRef}
      aria-label={`Relatório interativo: ${titulo}`}
    >
      <div className="dv-bar">
        <p className="dv-hint">
          {isFull ? (
            titulo
          ) : (
            <>
              <span className="dv-hint-desktop">
                Relatório interativo: use os filtros e clique nos gráficos.
              </span>
              <span className="dv-hint-mobile">
                Para ver melhor no celular, abra em tela cheia e vire o aparelho.
              </span>
            </>
          )}
        </p>
        <div className="dv-actions">
          <button type="button" className="dv-btn" onClick={toggleFull}>
            <ServiceIcon name={isFull ? 'collapse' : 'expand'} />
            {isFull ? 'Sair da tela cheia' : 'Tela cheia'}
          </button>
          <a className="dv-btn" href={powerBiUrl} target="_blank" rel="noopener noreferrer">
            <ServiceIcon name="external" />
            Abrir no Power BI
          </a>
        </div>
      </div>

      <div className="dv-frame" aria-busy={!ready}>
        <iframe
          title={`Dashboard ${titulo} no Power BI`}
          src={powerBiUrl}
          allow="fullscreen"
          onLoad={() => setLoaded(true)}
        />
        <div className={`dv-loading${ready ? ' is-done' : ''}`} role="status">
          {!ready && (
            <>
              {capa && <img src={capa.thumb} alt="" />}
              <div className="dv-loading-box">
                <span className="dv-spinner" aria-hidden="true" />
                <p>Carregando o relatório…</p>
                {slow && <p className="dv-slow">A primeira abertura pode levar alguns segundos a mais.</p>}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
