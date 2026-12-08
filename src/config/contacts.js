// ==== Заполните контакты ====
// Пустое значение = канал скрыт на сайте (никаких заглушек).
// telegram: имя пользователя без @
// whatsapp: номер только цифрами, например 77011234567
// email:    адрес почты
// instagram: имя пользователя без @
export const CONTACTS = {
  telegram: '',
  whatsapp: '+77079393607',
  instagram: 'zentryx.01',
  email: 'zentryx.me@internet.ru',
}

const formatPhone = (d) =>
  d.length === 11 ? `+${d[0]} (${d.slice(1, 4)}) ${d.slice(4, 7)}-${d.slice(7, 9)}-${d.slice(9)}` : `+${d}`

export function getChannels() {
  const tg = CONTACTS.telegram.trim().replace(/^@/, '')
  const wa = CONTACTS.whatsapp.replace(/\D/g, '')
  const em = CONTACTS.email.trim()
  const ig = CONTACTS.instagram.trim().replace(/^@/, '')
  return [
    wa && { key: 'wa', name: 'WhatsApp', value: formatPhone(wa), href: `https://wa.me/${wa}` },
    ig && { key: 'ig', name: 'Instagram', value: `@${ig}`, href: `https://www.instagram.com/${encodeURIComponent(ig)}/` },
    tg && { key: 'tg', name: 'Telegram', value: `@${tg}`, href: `https://t.me/${tg}` },
    em && { key: 'em', name: 'E-mail', value: em, href: `mailto:${em}` },
  ].filter(Boolean)
}
