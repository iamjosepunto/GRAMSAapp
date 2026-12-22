// UBICACION: src/components/EscenaBrindis.tsx
import { useTranslation } from 'react-i18next'

const LUCES = [
  [30, 33], [82, 46], [134, 53], [200, 55], [266, 53], [318, 46], [370, 33]
]
const CHISPAS = ['#ffd21f', '#ff8fb0', '#8fe3d8', '#fff', '#ffd21f', '#ff8fb0', '#8fe3d8']
const FRUTAS = [
  { x: 40, color: '#ffd21f', dentro: '#fff6b8', retraso: '0s' },
  { x: 108, color: '#ff7a2f', dentro: '#ffd9a0', retraso: '-3.4s' },
  { x: 288, color: '#7ccf3a', dentro: '#e4f8c0', retraso: '-1.8s' },
  { x: 362, color: '#ff4f5e', dentro: '#ffc9ce', retraso: '-5s' }
]

// Altura de cada dedo y hasta donde llega
const DEDOS = [
  { y: -7, hasta: 8 },
  { y: 10.5, hasta: 15 },
  { y: 28, hasta: 13 },
  { y: 45.5, hasta: 5 }
]

// Copa de batido con nata, fruta y pajita, sujeta por una mano
function Batido({ claro, oscuro, piel, sombra, manga }: { claro: string; oscuro: string; piel: string; sombra: string; manga: string }) {
  return (
    <>
      <path d="M20 -60L38 -112" stroke="#19b5a5" strokeWidth="8" strokeLinecap="round" />
      <path d="M-44 -46H44L24 66H-24Z" fill="#fff" opacity="0.35" />
      <path d="M-40 -34H40L22 62H-22Z" fill={claro} />
      <path d="M-22 -34L-13 62M0 -34V62M22 -34L13 62" stroke={oscuro} strokeWidth="7" opacity="0.55" />
      <path d="M-46 -44Q-52 -64 -30 -66Q-26 -88 -4 -86Q18 -92 26 -70Q50 -68 46 -44Q0 -30 -46 -44Z" fill="#fffdf7" />
      <path d="M-28 -56q12 9 24 0M4 -62q12 9 26 1" fill="none" stroke="#e6dcef" strokeWidth="4" strokeLinecap="round" />
      <circle cx="-8" cy="-92" r="11" fill="#e01f45" />
      <circle cx="-12" cy="-96" r="3" fill="#fff" opacity="0.8" />
      <path d="M-6 -102Q0 -116 12 -116" fill="none" stroke="#3f8a00" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M-24 66H24L30 78H-30Z" fill="#fff" opacity="0.6" />
      {/* Brazo, puño de la manga y dorso de la mano, que rodea la copa desde fuera */}
      <path d="M-84 98L-140 182" stroke={manga} strokeWidth="50" strokeLinecap="round" />
      <path d="M-46 30L-72 76" stroke={piel} strokeWidth="31" strokeLinecap="round" />
      <path d="M-94 74L-62 96" stroke={manga} strokeWidth="17" strokeLinecap="round" />
      <path d="M-94 74L-62 96" stroke="#fff" strokeWidth="17" strokeLinecap="round" opacity="0.28" />
      <path d="M-22 -17Q-50 -20 -58 8Q-64 34 -48 50Q-38 58 -22 54Z" fill={piel} />
      {/* Cuatro dedos juntos, con la uña en la punta */}
      {DEDOS.map(({ y, hasta }) => (
        <g key={y}>
          <path d={`M-30 ${y}H${hasta}`} stroke={piel} strokeWidth="18.5" strokeLinecap="round" />
          <ellipse cx={hasta + 3.5} cy={y} rx="4" ry="4.8" fill="#fff" opacity="0.5" />
        </g>
      ))}
      {DEDOS.slice(1).map(({ y }) => (
        <path key={y} d={`M-24 ${y - 8.75}H6`} stroke={sombra} strokeWidth="2" strokeLinecap="round" />
      ))}
    </>
  )
}

// Brindis con batidos: las copas chocan, saltan chispas y cae fruta
export default function EscenaBrindis() {
  const { t } = useTranslation()

  return (
    <svg
      viewBox="0 0 400 290"
      role="img"
      aria-label={t('comida.brindis')}
      className="block w-full rounded-xl"
      style={{ margin: '1cqw 0 5cqw' }}
    >
      <defs>
        <radialGradient id="brindis-fondo" cx="0.5" cy="0.45" r="0.75">
          <stop offset="0" stopColor="#ff7fae" />
          <stop offset="0.5" stopColor="#a52bb0" />
          <stop offset="1" stopColor="#3c1a86" />
        </radialGradient>
      </defs>
      <rect width="400" height="290" fill="url(#brindis-fondo)" />
      <g transform="translate(200 128)">
        <g className="rayos-brindis" fill="#fff" opacity="0.1">
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d="M0 0L-32 -330H32Z" transform={`rotate(${i * 30})`} />
          ))}
        </g>
      </g>

      {FRUTAS.map(({ x, color, dentro, retraso }) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <g className="fruta-cae" style={{ animationDelay: retraso }}>
            <circle r="17" fill={color} />
            <circle r="13.5" fill={dentro} />
            <path d="M0 -12V12M-12 0H12M-8.5 -8.5L8.5 8.5M8.5 -8.5L-8.5 8.5" stroke={color} strokeWidth="2.4" />
          </g>
        </g>
      ))}

      <path d="M0 22Q200 80 400 22" fill="none" stroke="#fff" strokeWidth="2.5" opacity="0.8" />
      {LUCES.map(([x, y], i) => (
        <g key={x} className="brasa" style={{ animationDelay: `${i * -0.45}s` }}>
          <circle cx={x} cy={y + 6} r="15" fill="#ffd21f" opacity="0.3" />
          <circle cx={x} cy={y + 6} r="7" fill="#fff3b0" />
        </g>
      ))}

      <g transform="translate(140 158)">
        <g className="brinda">
          <Batido claro="#ffd84d" oscuro="#ffb01f" piel="#b0714a" sombra="#8a4f2c" manga="#19b5a5" />
        </g>
      </g>
      <g transform="translate(260 158) scale(-1 1)">
        <g className="brinda">
          <Batido claro="#ff8fb0" oscuro="#f0508a" piel="#f4bf98" sombra="#d99a72" manga="#ffb700" />
        </g>
      </g>

      <g transform="translate(200 104)">
        {CHISPAS.map((color, i) => (
          <g key={i} transform={`rotate(${-81 + i * 27})`}>
            <path className="chispa" d="M0 -34l3.5 8.5 8.5 3.5 -8.5 3.5L0 -10l-3.5 -8.5L-12 -22l8.5 -3.5Z" fill={color} />
          </g>
        ))}
      </g>
    </svg>
  )
}
