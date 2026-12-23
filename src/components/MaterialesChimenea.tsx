// UBICACION: src/components/MaterialesChimenea.tsx
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import TablaMateriales from './TablaMateriales'

const CORTEZA = '#a63a5a'
const CORTE = '#ffc48f'
const ANILLO = '#ee9a5c'

// Leño visto de frente, con sus anillos
function Leno({ x, y, r, giro = 0 }: { x: number; y: number; r: number; giro?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro})`}>
      <circle r={r} fill={CORTEZA} />
      <circle r={r * 0.84} fill={CORTE} />
      <g fill="none" stroke={ANILLO} strokeWidth="2">
        <circle r={r * 0.62} />
        <circle r={r * 0.4} />
        <circle r={r * 0.18} />
        <path d={`M${r * 0.2} ${-r * 0.1}L${r * 0.78} ${-r * 0.3}`} />
      </g>
    </g>
  )
}

const DESTELLOS = [
  { x: 48, y: 48, retraso: '0s' },
  { x: 214, y: 34, retraso: '-0.8s' },
  { x: 366, y: 64, retraso: '-1.6s' }
]

// La leña recomendada: un buen monton de encina, con su cartel
function EscenaLena() {
  const { t } = useTranslation()

  return (
    <svg
      viewBox="0 0 400 230"
      role="img"
      aria-label={t('chimenea.invierno.calidad.dibujo')}
      className="block w-full rounded-xl font-mono font-bold"
      style={{ marginBottom: '4cqw' }}
    >
      <rect width="400" height="230" fill="#ffe7bd" />
      <circle cx="136" cy="120" r="112" fill="#ffd58a" />
      <path d="M0 194H400V230H0Z" fill="#ff9f62" />
      <Leno x={58} y={172} r={32} />
      <Leno x={122} y={172} r={32} giro={70} />
      <Leno x={186} y={172} r={32} giro={150} />
      <Leno x={90} y={117} r={32} giro={210} />
      <Leno x={154} y={117} r={32} giro={20} />
      <Leno x={122} y={62} r={32} giro={110} />
      <path d="M311 120V206" stroke="#d9603f" strokeWidth="8" strokeLinecap="round" />
      <rect x="245" y="70" width="132" height="68" rx="8" fill="#fffdf7" stroke="#d9603f" strokeWidth="4" />
      {t('chimenea.invierno.calidad.letrero').split('\n').map((linea, i) => (
        <text key={linea} x="311" y={98 + i * 26} textAnchor="middle" fontSize="22" fill="#43203f">
          {linea}
        </text>
      ))}
      {DESTELLOS.map(({ x, y, retraso }) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path className="estrella-luce" style={{ animationDelay: retraso }} d="M0 -13L3 -3L13 0L3 3L0 13L-3 3L-13 0L-3 -3Z" fill="#fff" stroke="#ffb700" strokeWidth="1.5" />
        </g>
      ))}
    </svg>
  )
}

// Que leña llevar y que hace falta para encender la chimenea
export default function MaterialesChimenea({ calidad, cuidado }: { calidad: ReactNode; cuidado: ReactNode }) {
  return (
    <>
      <EscenaLena />
      {calidad}
      <TablaMateriales
        apartado="chimenea.invierno.materiales"
        materiales={['astillas', 'pinas', 'pastillas', 'papel', 'cerillas', 'guantes']}
      />
      {cuidado}
    </>
  )
}
