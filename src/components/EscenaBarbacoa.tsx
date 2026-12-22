// UBICACION: src/components/EscenaBarbacoa.tsx
import { useTranslation } from 'react-i18next'

// Brasas de la barbacoa: cada una se enciende y se apaga a su ritmo
const BRASAS = [104, 124, 145, 166, 187, 208, 228, 247]
const HUMOS = [
  { x: 128, retraso: '0s' },
  { x: 176, retraso: '-1.6s' },
  { x: 224, retraso: '-3.2s' }
]
const BANDERINES = ['#ff4f8b', '#ffb700', '#19b5a5', '#ff7a2f', '#4aa8ff', '#7a28c9']

// Vaso de zumo con su pajita y burbujas que suben
function Vaso({ x, color, retraso }: { x: number; color: string; retraso: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M4 184L10 156" stroke="#d6156a" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M-10 170H10L7 203H-7Z" fill="#fff" opacity="0.65" />
      <path d="M-9.3 178H9.3L7 203H-7Z" fill={color} />
      <circle className="burbuja" cx="-3" cy="199" r="1.8" fill="#fff" style={{ animationDelay: retraso }} />
      <circle className="burbuja" cx="3" cy="200" r="1.4" fill="#fff" style={{ animationDelay: `calc(${retraso} - 0.9s)` }} />
    </g>
  )
}

// La barbacoa encendida, el saco de carbon y la mesa con la bebida
export default function EscenaBarbacoa() {
  const { t } = useTranslation()

  return (
    <svg
      viewBox="0 0 400 280"
      role="img"
      aria-label={t('comida.dibujo')}
      className="block w-full rounded-xl font-sans font-bold"
      style={{ marginBottom: '5cqw' }}
    >
      <defs>
        <linearGradient id="barbacoa-cielo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd6ff" />
          <stop offset="1" stopColor="#ffe9bd" />
        </linearGradient>
      </defs>
      <rect width="400" height="280" fill="url(#barbacoa-cielo)" />
      <circle cx="342" cy="66" r="24" fill="#ffd21f" />
      <path d="M0 196Q100 172 200 190T400 184V280H0Z" fill="#7ccf8a" />
      <path d="M0 236Q120 222 240 234T400 230V280H0Z" fill="#56b877" />

      <path d="M0 10Q200 52 400 10" fill="none" stroke="#7a28c9" strokeWidth="3" />
      {Array.from({ length: 10 }, (_, i) => {
        const x = 4 + i * 40
        const y = (v: number) => 10 + 42 * 2 * (v / 400) * (1 - v / 400)
        return (
          <path
            key={i}
            d={`M${x} ${y(x)}L${x + 32} ${y(x + 32)}L${x + 16} ${y(x + 16) + 24}Z`}
            fill={BANDERINES[i % BANDERINES.length]}
          />
        )
      })}

      {/* Humo */}
      {HUMOS.map(({ x, retraso }) => (
        <path
          key={x}
          className="humo"
          style={{ animationDelay: retraso }}
          d={`M${x} 138q-12 -12 0 -24t0 -24t0 -22`}
          fill="none"
          stroke="#fff"
          strokeWidth="9"
          strokeLinecap="round"
        />
      ))}

      {/* Barbacoa */}
      <path d="M104 196L92 256M248 196L260 256M98 232H254" stroke="#2b2430" strokeWidth="8" strokeLinecap="round" />
      <path d="M84 158H268L256 204Q255 210 248 210H104Q97 210 96 204Z" fill="#43303f" />
      <path d="M92 168H260L257 180H95Z" fill="#1d1420" />
      {BRASAS.map((x, i) => (
        <ellipse key={x} className="brasa" cx={x} cy="171" rx="12" ry="6.5" fill={i % 2 ? '#ff7a2f' : '#ff4f2a'} style={{ animationDelay: `${i * -0.37}s` }} />
      ))}
      {[118, 158, 199, 236].map((x, i) => (
        <path
          key={x}
          className="llama"
          style={{ animationDelay: `${i * -0.23}s` }}
          d={`M${x - 8} 168Q${x - 10} 158 ${x - 2} 146Q${x} 154 ${x + 5} 151Q${x + 12} 160 ${x + 8} 168Z`}
          fill="#ffb700"
        />
      ))}
      <path d="M80 154H272" stroke="#9aa0ad" strokeWidth="5" strokeLinecap="round" />

      {/* Lo que se asa: salta para darse la vuelta */}
      <g className="vuelta">
        <path d="M96 145Q112 153 130 145" fill="none" stroke="#b5432a" strokeWidth="13" strokeLinecap="round" />
        <path d="M102 144l4 6M112 146l3 6M122 145l2 6" stroke="#7d2a18" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <g className="vuelta" style={{ animationDelay: '-1.3s' }}>
        <path d="M146 145H206" stroke="#a9835a" strokeWidth="3" strokeLinecap="round" />
        <rect x="152" y="138" width="11" height="14" rx="3" fill="#e0402f" />
        <rect x="165" y="138" width="11" height="14" rx="3" fill="#8a4a2a" />
        <rect x="178" y="138" width="11" height="14" rx="3" fill="#3f8a00" />
        <rect x="191" y="138" width="11" height="14" rx="3" fill="#ffb700" />
      </g>
      <g className="vuelta" style={{ animationDelay: '-2.6s' }}>
        <rect x="222" y="137" width="36" height="15" rx="7.5" fill="#ffd21f" />
        <path d="M229 138v13M236 137.5v14M243 137.5v14M250 138v13M223 144.5H257" stroke="#e0a000" strokeWidth="1.8" />
        <path d="M222 144l-9 -5v10Z" fill="#3f8a00" />
      </g>

      {/* Saco de carbon */}
      <path d="M14 196Q10 190 16 184H70Q76 190 72 196L76 256Q76 262 70 262H16Q10 262 10 256Z" fill="#c98a52" />
      <path d="M16 184Q22 172 30 178Q38 166 46 176Q56 168 60 178Q68 176 70 184Z" fill="#241a26" />
      <rect x="13" y="210" width="60" height="26" fill="#fff3df" />
      <text x="43" y="227.5" textAnchor="middle" textLength="52" lengthAdjust="spacingAndGlyphs" fontSize="13" fill="#43203f">
        {t('comida.saco')}
      </text>

      {/* Mesa con la bebida y la fruta */}
      <path d="M300 208V262M380 208V262" stroke="#8a5a34" strokeWidth="8" strokeLinecap="round" />
      <rect x="284" y="202" width="112" height="12" rx="5" fill="#c98a52" />
      {/* Jarra de zumo con su pico y una rodaja de naranja */}
      <path d="M326 160q15 3 12 19t-15 13" fill="none" stroke="#dff4ff" strokeWidth="4.5" />
      <path d="M290 144L298 152H328L325 203H299L297 158Z" fill="#dff4ff" opacity="0.8" />
      <path d="M297.5 160H327.5L325 203H299Z" fill="#ff8f2f" />
      <rect x="302" y="166" width="9" height="9" rx="2" fill="#fff" opacity="0.6" transform="rotate(12 306 170)" />
      <rect x="313" y="172" width="9" height="9" rx="2" fill="#fff" opacity="0.6" transform="rotate(-14 317 176)" />
      <circle cx="322" cy="150" r="10.5" fill="#ff7a2f" />
      <circle cx="322" cy="150" r="8.2" fill="#ffd9a0" />
      <path d="M322 143v14M315 150h14M317 145l10 10M327 145l-10 10" stroke="#ff7a2f" strokeWidth="1.6" />
      <Vaso x={353} color="#ff4f8b" retraso="0s" />
      <Vaso x={380} color="#ffd21f" retraso="-0.6s" />
    </svg>
  )
}
