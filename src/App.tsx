import { useState } from 'react'
import { LOGO, stackedSignature, wideSignature, type SignatureData } from './signature'
import { copySource } from './copy'
import './App.css'

const FIELDS: { key: keyof SignatureData; label: string; placeholder: string; type: string }[] = [
  { key: 'naam', label: 'Naam', placeholder: 'Jan Gijssen', type: 'text' },
  { key: 'functie', label: 'Functie', placeholder: 'Oprichter KV de Zwaluwen', type: 'text' },
  { key: 'telefoon', label: 'Telefoon', placeholder: '06 12 34 56 78', type: 'tel' },
  { key: 'email', label: 'E-mail', placeholder: 'jan@dezwaluwen.nl', type: 'email' },
]

function CopyButton({ label, onCopy }: { label: string; onCopy: () => Promise<void> }) {
  const [done, setDone] = useState(false)
  return (
    <button
      onClick={async () => {
        await onCopy()
        setDone(true)
        setTimeout(() => setDone(false), 1500)
      }}
    >
      {done ? 'Gekopieerd' : label}
    </button>
  )
}

function Preview({ title, html, copy }: { title: string; html: string; copy: string }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      <p className="intro">
        Handtekening met logo naast de contactgegevens. De knop kopieert de HTML-code. Gebruik deze als je mailapp
        een HTML-handtekening ondersteunt. Mail je vanuit <a href="https://webmail.dezwaluwen.nl" target="_blank">webmail.dezwaluwen.nl</a>? Dan <strong>moet</strong> je deze gebruiken.
      </p>
      <h3>Uitleg instellen webmailomgeving</h3>
      <ol className="intro">
        <li>Ga naar <a href="https://webmail.dezwaluwen.nl" target="_blank">webmail.dezwaluwen.nl</a> en log in.</li>
        <li>Klik in zijbalk op "Instellingen" en ga naar "Identiteiten".</li>
        <li>Klik op je e-mailadres en klik onder "Ondertekening" op het icoontje met &lt;&gt;.</li>
        <li>Plak daar je handtekening en sla het op. Stel hem ook in als standaard.</li>
      </ol>
      <div className="preview" dangerouslySetInnerHTML={{ __html: html }} />
      <div className="actions">
        <CopyButton label="Kopieer handtekening" onCopy={() => copySource(copy)} />
      </div>
    </section>
  )
}

function TextPreview({ title, text, copy }: { title: string; text: string; copy: string }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      <p className="intro">
        Handtekening als platte tekst, voor mailapps zonder HTML-handtekening. Het logo voeg je zelf in op de plek
        van [logo]. Bijvoorbeeld voor mailapps op je telefoon.
      </p>
      <div className="preview preview-text">{text}</div>
      <div className="actions">
        <CopyButton label="Kopieer handtekening" onCopy={() => copySource(copy)} />
        <CopyButton label="Kopieer logo-URL" onCopy={() => copySource(LOGO)} />
        <span className="help" tabIndex={0} aria-label="Uitleg">
          ?
          <span className="help-text" role="tooltip">
            Alleen de tekst wordt gekopieerd. Plak deze in de handtekening-instellingen van je mailapp. Haal daarna
            [logo] weg en voeg op die plek zelf het logo in met de afbeeldingknop van je mailapp. Vraagt je mailapp
            om een webadres, gebruik dan "Kopieer logo-URL".
          </span>
        </span>
      </div>
    </section>
  )
}

export default function App() {
  const [data, setData] = useState<SignatureData>({ naam: '', functie: '', telefoon: '', email: '' })
  const [verbergTelefoon, setVerbergTelefoon] = useState(false)
  const voorbeeldVelden = Object.fromEntries(FIELDS.map((f) => [f.key, data[f.key] || f.placeholder])) as SignatureData
  const voorbeeld = verbergTelefoon ? { ...voorbeeldVelden, telefoon: '' } : voorbeeldVelden
  const kopie = verbergTelefoon ? { ...data, telefoon: '' } : data

  return (
    <main className="layout">
      <section className="card">
        <h1>E-mailhandtekening <br />KV de Zwaluwen</h1>
        {FIELDS.map((f) => {
          const veld = (
            <label key={f.key}>
              {f.label}
              <input
                type={f.type}
                placeholder={f.placeholder}
                value={data[f.key]}
                onChange={(e) => setData({ ...data, [f.key]: e.target.value })}
              />
            </label>
          )
          if (f.key !== 'telefoon') return veld
          return (
            <div key={f.key} className="field-row">
              {veld}
              <label className="check">
                <input
                  type="checkbox"
                  role="switch"
                  checked={verbergTelefoon}
                  onChange={(e) => setVerbergTelefoon(e.target.checked)}
                />
                Verbergen
              </label>
            </div>
          )
        })}
      </section>
      <div className="previews">
        <Preview title="Naast elkaar" html={wideSignature(voorbeeld)} copy={wideSignature(kopie)} />
        <TextPreview title="Onder elkaar" text={stackedSignature(voorbeeld)} copy={stackedSignature(kopie)} />
      </div>
    </main>
  )
}
