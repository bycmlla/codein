/*
 * Roteador mínimo baseado na History API.
 * Suporta abrir uma URL diretamente, atualizar a página e o botão Voltar,
 * além de links para âncoras de outra página (ex.: "/#servicos").
 */
import { useEffect, useLayoutEffect, useRef, useSyncExternalStore } from 'react'

const listeners = new Set()
let version = 0
let lastWasPop = false

// Prefixo definido em `base` no vite.config.js (vazio quando o site fica na raiz do domínio).
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '')

/** Acrescenta o prefixo do site, se houver, a caminhos absolutos internos ("/servicos"). */
export function withBase(to) {
  return typeof to === 'string' && to.startsWith('/') && !to.startsWith('//') ? BASE + to : to
}

/** Remove o prefixo do site do caminho atual, para as rotas trabalharem sempre a partir de "/". */
function stripBase(pathname) {
  if (BASE && (pathname === BASE || pathname.startsWith(BASE + '/'))) {
    return pathname.slice(BASE.length) || '/'
  }
  return pathname
}

if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  // a posição de rolagem é restaurada por nós ao usar Voltar/Avançar
  window.history.scrollRestoration = 'manual'
}

function notify() {
  version += 1
  listeners.forEach((l) => l())
}

function onPopState() {
  lastWasPop = true
  notify()
}

function subscribe(listener) {
  listeners.add(listener)
  window.addEventListener('popstate', onPopState)
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) window.removeEventListener('popstate', onPopState)
  }
}

function saveScroll() {
  window.history.replaceState({ ...window.history.state, scrollY: window.scrollY }, '')
}

/**
 * Navega para outro endereço. Com `overlay`, o destino abre por cima da página atual
 * (ex.: o modal de um projeto): ela fica guardada em `background` e continua visível atrás.
 */
export function navigate(to, { overlay = false } = {}) {
  const url = new URL(withBase(to), window.location.href)
  const current = window.location.pathname + window.location.search + window.location.hash
  const next = url.pathname + url.search + url.hash
  saveScroll()
  const state = overlay ? { background: stripBase(window.location.pathname) } : null
  if (next !== current) window.history.pushState(state, '', next)
  lastWasPop = false
  notify()
}

/** Substitui a URL atual (sem criar entrada no histórico) — usado em redirecionamentos. */
export function redirect(to) {
  const url = new URL(withBase(to), window.location.href)
  window.history.replaceState(null, '', url.pathname + url.search + url.hash)
  lastWasPop = false
  notify()
}

/** Fecha o que foi aberto com `overlay`; se o endereço foi aberto direto, mostra `fallback`. */
export function closeOverlay(fallback) {
  if (window.history.state?.background) {
    window.history.back()
    return
  }
  window.history.replaceState({ scrollY: window.scrollY }, '', withBase(fallback))
  lastWasPop = true // mantém a rolagem onde está
  notify()
}

/** Componente que redireciona assim que é exibido. */
export function Redirect({ to }) {
  useLayoutEffect(() => {
    redirect(to)
  }, [to])
  return null
}

/** Página sendo gerada no build: o endereço vem de src/entry-server.jsx; o resto sai daqui. */
export const serverPage = { pathname: '/', title: undefined, description: undefined }

const getVersion = () => version

/** Re-renderiza a cada navegação e devolve a localização atual. */
export function useLocation() {
  useSyncExternalStore(subscribe, getVersion, getVersion)
  if (import.meta.env.SSR) return { pathname: serverPage.pathname, hash: '', key: 0 }
  return {
    pathname: stripBase(window.location.pathname),
    hash: window.location.hash,
    /** Página que deve continuar visível atrás do modal, se houver */
    background: window.history.state?.background,
    key: version,
  }
}

/** Link interno: navega sem recarregar; mantém o comportamento padrão com Ctrl/Cmd/clique do meio. */
export function Link({ to, onClick, overlay, ...props }) {
  function handleClick(e) {
    onClick?.(e)
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      props.target
    ) {
      return
    }
    e.preventDefault()
    navigate(to, { overlay })
  }

  return <a href={withBase(to)} onClick={handleClick} {...props} />
}

/**
 * Rola até a âncora (ou ao topo) sempre que a rota muda; no Voltar, restaura a posição.
 * `defaultAnchor` é o id usado quando o endereço não tem âncora.
 * Dentro da mesma página a rolagem é suave; ao trocar de página, já abre no lugar certo.
 */
export function useScrollOnNavigate(location, defaultAnchor) {
  const previousPath = useRef(null)

  useLayoutEffect(() => {
    const firstPage = previousPath.current === null
    const samePage = previousPath.current === location.pathname
    previousPath.current = location.pathname

    const savedY = window.history.state?.scrollY
    if ((lastWasPop || location.background) && typeof savedY === 'number') {
      window.scrollTo(0, savedY)
      return
    }
    if (location.background) return // abriu um modal: a página atrás fica onde está
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior = samePage && !reduceMotion ? 'smooth' : 'auto'
    const anchor = location.hash ? decodeURIComponent(location.hash.slice(1)) : defaultAnchor
    if (anchor) {
      const el = document.getElementById(anchor)
      if (el) {
        el.scrollIntoView({ behavior })
        return
      }
    }
    // A página já vem pronta do build: quem rolou antes de o JavaScript chegar fica onde está
    if (firstPage) return
    window.scrollTo({ top: 0, behavior })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.key])
}

// Salva a posição antes de recarregar/sair, para restaurá-la ao voltar
if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', saveScroll)
}

/** Título e descrição da página para SEO; ao sair (ex.: fechar um modal), volta aos anteriores. */
export function useDocumentMeta(title, description) {
  if (import.meta.env.SSR) Object.assign(serverPage, { title, description })

  useEffect(() => {
    const previousTitle = document.title
    document.title = title
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.appendChild(meta)
    }
    const previousDescription = meta.getAttribute('content') ?? ''
    meta.setAttribute('content', description)
    return () => {
      document.title = previousTitle
      meta.setAttribute('content', previousDescription)
    }
  }, [title, description])
}
