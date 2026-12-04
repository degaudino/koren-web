/** Google Tag Manager + Consent Mode v2. Měření se spustí jen s vyplněným ID kontejneru. */

export const GTM_ID = /^GTM-[A-Z0-9]{4,12}$/

/** Vyčistí ID zadané v administraci; neplatné → null (měření vypnuté). */
export function gtmId(hodnota: unknown): string | null {
  if (typeof hodnota !== 'string') return null
  const id = hodnota.trim().toUpperCase()
  return GTM_ID.test(id) ? id : null
}

/** Lišta se zobrazí s platným ID GTM, nebo když je v administraci zapnuté testovací zobrazení. */
export function zobrazitListu(nastaveni: { gtmId?: string | null; cookieListaBezGtm?: boolean | null }): boolean {
  return Boolean(gtmId(nastaveni.gtmId) || nastaveni.cookieListaBezGtm)
}

/** Název cookie, do které lišta ukládá souhlas (výchozí název knihovny vanilla-cookieconsent). */
export const SOUHLAS_COOKIE = 'cc_cookie'

/** Událost v dataLayer po každém udělení nebo změně souhlasu – spouštěč pro značky v GTM. */
export const SOUHLAS_UDALOST = 'cookie_consent_update'

/**
 * Skript do <head>, který musí běžet před GTM:
 * 1. Consent Mode v2 – všechno kromě nezbytného je zakázané,
 * 2. vracející se návštěvník – souhlas se obnoví z cookie hned, ještě před prvním měřením,
 * 3. načtení kontejneru GTM.
 */
export function gtmSkript(id: string): string {
  return `window.dataLayer=window.dataLayer||[];
window.gtag=function(){dataLayer.push(arguments);};
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});
gtag('set','ads_data_redaction',true);
try{var m=document.cookie.match(/(?:^|; )${SOUHLAS_COOKIE}=([^;]*)/);if(m){var k=JSON.parse(decodeURIComponent(m[1])).categories||[];var a=k.indexOf('analytics')>-1?'granted':'denied',r=k.indexOf('marketing')>-1?'granted':'denied';gtag('consent','update',{analytics_storage:a,ad_storage:r,ad_user_data:r,ad_personalization:r});}}catch(e){}
(function(w,d,s,l,i){w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${JSON.stringify(id)});`
}
