/*
 * Contatos da Vexo: tudo o que o site mostra ou usa para contato sai deste arquivo.
 */

/**
 * WhatsApp com DDI e DDD, só números. Todos aparecem no rodapé, nesta ordem;
 * o primeiro é o que recebe os pedidos de orçamento.
 */
const WHATSAPP_NUMBERS = ['5533998759437', '5571996815406']

export const EMAIL = 'vexotecnologia2026@gmail.com'

export const SERVICE_AREA = 'Atendimento em todo o Brasil.'

/** Redes sociais do rodapé: só aparecem as que tiverem o link preenchido. */
const socialNetworks = [
  { name: 'Instagram', icon: 'instagram', href: '' },
  { name: 'LinkedIn', icon: 'linkedin', href: '' },
  { name: 'Facebook', icon: 'facebook', href: '' },
  { name: 'YouTube', icon: 'youtube', href: '' },
]

export const socials = socialNetworks.filter((network) => network.href)

export const whatsappLink = (message, number = WHATSAPP_NUMBERS[0]) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`

/** Pedido de orçamento: usado por todos os botões de orçamento (ver components/QuoteLink.jsx). */
export const QUOTE_LINK = whatsappLink('Olá! Vim pelo site da Vexo e gostaria de um orçamento.')

/** Telefones do rodapé: 5533998759437 → (33) 99875-9437, com link para a conversa. */
export const phones = WHATSAPP_NUMBERS.map((number) => ({
  label: number.replace(/^55(\d{2})(\d{4,5})(\d{4})$/, '($1) $2-$3'),
  href: whatsappLink('Olá! Vim pelo site da Vexo.', number),
}))
