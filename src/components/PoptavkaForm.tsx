'use client'

import Link from 'next/link'
import { useActionState, useEffect, useRef } from 'react'

import { odeslatPoptavku, type PoptavkaState } from '@/app/(frontend)/actions'
import { ZASADY_URL } from '@/components/Paticka'

type Props = {
  typy: { value: string; label: string }[]
  podekovani: string
}

const initial: PoptavkaState = { status: 'idle' }

export function PoptavkaForm({ typy, podekovani }: Props) {
  const [state, action, pending] = useActionState(odeslatPoptavku, initial)
  const hotovoRef = useRef<HTMLDivElement>(null)
  const v = state.values ?? {}
  const e = state.errors ?? {}

  useEffect(() => {
    if (state.status === 'ok') hotovoRef.current?.focus()
  }, [state.status])

  if (state.status === 'ok') {
    return (
      <div ref={hotovoRef} tabIndex={-1} role="status" className="hotovo border-l-4 border-dub py-6 pl-6 outline-none">
        <p className="font-display text-3xl font-semibold leading-tight">Poptávka odeslána</p>
        <p className="mt-3 max-w-[48ch] text-lg">{podekovani}</p>
      </div>
    )
  }

  return (
    <form action={action} noValidate className="grid gap-6 sm:grid-cols-2" aria-describedby={state.message ? 'form-chyba' : undefined}>
      <Pole name="jmeno" label="Jméno" required autoComplete="name" defaultValue={v.jmeno} chyba={e.jmeno} />
      <Pole name="email" label="E-mail" type="email" required autoComplete="email" defaultValue={v.email} chyba={e.email} />
      <Pole name="telefon" label="Telefon" type="tel" autoComplete="tel" defaultValue={v.telefon} chyba={e.telefon} volitelne />

      <div className="pole">
        <label htmlFor="typStolu">
          Jaký stůl hledáte <span className="volitelne">nepovinné</span>
        </label>
        <select id="typStolu" name="typStolu" defaultValue={v.typStolu ?? ''}>
          <option value="">Vyberte…</option>
          {typy.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>

      <Pole
        name="rozmery"
        label="Přibližné rozměry"
        placeholder="např. 220 × 95 cm, pro 8 lidí"
        defaultValue={v.rozmery}
        chyba={e.rozmery}
        volitelne
        className="sm:col-span-2"
      />

      <div className="pole sm:col-span-2">
        <label htmlFor="zprava">
          Co si představujete <span className="volitelne">nepovinné</span>
        </label>
        <textarea
          id="zprava"
          name="zprava"
          rows={5}
          defaultValue={v.zprava}
          placeholder="Dřevo, hrana, podnož, kam stůl přijde…"
          aria-invalid={e.zprava ? true : undefined}
          aria-describedby={e.zprava ? 'zprava-chyba' : undefined}
        />
        {e.zprava && <Chyba id="zprava-chyba">{e.zprava[0]}</Chyba>}
      </div>

      <div className="pole sm:col-span-2">
        <label htmlFor="priloha">
          Fotka inspirace nebo místa <span className="volitelne">nepovinné, do 10 MB</span>
        </label>
        <input
          id="priloha"
          name="priloha"
          type="file"
          accept="image/jpeg,image/png,image/webp,image/heic,application/pdf"
          aria-invalid={e.priloha ? true : undefined}
          aria-describedby={e.priloha ? 'priloha-chyba' : undefined}
        />
        {e.priloha && <Chyba id="priloha-chyba">{e.priloha[0]}</Chyba>}
      </div>

      {/* past na roboty */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="web">Nevyplňujte</label>
        <input id="web" name="web" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-base">
          <input
            type="checkbox"
            name="souhlas"
            defaultChecked={v.souhlas === 'on'}
            className="mt-1.5 size-4 accent-dub"
            aria-invalid={e.souhlas ? true : undefined}
            aria-describedby={e.souhlas ? 'souhlas-chyba' : undefined}
          />
          <span>
            Beru na vědomí, že mé údaje použijete k odpovědi na tuto poptávku podle{' '}
            <Link href={ZASADY_URL} target="_blank" className="underline decoration-dub underline-offset-4">
              zásad zpracování osobních údajů
            </Link>
            .
          </span>
        </label>
        {e.souhlas && <Chyba id="souhlas-chyba">{e.souhlas[0]}</Chyba>}
      </div>

      {state.message && (
        <p id="form-chyba" role="alert" className="sm:col-span-2 border-l-4 border-[#E8A58C] pl-4">
          {state.message}
        </p>
      )}

      <div className="sm:col-span-2">
        <button type="submit" disabled={pending} className="tlacitko tlacitko--svetle">
          {pending ? 'Odesílám…' : 'Odeslat poptávku'}
        </button>
      </div>
    </form>
  )
}

type PoleProps = {
  name: string
  label: string
  type?: string
  required?: boolean
  volitelne?: boolean
  autoComplete?: string
  placeholder?: string
  defaultValue?: string
  chyba?: string[]
  className?: string
}

function Pole({ name, label, type = 'text', required, volitelne, chyba, className = '', ...rest }: PoleProps) {
  return (
    <div className={`pole ${className}`}>
      <label htmlFor={name}>
        {label} {volitelne && <span className="volitelne">nepovinné</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        aria-invalid={chyba ? true : undefined}
        aria-describedby={chyba ? `${name}-chyba` : undefined}
        {...rest}
      />
      {chyba && <Chyba id={`${name}-chyba`}>{chyba[0]}</Chyba>}
    </div>
  )
}

function Chyba({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="mt-1.5 text-sm text-[#F2C1AE]">
      {children}
    </p>
  )
}
