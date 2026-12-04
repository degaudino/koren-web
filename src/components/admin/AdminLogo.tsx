import { Logo, LogoZnak } from '@/components/Logo'

/** Logo na přihlašovací stránce administrace. */
export function AdminLogo() {
  return (
    <span style={{ fontSize: '2.6rem', color: 'var(--theme-text)' }}>
      <Logo id="logo-admin" />
    </span>
  )
}

/** Ikona v levém menu administrace. */
export function AdminIkona() {
  return <LogoZnak id="logo-admin-ikona" style={{ width: 28, height: 28, color: 'var(--theme-text)' }} />
}
