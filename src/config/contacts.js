// ==== Заполните контакты ====
// Пустое значение = канал скрыт на сайте (никаких заглушек).
// telegram: имя пользователя без @
// whatsapp: номер только цифрами, например 77011234567
// email:    адрес почты
export const CONTACTS = {
  telegram: 'adlet',
  whatsapp: '+77011234567',
  email: 'adlet@adlet.kz',
}

const formatPhone = (d) =>
  d.length === 11 ? `+${d[0]} (${d.slice(1, 4)}) ${d.slice(4, 7)}-${d.slice(7, 9)}-${d.slice(9)}` : `+${d}`

export function getChannels() {
  const tg = CONTACTS.telegram.trim().replace(/^@/, '')
  const wa = CONTACTS.whatsapp.replace(/\D/g, '')
  const em = CONTACTS.email.trim()
  return [
    tg && { key: 'tg', name: 'Telegram', value: `@${tg}`, href: `https://t.me/${tg}` },
    wa && { key: 'wa', name: 'WhatsApp', value: formatPhone(wa), href: `https://wa.me/${wa}` },
    em && { key: 'em', name: 'E-mail', value: em, href: `mailto:${em}` },
  ].filter(Boolean)
}
