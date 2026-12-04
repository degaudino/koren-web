'use server'

import config from '@payload-config'
import { after } from 'next/server'
import { getPayload } from 'payload'
import { z } from 'zod'

import { sestavitEmailPoptavky } from '@/lib/poptavkaEmail'
import { zkontrolovatPrilohy } from '@/lib/prilohy'
import { TYPY_STOLU } from '@/payload/options'

export type PoptavkaState = {
  status: 'idle' | 'ok' | 'error'
  message?: string
  errors?: Partial<Record<string, string[]>>
  values?: Record<string, string>
}

const schema = z.object({
  jmeno: z.string().trim().min(2, { error: 'Napište, jak vám máme říkat.' }).max(100),
  email: z.email({ error: 'Zkontrolujte e-mail, takhle na něj nedokážeme odpovědět.' }).max(200),
  telefon: z
    .string()
    .trim()
    .max(30)
    .regex(/^[+\d\s()-]*$/, { error: 'Telefon může obsahovat jen čísla, mezery a +.' }),
  typStolu: z.enum(['', ...TYPY_STOLU.map((t) => t.value)] as [string, ...string[]]),
  rozmery: z.string().trim().max(100),
  zprava: z.string().trim().max(3000, { error: 'Zpráva je příliš dlouhá (max. 3 000 znaků).' }),
  souhlas: z.literal('on', { error: 'Potvrďte prosím, že jste se seznámili se zásadami zpracování osobních údajů.' }),
})

export async function odeslatPoptavku(_prev: PoptavkaState, formData: FormData): Promise<PoptavkaState> {
  const raw = Object.fromEntries(
    ['jmeno', 'email', 'telefon', 'typStolu', 'rozmery', 'zprava', 'souhlas'].map((k) => [
      k,
      String(formData.get(k) ?? ''),
    ]),
  )

  // past na roboty – skryté pole, které člověk nevyplní
  if (formData.get('web')) return { status: 'ok' }

  const parsed = schema.safeParse(raw)
  const errors: Record<string, string[]> = parsed.success ? {} : z.flattenError(parsed.error).fieldErrors

  const soubory = formData.getAll('prilohy').filter((f): f is File => f instanceof File && f.size > 0)
  const chybaPriloh = zkontrolovatPrilohy(soubory)
  if (chybaPriloh) errors.prilohy = [chybaPriloh]
  // prohlížeč po odeslání vybrané soubory zapomene – při chybě je potřeba vybrat je znovu
  else if (soubory.length && (!parsed.success || Object.keys(errors).length))
    errors.prilohy = ['Po opravě prosím vyberte přílohy znovu.']

  if (!parsed.success || Object.keys(errors).length) {
    return { status: 'error', errors, values: raw }
  }

  const data = parsed.data
  try {
    const payload = await getPayload({ config })

    const prilohyIds: number[] = []
    for (const soubor of soubory) {
      const priloha = await payload.create({
        collection: 'prilohy',
        data: {},
        file: {
          data: Buffer.from(await soubor.arrayBuffer()),
          mimetype: soubor.type,
          name: soubor.name,
          size: soubor.size,
        },
        overrideAccess: true,
      })
      prilohyIds.push(priloha.id)
    }

    const poptavka = await payload.create({
      collection: 'poptavky',
      data: {
        jmeno: data.jmeno,
        email: data.email,
        telefon: data.telefon || undefined,
        typStolu: (data.typStolu || undefined) as (typeof TYPY_STOLU)[number]['value'] | undefined,
        rozmery: data.rozmery || undefined,
        zprava: data.zprava || undefined,
        prilohy: prilohyIds,
        souhlas: true,
        stav: 'nova',
      },
      overrideAccess: true,
    })

    // upozornění do dílny – odešle se až po odpovědi zákazníkovi, takže na SMTP nečeká
    // a případný výpadek pošty formulář nerozbije. Bez SMTP v .env se e-mail jen vypíše do konzole.
    after(async () => {
      try {
        const nastaveni = await payload.findGlobal({ slug: 'nastaveni', depth: 0 })
        const to = nastaveni.notifikaceEmail || nastaveni.email
        if (!to) return
        await payload.sendEmail({
          to,
          replyTo: data.email,
          ...sestavitEmailPoptavky(
            {
              id: poptavka.id,
              jmeno: data.jmeno,
              email: data.email,
              telefon: data.telefon,
              typStolu: data.typStolu,
              rozmery: data.rozmery,
              zprava: data.zprava,
              pocetPriloh: prilohyIds.length,
            },
            process.env.NEXT_PUBLIC_SERVER_URL,
          ),
        })
      } catch (err) {
        payload.logger.error({ err }, 'Upozornění na poptávku se nepodařilo odeslat')
      }
    })

    return { status: 'ok' }
  } catch (err) {
    console.error('Uložení poptávky selhalo', err)
    return {
      status: 'error',
      message: 'Poptávku se nepodařilo uložit. Zkuste to prosím znovu, nebo nám napište přímo e-mailem.',
      values: raw,
    }
  }
}
