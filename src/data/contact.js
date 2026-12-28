/* Canal de contato do site: WhatsApp, com a mensagem inicial de cada página. */
const WHATSAPP = '5533998759437'

export const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`

/** Pedido de orçamento: usado por todos os botões de orçamento (ver components/QuoteLink.jsx). */
export const QUOTE_LINK = whatsappLink('Olá! Vim pelo site da Vexo e gostaria de um orçamento.')
