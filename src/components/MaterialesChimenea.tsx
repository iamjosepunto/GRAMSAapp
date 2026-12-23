// UBICACION: src/components/MaterialesChimenea.tsx
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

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

// Un dibujo por material, todos en una caja de 100 x 76
const DIBUJOS: { clave: string; fondo: string; dibujo: ReactNode }[] = [
  {
    clave: 'astillas',
    fondo: '#ffe7bd',
    dibujo: (
      <>
        <g strokeWidth="6.5" strokeLinecap="round">
          <path d="M22 60L70 20" stroke="#e0744a" />
          <path d="M30 64L78 26" stroke="#f2a93b" />
          <path d="M20 26L78 58" stroke="#d9603f" />
          <path d="M28 18L82 50" stroke="#f2a93b" />
          <path d="M18 44H84" stroke="#ff9f62" />
        </g>
        <path d="M44 32Q56 30 58 42Q58 54 46 54Q38 50 38 42Q38 34 44 32Z" fill="none" stroke="#d6156a" strokeWidth="4" />
        <path d="M44 32l-8 -9M44 32l-11 -1" stroke="#d6156a" strokeWidth="4" strokeLinecap="round" />
      </>
    )
  },
  {
    clave: 'pinas',
    fondo: '#d9f3e2',
    dibujo: (
      <g className="palma" style={{ transformOrigin: '50px 8px' }}>
        <path d="M50 4V14M50 10L28 4M50 10L72 4M50 12L32 14M50 12L68 14" stroke="#2f9e5a" strokeWidth="3" strokeLinecap="round" />
        <path d="M50 12Q74 22 72 44Q68 64 50 72Q32 64 28 44Q26 22 50 12Z" fill={CORTEZA} />
        {[
          [50, 22], [40, 30], [60, 30], [33, 41], [50, 39], [67, 41], [40, 51], [60, 51], [50, 61]
        ].map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${x - 8} ${y - 3}Q${x} ${y - 9} ${x + 8} ${y - 3}Q${x + 5} ${y + 7} ${x} ${y + 8}Q${x - 5} ${y + 7} ${x - 8} ${y - 3}Z`} fill="#f08a5a" stroke={CORTEZA} strokeWidth="1.5" />
        ))}
      </g>
    )
  },
  {
    clave: 'pastillas',
    fondo: '#e6dcff',
    dibujo: (
      <>
        <path d="M14 34L44 26V60L14 68Z" fill="#7a28c9" />
        <path d="M44 26L58 32V66L44 60Z" fill="#5b1c9b" />
        <path d="M14 34L28 40L58 32L44 26Z" fill="#9b55e0" />
        <path d="M29 38q-7 6 -5 12t5 8q6 -4 5 -10q-1 -3 -3 -4q0 -3 -2 -6Z" fill="#ffb700" />
        <rect x="64" y="54" width="26" height="13" rx="2.5" fill="#fffdf7" stroke="#b9a8d6" strokeWidth="1.6" />
        <path d="M77 54V67" stroke="#b9a8d6" strokeWidth="1.6" />
        <path className="llama" d="M77 54Q64 50 70 38Q74 34 75 24Q86 34 86 44Q86 52 77 54Z" fill="#ff7a2f" />
        <path className="llama" style={{ animationDelay: '-0.4s' }} d="M77 54Q71 50 74 43Q77 40 77 35Q83 42 82 47Q81 53 77 54Z" fill="#ffd21f" />
      </>
    )
  },
  {
    clave: 'papel',
    fondo: '#d6ecff',
    dibujo: (
      <>
        <path d="M14 22L58 14L66 58L22 66Z" fill="#fffdf7" stroke="#8fb4d8" strokeWidth="1.8" />
        <path d="M20 28L52 22" stroke="#43203f" strokeWidth="5" />
        <path d="M22 37L36 34.500M23 43L37 40.500M24 49L38 46.500M25 55L39 52.500M55 48L42 50.5" stroke="#8a93a8" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M40 32L54 29.500L56.5 42L42.5 44.500Z" fill="#4aa8ff" />
        <path d="M66 46Q72 40 78 45Q88 44 88 54Q92 62 84 67Q76 73 69 68Q59 68 60 59Q58 50 66 46Z" fill="#fffdf7" stroke="#8fb4d8" strokeWidth="1.8" />
        <path d="M68 52L75 56L82 50M75 56L73 65M66 60L70 63M80 60L85 57" fill="none" stroke="#8fb4d8" strokeWidth="1.8" strokeLinecap="round" />
      </>
    )
  },
  {
    clave: 'cerillas',
    fondo: '#ffd9e6',
    dibujo: (
      <>
        <path d="M12 42H56V66H12Z" fill="#d6156a" />
        <path d="M12 58H56V66H12Z" fill="#43203f" />
        <path d="M18 48H50" stroke="#ffd21f" strokeWidth="4" strokeLinecap="round" />
        <path d="M54 62L78 30" stroke="#f2b56b" strokeWidth="4.5" strokeLinecap="round" />
        <g transform="translate(79 28)">
          <path className="llama" d="M0 4Q-12 0 -7 -10Q-3 -14 -1 -23Q10 -12 9 -5Q8 3 0 4Z" fill="#ff7a2f" />
          <path className="llama" style={{ animationDelay: '-0.3s' }} d="M0 4Q-6 0 -3 -6Q0 -9 0 -13Q6 -6 5 -2Q4 3 0 4Z" fill="#ffd21f" />
        </g>
      </>
    )
  },
  {
    clave: 'guantes',
    fondo: '#fff0b8',
    dibujo: (
      <>
        {[0, 44].map((x) => (
          <g key={x} transform={x ? 'translate(98 0) scale(-1 1)' : undefined}>
            <path d="M18 50V24Q18 19 22 19Q26 19 26 24V17Q26 12 30 12Q34 12 34 17V22Q34 18 38 18Q42 18 42 23V38Q46 34 49 37Q50 40 46 45L42 52V54H18Z" fill="#ff7a2f" />
            <path d="M26 24V34M34 22V34" stroke="#d9552a" strokeWidth="2" strokeLinecap="round" />
            <rect x="15" y="52" width="30" height="15" rx="4" fill="#1763d6" />
            <path d="M20 59.500H40" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        ))}
      </>
    )
  }
]

// Que leña llevar y que hace falta para encender la chimenea
export default function MaterialesChimenea({ calidad, cuidado }: { calidad: ReactNode; cuidado: ReactNode }) {
  const { t } = useTranslation()

  return (
    <>
      <EscenaLena />
      {calidad}
      <h3 className="font-bold text-crema" style={{ fontSize: '6.8cqw', lineHeight: 1.3, margin: '6cqw 0 3cqw' }}>
        {t('chimenea.invierno.materiales.titulo')}
      </h3>
      <ul className="grid grid-cols-2" style={{ gap: '3cqw', marginBottom: '4cqw' }}>
        {DIBUJOS.map(({ clave, fondo, dibujo }) => (
          <li key={clave} className="overflow-hidden rounded-xl border-2 border-crema bg-surface">
            <svg viewBox="0 0 100 76" aria-hidden="true" className="block w-full" style={{ background: fondo }}>
              {dibujo}
            </svg>
            <p className="text-center font-bold text-ink" style={{ padding: '2cqw 1.5cqw', fontSize: '5cqw', lineHeight: 1.2 }}>
              {t(`chimenea.invierno.materiales.${clave}`)}
            </p>
          </li>
        ))}
      </ul>
      {cuidado}
    </>
  )
}
