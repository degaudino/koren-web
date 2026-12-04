import type React from 'react'

/**
 * Logo KOŘEN: průřez kmenem (letokruhy kolem mimostředné dřeně) se zářezem
 * ve tvaru „V“ – řez pilou a zároveň háček nad Ř. Háček v nápisu má stejnou
 * dubovou barvu. Čáry používají currentColor, takže logo funguje na světlém
 * i tmavém pozadí.
 */

const DUB = '#b7833f'

export function LogoZnak({ className, id = 'logo', style }: { className?: string; id?: string; style?: React.CSSProperties }) {
  const maska = `${id}-zarez`
  return (
    <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true" focusable="false">
      <defs>
        <mask id={maska} maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
          <rect width="64" height="64" fill="#fff" />
          {/* zářez = háček */}
          <path d="M21.5 0 L32 15.5 L42.5 0 Z" fill="#000" />
        </mask>
      </defs>
      <g mask={`url(#${maska})`} fill="none" stroke="currentColor" strokeLinejoin="round">
        {/* kůra */}
        <path d="M60.2 34C60.6 36.8 60.8 40 60 42.7C59.2 45.5 57.5 48.3 55.5 50.4C53.5 52.5 50.7 54 48.2 55.4C45.7 56.8 43 57.8 40.3 58.7C37.7 59.6 34.8 60.4 32 60.6C29.2 60.8 26.1 60.5 23.3 59.7C20.5 58.9 17.8 57.5 15.4 56C13 54.4 10.6 52.5 8.7 50.3C6.9 48 5.2 45.3 4.4 42.6C3.6 39.9 3.7 36.8 4 34C4.4 31.2 5.6 28.6 6.6 26.1C7.6 23.5 8.6 21.1 10.1 18.7C11.5 16.3 13 13.6 15.2 11.7C17.3 9.9 20.2 8.2 23 7.4C25.8 6.5 29.1 6.4 32 6.6C34.9 6.8 37.9 7.4 40.7 8.4C43.4 9.3 46.2 10.6 48.4 12.3C50.7 14 52.6 16.2 54.2 18.5C55.7 20.8 56.8 23.4 57.8 25.9C58.8 28.5 59.8 31.2 60.2 34Z" strokeWidth="4.5" />
        {/* letokruhy – nepravidelné, posunuté k dřeni */}
        <path d="M51.5 35.6C51.5 37.7 51.4 40 50.8 42C50.1 44 49 46.2 47.5 47.7C46 49.2 43.8 50.2 41.9 51.1C40 52 38.1 52.4 36.1 53.1C34.2 53.8 32.3 54.8 30.2 55.2C28.1 55.7 25.5 56.3 23.4 55.8C21.2 55.4 18.9 54.1 17.3 52.7C15.6 51.3 14.4 49.2 13.4 47.4C12.3 45.5 11.4 43.6 10.9 41.6C10.3 39.7 9.8 37.6 9.9 35.6C9.9 33.6 10.5 31.6 11.2 29.7C11.9 27.8 12.8 26 13.8 24.2C14.9 22.3 15.9 20.3 17.5 18.7C19 17.2 21.1 15.6 23.2 15C25.4 14.4 28 14.8 30.2 15.2C32.4 15.7 34.3 16.9 36.2 17.8C38.1 18.7 39.9 19.4 41.7 20.4C43.5 21.4 45.6 22.4 47 23.9C48.5 25.3 49.7 27.3 50.4 29.3C51.2 31.2 51.4 33.5 51.5 35.6Z" strokeWidth="2.4" />
        <path d="M42.7 37C42.4 38.4 41.6 39.7 41 40.9C40.4 42.2 39.8 43.3 39 44.4C38.2 45.5 37.3 46.6 36.2 47.4C35.2 48.2 33.8 48.7 32.5 49.2C31.2 49.6 29.8 50 28.4 50.2C27 50.5 25.3 50.8 23.8 50.5C22.4 50.2 20.7 49.5 19.7 48.5C18.7 47.5 18.2 45.8 17.6 44.5C17.1 43.2 17.1 41.9 16.7 40.7C16.3 39.4 15.6 38.3 15.3 37C15 35.7 14.6 34.1 14.9 32.8C15.1 31.4 15.9 30 16.8 28.9C17.7 27.8 18.9 26.8 20.1 26C21.3 25.2 22.6 24.4 24 24.1C25.4 23.7 27 23.6 28.4 23.8C29.8 24.1 31.1 24.9 32.3 25.4C33.6 26 34.6 26.5 35.9 27.1C37.1 27.7 38.7 28.1 39.9 29C41 29.9 42.3 31.2 42.8 32.5C43.3 33.8 43 35.6 42.7 37Z" strokeWidth="2.4" />
        <path d="M33.9 38.2C33.7 38.9 33.1 39.5 32.7 40.1C32.3 40.7 32 41.1 31.6 41.7C31.3 42.3 31.2 43.1 30.7 43.7C30.3 44.3 29.7 44.9 29 45.2C28.3 45.5 27.4 45.5 26.6 45.4C25.8 45.3 25.1 45.1 24.4 44.8C23.7 44.5 23 44.2 22.4 43.7C21.9 43.3 21.5 42.6 21.2 42C20.8 41.4 20.8 40.7 20.6 40.1C20.3 39.5 20 38.9 19.8 38.2C19.6 37.5 19.2 36.6 19.2 35.9C19.3 35.1 19.7 34.3 20.2 33.7C20.7 33.2 21.7 32.9 22.4 32.7C23.2 32.4 23.9 32.4 24.6 32.3C25.3 32.1 25.9 31.9 26.6 31.8C27.3 31.7 28.1 31.7 28.7 31.9C29.4 32 30.1 32.4 30.7 32.7C31.4 33.1 32.1 33.5 32.6 34C33.1 34.5 33.8 35.2 34 35.9C34.2 36.6 34.2 37.5 33.9 38.2Z" strokeWidth="2.4" />
      </g>
      {/* hrany zářezu */}
      <path d="M23.2 4.2 L32 17.2 L40.8 4.2" fill="none" stroke={DUB} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      {/* dřeň */}
      <circle cx="26.4" cy="38.4" r="1.9" fill="currentColor" />
    </svg>
  )
}

/** Háček nad R v dubové barvě (místo běžného Ř). */
function RsHackem() {
  return (
    <span style={{ position: 'relative', display: 'inline-block' }}>
      R
      <svg
        viewBox="0 0 20 10"
        style={{ position: 'absolute', left: '50%', top: '-0.2em', width: '0.5em', transform: 'translateX(-50%)' }}
        aria-hidden="true"
        focusable="false"
      >
        <path d="M2 1.5 L10 8.5 L18 1.5" fill="none" stroke={DUB} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}

/**
 * Nápis s logem. Název bere z Nastavení webu – „Ř“ dostane dubový háček.
 * Rozložení je v inline stylech, aby logo fungovalo i v administraci (bez Tailwindu).
 */
export function Logo({ nazev = 'KOŘEN', className = '', id }: { nazev?: string; className?: string; id?: string }) {
  const casti = nazev.split('Ř')
  return (
    <span
      className={className}
      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35em', lineHeight: 1 }}
      aria-label={nazev}
      role="img"
    >
      <LogoZnak id={id} style={{ width: '1.2em', height: '1.2em', flexShrink: 0 }} />
      <span
        aria-hidden="true"
        style={{
          fontFamily: 'var(--font-display, system-ui, sans-serif)',
          fontWeight: 800,
          letterSpacing: '0.01em',
          whiteSpace: 'nowrap',
          fontVariationSettings: "'wdth' 75",
        }}
      >
        {casti.map((c, i) => (
          <span key={i}>
            {c}
            {i < casti.length - 1 && <RsHackem />}
          </span>
        ))}
      </span>
    </span>
  )
}
