'use client'

import { useEffect } from 'react'
import * as CookieConsent from 'vanilla-cookieconsent'
import 'vanilla-cookieconsent/dist/cookieconsent.css'

import { ZASADY_URL } from '@/lib/odkazy'
import { SOUHLAS_COOKIE, SOUHLAS_UDALOST } from '@/lib/mereni'

type Okno = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }

/** Předá aktuální souhlas do Google Consent Mode a jako událost do dataLayer (pro značky v GTM). */
function predatSouhlas() {
  const w = window as Okno
  w.dataLayer = w.dataLayer || []
  const gtag = w.gtag ?? ((...args: unknown[]) => w.dataLayer!.push(args))
  const analyticke = CookieConsent.acceptedCategory('analytics')
  const marketingove = CookieConsent.acceptedCategory('marketing')
  const stav = (ano: boolean) => (ano ? 'granted' : 'denied')
  gtag('consent', 'update', {
    analytics_storage: stav(analyticke),
    ad_storage: stav(marketingove),
    ad_user_data: stav(marketingove),
    ad_personalization: stav(marketingove),
  })
  w.dataLayer.push({ event: SOUHLAS_UDALOST, cookie_consent: { analytics: analyticke, marketing: marketingove } })
}

let spusteno = false

/** Cookies lišta (vanilla-cookieconsent). Vykresluje se jen tehdy, když je vyplněné ID kontejneru GTM. */
export function CookieLista() {
  useEffect(() => {
    if (spusteno) return
    spusteno = true
    CookieConsent.run({
      cookie: { name: SOUHLAS_COOKIE, expiresAfterDays: 182 },
      // lištu vidí i automatizované prohlížeče (testy); vyhledávačům nevadí
      hideFromBots: false,
      guiOptions: {
        consentModal: { layout: 'box', position: 'bottom right', equalWeightButtons: true, flipButtons: false },
        preferencesModal: { layout: 'box', equalWeightButtons: true, flipButtons: false },
      },
      categories: {
        necessary: { enabled: true, readOnly: true },
        analytics: {},
        marketing: {},
      },
      onConsent: predatSouhlas,
      onChange: predatSouhlas,
      language: {
        default: 'cs',
        translations: {
          cs: {
            consentModal: {
              title: 'Cookies na našem webu',
              description: `Nezbytné cookies zajišťují, aby web fungoval. S vaším souhlasem použijeme i analytické cookies, abychom věděli, jak web vylepšit, a marketingové cookies pro měření reklamy. Souhlas můžete kdykoli změnit odkazem „Nastavení cookies“ v patičce. <a href="${ZASADY_URL}">Zásady ochrany osobních údajů</a>`,
              acceptAllBtn: 'Přijmout vše',
              acceptNecessaryBtn: 'Odmítnout vše',
              showPreferencesBtn: 'Nastavení',
            },
            preferencesModal: {
              title: 'Nastavení cookies',
              acceptAllBtn: 'Přijmout vše',
              acceptNecessaryBtn: 'Odmítnout vše',
              savePreferencesBtn: 'Uložit nastavení',
              closeIconLabel: 'Zavřít',
              sections: [
                {
                  description: 'Vyberte, které cookies smíme používat. Volbu můžete kdykoli změnit v patičce webu.',
                },
                {
                  title: 'Nezbytné <span class="pm__badge">Vždy zapnuté</span>',
                  description: 'Bez nich web nefunguje – například si pamatují vaši volbu v této liště. Nesledují vás.',
                  linkedCategory: 'necessary',
                },
                {
                  title: 'Analytické',
                  description: 'Anonymně měří návštěvnost (například Google Analytics), abychom věděli, co na webu hledáte a co vylepšit.',
                  linkedCategory: 'analytics',
                },
                {
                  title: 'Marketingové',
                  description: 'Měří úspěšnost reklam a umožňují zobrazovat vám relevantní reklamu na jiných webech a sociálních sítích.',
                  linkedCategory: 'marketing',
                },
                {
                  title: 'Více informací',
                  description: `Podrobnosti najdete v <a href="${ZASADY_URL}">zásadách ochrany osobních údajů</a>.`,
                },
              ],
            },
          },
        },
      },
    })
  }, [])

  return null
}

/** Odkaz v patičce, kterým jde souhlas kdykoli změnit. */
export function NastaveniCookies({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => CookieConsent.showPreferences()}>
      Nastavení cookies
    </button>
  )
}
