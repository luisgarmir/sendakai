// Datos de contacto y anclajes. Los textos traducibles están en es.ts y en.ts.
export const site = {
  name: 'Senda Kai',
  domain: 'sendakai.com.mx',
  phone: { label: '492 257 0000', href: 'tel:+524922570000' },
  email: 'danielesauhernandezcarrillo@gmail.com',
}

export const mailtoHref = (subject: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}`

export const navigation = [
  { key: 'services', hash: '#que-hacemos' },
  { key: 'method', hash: '#metodologia' },
  { key: 'experience', hash: '#experiencia' },
  { key: 'team', hash: '#equipo' },
  { key: 'contact', hash: '#contacto' },
] as const
