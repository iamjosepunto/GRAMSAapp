// UBICACION: src/components/EscenaDisfraces.tsx
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Persona } from './EscenaAforo'

const LUCES = ['#ff4f8b', '#ffd21f', '#19b5a5', '#ff7a2f', '#4aa8ff', '#ffd21f', '#ff4f8b', '#19b5a5', '#ff7a2f', '#4aa8ff']
const VESTIDO = 'M-8-35Q0-39 8-35L13-9Q0-5-13-9Z'
const CUERPO = 'M-10-32Q-10-37-4-37H4Q10-37 10-32V-12H-10Z'
const MANGAS = 'M-9-32L-12-40M9-32L12-40'

// Cada disfraz se pinta encima de la persona, y lo que va por detras, antes
type Disfraz = { x: number; y: number; mujer: boolean; orden: number; detras?: ReactNode; delante: ReactNode }

const DISFRACES: Disfraz[] = [
  {
    // Pirata
    x: 46, y: 262, mujer: false, orden: 3,
    detras: <path d="M15-44L24-70" stroke="#dfe6f2" strokeWidth="3.2" strokeLinecap="round" />,
    delante: (
      <>
        <path d={CUERPO} fill="#fff" />
        <path d="M-10-31H10M-10-25H10M-10-19H10" stroke="#e01f45" strokeWidth="3" />
        <path d="M-10-13H10" stroke="#43203f" strokeWidth="4" />
        <rect x="-3" y="-15.5" width="6" height="5" rx="1" fill="#ffd21f" />
        <path d="M11-46L19-42" stroke="#ffd21f" strokeWidth="3" strokeLinecap="round" />
        <path d="M-10-54L10-47" stroke="#1a1226" strokeWidth="1.4" />
        <ellipse cx="3.6" cy="-49" rx="3.3" ry="2.9" fill="#1a1226" />
        <path d="M-17-54Q-13-71 0-72 13-71 17-54 8-60 0-60T-17-54Z" fill="#1a1226" stroke="#ffd21f" strokeWidth="1.2" strokeLinejoin="round" />
        <circle cy="-66" r="2.8" fill="#fff" />
        <path d="M-4.5-62.5L4.5-60.5M4.5-62.5L-4.5-60.5" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" />
      </>
    )
  },
  {
    // Bruja
    x: 122, y: 276, mujer: true, orden: 4,
    detras: (
      <>
        <path d="M-16-70L-14-22" stroke="#a9683a" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M-17-24H-11L-8-4H-20Z" fill="#ffb700" />
        <path d="M-17-23H-11" stroke="#d6156a" strokeWidth="2.5" />
      </>
    ),
    delante: (
      <>
        <path d={VESTIDO} fill="#5b1c99" />
        <path d={MANGAS} stroke="#5b1c99" strokeWidth="6" />
        <path d="M-9.5-25Q0-22 9.5-25" fill="none" stroke="#ff7a2f" strokeWidth="3.5" />
        <path d="M0-14l1 2.3 2.500.2-1.9 1.700.6 2.5-2.2-1.3-2.2 1.300.6-2.5-1.9-1.7 2.5-.2Z" fill="#ffd21f" />
        <ellipse cy="-57" rx="17" ry="3.8" fill="#2c1470" />
        <path d="M-10-58Q-4-72-3-80 0-88 9-86 5-82 6-77 8-66 10-58 0-54-10-58Z" fill="#2c1470" />
        <path d="M-9-61Q0-57 9.3-61L10-58Q0-54-10-58Z" fill="#ff7a2f" />
      </>
    )
  },
  {
    // Astronauta
    x: 200, y: 258, mujer: false, orden: 1,
    detras: <rect x="-13" y="-38" width="26" height="24" rx="4" fill="#9fb2cc" />,
    delante: (
      <>
        <path d="M-9-32L-14-45M9-32L14-45" stroke="#f4f7fc" strokeWidth="7" />
        <path d="M-4.5-12V-3M4.5-12V-3" stroke="#f4f7fc" strokeWidth="7.5" />
        <path d="M-5-1.5H-3M3-1.5H5" stroke="#1763d6" strokeWidth="5" />
        <path d={CUERPO} fill="#f4f7fc" stroke="#c9d5e6" />
        <rect x="-6" y="-29" width="12" height="8" rx="2" fill="#1763d6" />
        <circle cx="-3" cy="-25" r="1.4" fill="#ff4f5e" />
        <circle cx="0.5" cy="-25" r="1.4" fill="#ffd21f" />
        <circle cx="4" cy="-25" r="1.4" fill="#7ccf3a" />
        <path d="M-10-16H10" stroke="#ff7a2f" strokeWidth="2.5" />
        <circle cx="-14" cy="-46" r="4" fill="#1763d6" />
        <circle cx="14" cy="-46" r="4" fill="#1763d6" />
        <circle cy="-50" r="16" fill="#bfe6ff" fillOpacity="0.3" stroke="#f4f7fc" strokeWidth="3.5" />
        <path d="M-10-55Q-8-61-2-62" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
      </>
    )
  },
  {
    // Abeja
    x: 278, y: 276, mujer: true, orden: 1,
    detras: (
      <g transform="translate(0 -27)">
        <g className="bombeo" fill="#e4f6ff" stroke="#9fd4f2">
          <ellipse cx="-17" cy="-3" rx="12" ry="7.5" transform="rotate(24 -17 -3)" />
          <ellipse cx="17" cy="-3" rx="12" ry="7.5" transform="rotate(-24 17 -3)" />
        </g>
      </g>
    ),
    delante: (
      <>
        <path d="M-8-35Q0-39 8-35 14-24 12-12 0-3-12-12-14-24-8-35Z" fill="#ffc61f" />
        <path d="M-11-28Q0-24 11-28M-12.5-20Q0-16 12.5-20M-12-12.5Q0-8.5 12-12.5" fill="none" stroke="#2a1626" strokeWidth="3.8" />
        <path d="M-5-60Q-8-70-12-71M5-60Q8-70 12-71" fill="none" stroke="#2a1626" strokeWidth="1.8" />
        <circle cx="-12.5" cy="-71.5" r="3.2" fill="#ffc61f" stroke="#2a1626" />
        <circle cx="12.5" cy="-71.5" r="3.2" fill="#ffc61f" stroke="#2a1626" />
        <path d="M-10-56Q0-65 10-56" fill="none" stroke="#2a1626" strokeWidth="2.6" />
      </>
    )
  },
  {
    // Vampiro
    x: 354, y: 262, mujer: false, orden: 4,
    detras: (
      <>
        <path d="M-9-38L-17-46Q-26-24-21-4L-13-8-6-3 0-8 6-3 13-8 21-4Q26-24 17-46L9-38Z" fill="#1a1226" />
        <path d="M-8-36Q-17-22-14-9L0-9 14-9Q17-22 8-36Z" fill="#c8102e" />
      </>
    ),
    delante: (
      <>
        <path d={CUERPO} fill="#1a1226" />
        <path d="M-5-37H5L0-18Z" fill="#fff" />
        <path d="M0-33l-5-3v6ZM0-33l5-3v6Z" fill="#e01f45" />
        <path d={MANGAS} stroke="#1a1226" strokeWidth="6" />
        <path d="M-9-37L-13-44-5-39ZM9-37L13-44 5-39Z" fill="#c8102e" />
        <path d="M-10.5-49Q-12-62 0-63 12-62 10.5-49 8-55 4-56L0-51-4-56Q-8-55-10.5-49Z" fill="#1a1226" />
        <path d="M-2.3-43.3l.9 2.5 .9-2.2ZM.6-43l.9 2.2 .9-2.5Z" fill="#fff" stroke="#8a0f35" strokeWidth="0.3" />
      </>
    )
  }
]

const ANTIFACES = [
  { x: 92, y: 84, color: '#19b5a5' },
  { x: 312, y: 82, color: '#ff4f8b' }
]

// Fiesta de disfraces: todos bailan disfrazados en el escenario
export default function EscenaDisfraces() {
  const { t } = useTranslation()

  return (
    <svg viewBox="0 0 400 300" role="img" aria-label={t('musica.disfraces')} className="block w-full rounded-xl">
      <defs>
        <linearGradient id="disfraces-fondo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff9a3d" />
          <stop offset="1" stopColor="#ffdf7a" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#disfraces-fondo)" />
      <g transform="translate(200 150)">
        <g className="rayos-brindis" fill="#fff" opacity="0.24">
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d="M0 0L-32-340H32Z" transform={`rotate(${i * 30})`} />
          ))}
        </g>
      </g>
      <path d="M0 236H400V300H0Z" fill="#a9562a" />
      <path d="M0 236H400M0 254H400M0 276H400" stroke="#8a4320" strokeWidth="2" />

      {/* Telon */}
      {[1, -1].map((lado) => (
        <g key={lado} transform={lado === 1 ? undefined : 'translate(400 0) scale(-1 1)'}>
          <path d="M0 0H44Q42 90 14 168 22 208 16 252H0Z" fill="#c2145a" />
          <path d="M14 0Q14 90 4 160M28 0Q28 80 10 158M6 176V250" fill="none" stroke="#8f0d42" strokeWidth="3" />
          <path d="M0 162H16" stroke="#ffd21f" strokeWidth="7" strokeLinecap="round" />
        </g>
      ))}
      <path d="M0 0H400V22Q375 46 350 22 325 46 300 22 275 46 250 22 225 46 200 22 175 46 150 22 125 46 100 22 75 46 50 22 25 46 0 22Z" fill="#d6156a" stroke="#ffd21f" strokeWidth="3" />
      {LUCES.map((color, i) => (
        <circle key={i} className="brasa" style={{ animationDelay: `${i * -0.37}s` }} cx={22 + i * 39.5} cy="12" r="5.5" fill={color} stroke="#fff" strokeWidth="1.5" />
      ))}

      {ANTIFACES.map(({ x, y, color }, i) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <g className="flota" style={{ animationDelay: `${i * -1.3}s` }}>
            <path d="M-22-14Q-34-34-24-46-14-34-14-15M22-14Q34-34 24-46 14-34 14-15" fill="#ffd21f" />
            <path fillRule="evenodd" d="M-32-10Q-16-18 0-9 16-18 32-10 32 14 14 13 5 12 0 3-5 12-14 13-32 14-32-10ZM-22 0Q-14-8-6 0-14 8-22 0ZM6 0Q14-8 22 0 14 8 6 0Z" fill={color} stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
          </g>
        </g>
      ))}

      {[...DISFRACES]
        .sort((a, b) => a.y - b.y)
        .map(({ x, y, mujer, orden, detras, delante }) => (
          <g key={x} transform={`translate(${x} ${y}) scale(2.05)`}>
            <ellipse cy="0" rx="17" ry="3.5" fill="#43203f" opacity="0.35" />
            <g className="menea" style={{ animationDelay: `${x * -0.013}s` }} strokeLinecap="round">
              {detras}
              <Persona mujer={mujer} orden={orden} />
              {delante}
            </g>
          </g>
        ))}
    </svg>
  )
}
