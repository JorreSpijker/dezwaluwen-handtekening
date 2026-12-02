export type SignatureData = {
  naam: string
  functie: string
  telefoon: string
  email: string
}

export const LOGO = 'https://www.dezwaluwen.nl/wp-content/uploads/dezwaluwen/logo_signature.png'
const TD = 'font-family: Arial, sans-serif; font-size: 12pt; text-align: left;'
const TD_SMALL = 'font-family: Arial, sans-serif; font-size: 10pt; text-align: left;'
const ADRES = 'Sportpark Hengelder<br />Marconistraat 18 <br />6902 PC Zevenaar'

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function naamFunctie(d: SignatureData): string {
  return [d.naam, d.functie].filter(Boolean).map(escapeHtml).join('<br />')
}

function contact(d: SignatureData): string {
  const regels = ['<strong>W:</strong> <a href="https://www.dezwaluwen.nl">dezwaluwen.nl</a>']
  if (d.telefoon) regels.push(`<strong>T:</strong> ${escapeHtml(d.telefoon)}`)
  if (d.email) regels.push(`<strong>E:</strong> ${escapeHtml(d.email)}`)
  return regels.join('<br />')
}

export function wideSignature(d: SignatureData): string {
  return `<table style="border-collapse: collapse; word-break: normal;">
<tbody>
<tr>
<td style="${TD} padding-bottom:5px;" colspan="2">
Met vriendelijke groet,
</td>
</tr>
<tr>
<td style="${TD} padding-bottom:20px;" colspan="2">
${naamFunctie(d)}
</td>
</tr>
<tr>
<td style="${TD} vertical-align: top; padding-right: 20px;" rowspan="2"><img src="${LOGO}" width="115" height="120" /></td>
<td style="${TD} vertical-align: top;">${contact(d)}</td>
</tr>
<tr>
<td style="${TD_SMALL} vertical-align: bottom;">${ADRES}</td>
</tr>
</tbody>
</table>`
}

export function stackedSignature(d: SignatureData): string {
  const contactRegels = ['W: dezwaluwen.nl']
  if (d.telefoon) contactRegels.push(`T: ${d.telefoon}`)
  if (d.email) contactRegels.push(`E: ${d.email}`)
  return [
    'Met vriendelijke groet,',
    [d.naam, d.functie].filter(Boolean).join('\n'),
    '[logo]',
    contactRegels.join('\n'),
    'Sportpark Hengelder\nMarconistraat 18\n6902 PC Zevenaar',
  ]
    .filter(Boolean)
    .join('\n\n')
}
