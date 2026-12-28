/*
 * Contatos da Vexo: tudo o que o site mostra ou usa para contato sai deste arquivo.
 */

/**
 * Todos aparecem no rodapé, nesta ordem; o primeiro é o que recebe os pedidos de orçamento.
 *
 * - label: telefone como aparece no site.
 * - whatsapp: número da conta no WhatsApp, com DDI e DDD, só números. Contas criadas antes do
 *   nono dígito podem estar registradas sem o 9: nelas, o link com o 9 abre a tela de convite
 *   em vez da conversa.
 */
const WHATSAPP_CONTACTS = [
  { label: '(33) 99875-9437', whatsapp: '553398759437' },
  { label: '(71) 99681-5406', whatsapp: '5571996815406' },
]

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

export const whatsappLink = (message, number = WHATSAPP_CONTACTS[0].whatsapp) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`

/** Pedido de orçamento: usado por todos os botões de orçamento (ver components/QuoteLink.jsx). */
export const QUOTE_LINK = whatsappLink('Olá! Vim pelo site da Vexo e gostaria de um orçamento.')

/** Telefones do rodapé, com link para a conversa. */
export const phones = WHATSAPP_CONTACTS.map(({ label, whatsapp }) => ({
  label,
  href: whatsappLink('Olá! Vim pelo site da Vexo.', whatsapp),
}))
