// UBICACION: src/components/EscenaPiscina.tsx
import type { CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'

const BANDERINES = ['#ff4f8b', '#ffb700', '#19b5a5', '#ff7a2f', '#4aa8ff', '#7a28c9']
const OLAS = [
  { x: 66, y: 172, retraso: '0s' },
  { x: 218, y: 176, retraso: '-1.2s' },
  { x: 58, y: 236, retraso: '-0.6s' },
  { x: 128, y: 246, retraso: '-2s' },
  { x: 236, y: 238, retraso: '-1.6s' }
]
// Gotas del chapuzon: hacia donde sale cada una
const GOTAS = [
  { dx: -40, dy: -34 },
  { dx: -24, dy: -52 },
  { dx: -7, dy: -62 },
  { dx: 9, dy: -60 },
  { dx: 25, dy: -50 },
  { dx: 41, dy: -32 }
]
const PISCINA = 'M58 152H252Q264 152 268 164L296 244Q300 258 286 258H26Q12 258 15 244L42 164Q46 152 58 152Z'

function Cara({ piel }: { piel: string }) {
  return (
    <>
      <circle r="12" fill={piel} />
      <circle cx="-7" cy="3.6" r="2.4" fill="#ff5f6d" opacity="0.5" />
      <circle cx="7" cy="3.6" r="2.4" fill="#ff5f6d" opacity="0.5" />
      <path d="M-6.5 0q2 -3.4 4 0M2.5 0q2 -3.4 4 0" fill="none" stroke="#2b1b33" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M-4 4.5Q0 9.6 4 4.5Z" fill="#fff" stroke="#2b1b33" strokeWidth="1.1" strokeLinejoin="round" />
    </>
  )
}

const PELO_CORTO = 'M-12.4 -1Q-14 -14.5 0 -14.5Q14 -14.5 12.4 -1Q9 -6 4 -7H-4Q-9 -6 -12.4 -1Z'

// Una tarde de verano: uno flota, otro se tira al agua y una amiga toma el sol
export default function EscenaPiscina() {
  const { t } = useTranslation()

  return (
    <svg
      viewBox="0 0 400 290"
      role="img"
      aria-label={t('chimenea.verano.dibujo')}
      className="block w-full rounded-xl"
      style={{ marginBottom: '5cqw' }}
    >
      <defs>
        <linearGradient id="piscina-cielo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5cc0ff" />
          <stop offset="1" stopColor="#d6f2ff" />
        </linearGradient>
        <linearGradient id="piscina-agua" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1ea7d8" />
          <stop offset="1" stopColor="#4fd3ee" />
        </linearGradient>
        <clipPath id="piscina-vaso">
          <path d={PISCINA} />
        </clipPath>
        <pattern id="piscina-celosia" width="14" height="14" patternUnits="userSpaceOnUse" y="84">
          <rect width="14" height="14" fill="#e6dcef" />
          <path d="M7 1.500L12.5 7L7 12.500L1.5 7Z" fill="#8fd0f5" />
        </pattern>
      </defs>

      <rect width="400" height="150" fill="url(#piscina-cielo)" />
      <g transform="translate(338 56)">
        <g className="sol-gira">
          {Array.from({ length: 10 }, (_, i) => (
            <path key={i} d="M-4 -27L0 -39L4 -27Z" fill="#ffb700" transform={`rotate(${i * 36})`} />
          ))}
        </g>
        <circle r="22" fill="#ffd21f" />
      </g>

      {/* Palmera, detras del muro */}
      <g className="palma" style={{ transformOrigin: '40px 112px' }}>
        <path d="M36 118Q34 84 44 58" fill="none" stroke="#e0944a" strokeWidth="8" strokeLinecap="round" />
        <g fill="#2f9e5a">
          <path d="M44 58Q18 40 2 62Q24 54 44 58Z" />
          <path d="M44 58Q26 30 8 36Q30 40 44 58Z" />
          <path d="M44 58Q46 28 66 28Q54 38 44 58Z" />
          <path d="M44 58Q68 36 86 54Q64 50 44 58Z" />
          <path d="M44 58Q66 56 74 78Q60 64 44 58Z" />
        </g>
      </g>

      {/* Muro blanco con su celosia y cesped */}
      <rect y="84" width="400" height="14" fill="url(#piscina-celosia)" />
      <rect y="98" width="400" height="36" fill="#fffdf7" />
      <rect y="132" width="400" height="158" fill="#6fce55" />
      <path d="M0 284q8 -9 12 0q6 -10 12 0M330 280q7 -9 11 0q6 -10 12 0M288 150q6 -8 10 0q5 -9 10 0" fill="none" stroke="#3f9e3a" strokeWidth="2.4" strokeLinecap="round" />

      <path d="M0 8Q200 44 400 8" fill="none" stroke="#7a28c9" strokeWidth="3" />
      {Array.from({ length: 10 }, (_, i) => {
        const x = 4 + i * 40
        const y = (v: number) => 8 + 36 * 2 * (v / 400) * (1 - v / 400)
        return (
          <path
            key={i}
            d={`M${x} ${y(x)}L${x + 32} ${y(x + 32)}L${x + 16} ${y(x + 16) + 21}Z`}
            fill={BANDERINES[i % BANDERINES.length]}
          />
        )
      })}

      {/* Piscina */}
      <path d={PISCINA} fill="url(#piscina-agua)" stroke="#fff6e6" strokeWidth="13" strokeLinejoin="round" />
      <path d={PISCINA} fill="url(#piscina-agua)" stroke="#1680b8" strokeWidth="2" />
      <g clipPath="url(#piscina-vaso)" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.65">
        {OLAS.map(({ x, y, retraso }) => (
          <path key={`${x}-${y}`} className="ola" style={{ animationDelay: retraso }} d={`M${x} ${y}q7 -6 14 0t14 0`} />
        ))}
      </g>

      {/* Escalerilla */}
      <path d="M54 186V162Q54 150 44 150M74 186V162Q74 150 64 150M54 172H74" fill="none" stroke="#b8c2d0" strokeWidth="4" strokeLinecap="round" />

      {/* Se tira al agua, salpica y vuelve a asomar */}
      <g transform="translate(196 210)">
        <g className="chapuzon-onda" fill="none" stroke="#fff" strokeWidth="3">
          <ellipse rx="38" ry="11" />
          <ellipse rx="22" ry="6" />
        </g>
        {GOTAS.map(({ dx, dy }) => (
          <circle key={dx} className="gota" r="4" fill="#fff" style={{ '--dx': `${dx}px`, '--dy': `${dy}px` } as CSSProperties} />
        ))}
        <g className="asoma">
          <path d="M-15 14Q-14 5 0 5Q14 5 15 14Z" fill="#7a28c9" />
          <g transform="translate(0 -5)">
            <Cara piel="#c98463" />
            <path d={PELO_CORTO} fill="#1f1830" />
          </g>
          <ellipse cy="14" rx="21" ry="4.5" fill="#bff0fb" />
        </g>
      </g>
      <g className="salta">
        {/* Encogido, abrazandose las rodillas */}
        <path d="M181 136Q180 118 196 118Q212 118 211 136Z" fill="#7a28c9" />
        <path d="M182 144Q180 130 190 131Q196 132 195 144ZM210 144Q212 130 202 131Q196 132 197 144Z" fill="#c98463" />
        <path d="M182 126Q182 139 196 138Q210 139 210 126" fill="none" stroke="#c98463" strokeWidth="6.5" strokeLinecap="round" />
        <g transform="translate(196 107)">
          <Cara piel="#c98463" />
          <path d={PELO_CORTO} fill="#1f1830" />
        </g>
      </g>

      {/* Flota en su rosquilla */}
      <g className="flota-agua">
        <ellipse cx="104" cy="222" rx="38" ry="8" fill="#1680b8" opacity="0.35" />
        <path d="M88 212Q86 192 104 192Q122 192 120 212Z" fill="#ff7a2f" />
        <g transform="translate(104 181)">
          <Cara piel="#f3b98f" />
          <path d={PELO_CORTO} fill="#e0a13a" />
        </g>
        <path d="M68 212Q68 199 104 199Q140 199 140 212Q140 226 104 226Q68 226 68 212ZM84 209Q84 214 104 214Q124 214 124 209Q124 205 104 205Q84 205 84 209Z" fill="#ff8fc0" fillRule="evenodd" />
        <path d="M84 209Q84 214 104 214Q124 214 124 209L122 213H86Z" fill="#ff7a2f" />
        <path d="M78 217l5 -3M95 222l6 -1M114 221l6 2M130 215l3 4M75 208l4 -4" stroke="#ffd21f" strokeWidth="3" strokeLinecap="round" />
        <path d="M91 199Q80 200 77 208M117 199Q128 200 131 208" fill="none" stroke="#f3b98f" strokeWidth="6.5" strokeLinecap="round" />
      </g>

      {/* Pelota que bota en el cesped */}
      <g className="bota">
        <circle cx="322" cy="150" r="11" fill="#fff" />
        <path d="M322 139Q312 150 322 161Q332 150 322 139Z" fill="#ff4f8b" />
        <path d="M322 139Q304 144 313 157Q312 148 322 139ZM322 139Q340 144 331 157Q332 148 322 139Z" fill="#4aa8ff" />
      </g>

      {/* Sombrilla, tumbona y una amiga con su zumo */}
      <path d="M382 166V262" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <path d="M326 172Q334 132 372 134Q400 136 412 172Z" fill="#ffb700" />
      <path d="M346 172Q350 138 372 134Q388 140 390 172Z" fill="#fff" />
      <path d="M362 172Q362 144 372 134Q376 146 376 172Z" fill="#ff4f8b" />
      <path d="M308 262V274M376 262V274" stroke="#b8c2d0" strokeWidth="5" strokeLinecap="round" />
      <path d="M302 254H362L386 216" fill="none" stroke="#fffdf7" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M306 247H360L379 217" fill="none" stroke="#19b5a5" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M308 241Q328 232 346 240" fill="none" stroke="#f3b98f" strokeWidth="8.5" strokeLinecap="round" />
      <path d="M342 246Q338 234 352 226L362 212Q376 212 375 224L364 244Q360 248 342 246Z" fill="#d6156a" />
      <g transform="translate(373 203)">
        <path d="M-13 -2Q-14 -15 1 -15Q16 -14 15 2Q16 12 8 16Q12 4 4 -5Q-6 -2 -13 -2Z" fill="#43203f" />
        <circle r="11.5" fill="#f3b98f" />
        <path d="M-12 -2Q-12 -14.5 1 -14.500Q14 -14 12.5 2Q9 -5 4 -7Q-4 -3 -12 -2Z" fill="#43203f" />
        <path d="M-10 -1H0V1.500Q-1 5 -5 5Q-9.5 5 -10 1ZM1.5 -1H9V1Q8.5 5 5 5Q1.5 4.5 1.5 1.500Z" fill="#1b2a5e" />
        <path d="M-5 6.500Q-1 10.5 3 6.5" fill="none" stroke="#2b1b33" strokeWidth="1.5" strokeLinecap="round" />
      </g>
      <path d="M363 220Q352 230 342 221" fill="none" stroke="#f3b98f" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M335 199L342 214" stroke="#7a28c9" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M333 206H349L346 224H336Z" fill="#fff" opacity="0.75" />
      <path d="M333.8 211H348.200L346 224H336Z" fill="#ff8f2f" />
      <circle cx="342" cy="221" r="4" fill="#f3b98f" />
    </svg>
  )
}
