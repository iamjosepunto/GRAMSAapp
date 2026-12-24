// UBICACION: src/components/TablaMateriales.tsx
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

const CORTEZA = '#a63a5a'

// Un dibujo por material, todos en una caja de 100 x 76
const DIBUJOS = {
  astillas: {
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
  pinas: {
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
  pastillas: {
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
  papel: {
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
  cerillas: {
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
  guantes: {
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
  },
  pinzas: {
    fondo: '#d6ecff',
    dibujo: (
      <>
        <path d="M20 66Q26 36 44 12M36 70Q36 40 44 12" fill="none" stroke="#7d8aa5" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M17 68l6 -5M33 71l7 -3" stroke="#43203f" strokeWidth="6" strokeLinecap="round" />
        <circle cx="44" cy="12" r="5" fill="#d6156a" />
        <path d="M70 34V10" stroke="#d6156a" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M70 34V44" stroke="#7d8aa5" strokeWidth="5" />
        <path d="M58 44H82L80 70H60Z" fill="#a9b6cf" stroke="#7d8aa5" strokeWidth="2" strokeLinejoin="round" />
        <path d="M66 50V64M70 50V64M74 50V64" stroke="#d6ecff" strokeWidth="2.2" strokeLinecap="round" />
      </>
    )
  },
  cepillo: {
    fondo: '#ffd9e6',
    dibujo: (
      <>
        <path d="M10 60H90M10 68H90" stroke="#7d8aa5" strokeWidth="3" strokeLinecap="round" />
        <path d="M18 54V74M32 54V74M46 54V74M60 54V74M74 54V74M86 54V74" stroke="#a9b6cf" strokeWidth="3" strokeLinecap="round" />
        <g className="ola">
          <path d="M44 34L78 10" stroke="#1763d6" strokeWidth="8" strokeLinecap="round" />
          <path d="M22 30H52V41H22Z" fill="#1763d6" />
          <path d="M25 41V54M30 41V54M35 41V54M40 41V54M45 41V54M49 41V54" stroke="#ffb700" strokeWidth="3" strokeLinecap="round" />
        </g>
      </>
    )
  },
  aluminio: {
    fondo: '#e6dcff',
    dibujo: (
      <>
        <path d="M22 28H76L88 66H34Z" fill="#dfe6f2" stroke="#7d8aa5" strokeWidth="2" strokeLinejoin="round" />
        <path d="M34 36L50 60M52 34L64 54M66 36L76 60" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        <rect x="14" y="14" width="66" height="17" rx="8.5" fill="#b9c4de" stroke="#7d8aa5" strokeWidth="2" />
        <ellipse cx="78" cy="22.5" rx="5" ry="8.5" fill="#fffdf7" stroke="#7d8aa5" strokeWidth="2" />
        <circle cx="78" cy="22.5" r="2.6" fill="#7a28c9" />
        <g transform="translate(24 18)">
          <path className="estrella-luce" d="M0 -9L2 -2L9 0L2 2L0 9L-2 2L-9 0L-2 -2Z" fill="#fff" stroke="#ffb700" strokeWidth="1.2" />
        </g>
      </>
    )
  },
  bandejas: {
    fondo: '#d9f3e2',
    dibujo: (
      <>
        <path d="M8 26H64L58 42H14Z" fill="#fffdf7" stroke="#19b5a5" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M18 26Q20 15 30 16Q38 17 38 26Z" fill="#ff8f9c" />
        <path d="M38 26Q42 14 52 18Q57 21 54 26Z" fill="#ff6f80" />
        <path d="M36 52H94L88 68H42Z" fill="#fffdf7" stroke="#ff7a2f" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M46 52Q48 42 57 43Q64 44 64 52Z" fill="#c2452f" />
        <path d="M66 52Q69 41 78 44Q84 47 82 52Z" fill="#d9603f" />
        <path d="M50 48l6 -3M70 48l7 -2" stroke="#43203f" strokeWidth="2" strokeLinecap="round" />
        <path className="burbuja" d="M58 40q-3 -4 0 -7t0 -7M75 40q-3 -4 0 -7t0 -7" fill="none" stroke="#7d8aa5" strokeWidth="2.4" strokeLinecap="round" />
      </>
    )
  },
  cubo: {
    fondo: '#ffe7bd',
    dibujo: (
      <>
        <path d="M28 28Q50 -8 72 28" fill="none" stroke="#7d8aa5" strokeWidth="4" strokeLinecap="round" />
        <path d="M24 28H76L70 70H30Z" fill="#e01f45" />
        <ellipse cx="50" cy="28" rx="26" ry="7.5" fill="#a81535" />
        <ellipse cx="50" cy="29" rx="22" ry="5.5" fill="#4aa8ff" />
        <path className="ola" d="M34 29q4 -3 8 0t8 0" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M50 42Q60 54 50 61Q40 54 50 42Z" fill="#fff" />
      </>
    )
  }
} satisfies Record<string, { fondo: string; dibujo: ReactNode }>

export type Material = keyof typeof DIBUJOS

// Tabla de dos columnas con el dibujo y el nombre de cada material. Los nombres estan en
// el diccionario, dentro del apartado que se indica
export default function TablaMateriales({ apartado, materiales }: { apartado: string; materiales: Material[] }) {
  const { t } = useTranslation()

  return (
    <>
      <h3 className="font-bold text-crema" style={{ fontSize: '7.4cqw', lineHeight: 1.3, margin: '6cqw 0 3cqw' }}>
        {t(`${apartado}.titulo`)}
      </h3>
      <ul className="grid grid-cols-2" style={{ gap: '3cqw', marginBottom: '4cqw' }}>
        {materiales.map((clave) => (
          <li key={clave} className="overflow-hidden rounded-xl border-2 border-crema bg-surface">
            <svg viewBox="0 0 100 76" aria-hidden="true" className="block w-full" style={{ background: DIBUJOS[clave].fondo }}>
              {DIBUJOS[clave].dibujo}
            </svg>
            <p className="text-center font-bold text-ink" style={{ padding: '2cqw 1.5cqw', fontSize: '5.6cqw', lineHeight: 1.2 }}>
              {t(`${apartado}.${clave}`)}
            </p>
          </li>
        ))}
      </ul>
    </>
  )
}
