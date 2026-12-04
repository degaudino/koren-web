/**
 * Průřez kmenem – nepravidelné letokruhy kolem mimostředné dřeně.
 * Tvar je deterministický (stejný na serveru i v prohlížeči).
 */
const RINGS = 26
const POINTS = 72

function ringPath(i: number): string {
  const base = 14 + i * 9.2 + Math.sin(i * 1.7) * 2.4
  const pts: [number, number][] = []
  for (let p = 0; p < POINTS; p++) {
    const a = (p / POINTS) * Math.PI * 2
    // vlnění kruhu + posun ke straně (dřeň není uprostřed)
    const wobble =
      Math.sin(a * 3 + i * 0.6) * (1.2 + i * 0.12) +
      Math.sin(a * 5 - i * 0.9) * (0.6 + i * 0.05) +
      Math.cos(a * 2 + 1.1) * i * 0.35
    const r = base + wobble
    pts.push([300 + Math.cos(a) * r * 1.04 - i * 1.1, 300 + Math.sin(a) * r])
  }
  // hladká uzavřená křivka (Catmull-Rom → Bézier)
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`
  for (let k = 0; k < POINTS; k++) {
    const p0 = pts[(k - 1 + POINTS) % POINTS]
    const p1 = pts[k]
    const p2 = pts[(k + 1) % POINTS]
    const p3 = pts[(k + 2) % POINTS]
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += `C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`
  }
  return d + 'Z'
}

const paths = Array.from({ length: RINGS }, (_, i) => ringPath(i))

export function Letokruhy({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 600" className={className} aria-hidden="true" focusable="false">
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          pathLength={1}
          className="letokruh"
          style={{
            animationDelay: `${i * 45}ms`,
            strokeWidth: i % 5 === 4 ? 2.2 : i === RINGS - 1 ? 5 : 1.1,
          }}
        />
      ))}
      {/* trhlina od kraje ke středu */}
      <path d="M520,262 L455,281 L401,286 L352,296" className="letokruh trhlina" style={{ animationDelay: `${RINGS * 45}ms` }} pathLength={1} />
    </svg>
  )
}
