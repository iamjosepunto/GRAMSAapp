// UBICACION: src/components/EscenaBebidas.tsx
import { useTranslation } from 'react-i18next'

const BANDERINES = ['#ff4f8b', '#ffb700', '#19b5a5', '#ff7a2f', '#e01f45', '#7a28c9']
const VASOS = [
  { x: 346, alto: 50, color: '#ff4f8b', claro: '#ffb3cd', fruta: '#e01f45', pajita: '#19b5a5' },
  { x: 378, alto: 42, color: '#6fce55', claro: '#c6f0b8', fruta: '#ffd21f', pajita: '#ff7a2f' }
]
const BURBUJAS = [
  { dx: -5, retraso: '0s' },
  { dx: 4, retraso: '-0.6s' },
  { dx: -1, retraso: '-1.2s' }
]

// Rodaja de citrico vista de frente
function Rodaja({ x, y, r, color }: { x: number; y: number; r: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={color} />
      <circle r={r * 0.8} fill="#fffbe0" />
      {[0, 60, 120, 180, 240, 300].map((giro) => (
        <path key={giro} d={`M0 0L${-r * 0.3} ${-r * 0.66}Q0 ${-r * 0.84} ${r * 0.3} ${-r * 0.66}Z`} fill={color} transform={`rotate(${giro})`} />
      ))}
    </g>
  )
}

// La mesa de las bebidas: la jarra llena el vaso, alguien se lo bebe y vuelta a empezar
export default function EscenaBebidas() {
  const { t } = useTranslation()

  return (
    <svg
      viewBox="0 0 400 260"
      role="img"
      aria-label={t('comida.bebidas')}
      className="block w-full rounded-xl"
      style={{ marginBottom: '5cqw' }}
    >
      <defs>
        <linearGradient id="bebidas-fondo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f86e0" />
          <stop offset="0.7" stopColor="#74c6ff" />
        </linearGradient>
        <pattern id="bebidas-mantel" width="28" height="28" patternUnits="userSpaceOnUse" y="190">
          <rect width="28" height="28" fill="#fff" />
          <path d="M0 0H14V28H0Z" fill="#4aa8ff" opacity="0.45" />
          <path d="M0 0H28V14H0Z" fill="#4aa8ff" opacity="0.45" />
        </pattern>
        <clipPath id="bebidas-vaso">
          <path d="M203 138H237L232 187H208Z" />
        </clipPath>
        <clipPath id="bebidas-jarra">
          <path d="M-20 -30H20L23 28Q23 32 19 32H-19Q-23 32 -23 28Z" />
        </clipPath>
        <clipPath id="bebidas-dispensador">
          <rect x="18" y="74" width="84" height="88" rx="14" />
        </clipPath>
      </defs>

      <rect width="400" height="260" fill="url(#bebidas-fondo)" />
      {/* Cielo de verano: sol, nubes y el cesped al fondo */}
      <g transform="translate(350 76)">
        <circle r="30" fill="#ffe14a" opacity="0.3" />
        <g className="sol-gira" stroke="#ffd21f" strokeWidth="4" strokeLinecap="round">
          {Array.from({ length: 10 }, (_, i) => (
            <path key={i} d="M0 -21V-28" transform={`rotate(${i * 36})`} />
          ))}
        </g>
        <circle r="16" fill="#ffd21f" />
      </g>
      <g fill="#fff" opacity="0.95">
        <path className="flota" d="M108 132a6.5 6.5 0 0 1 6 -9a9 9 0 0 1 16 -2a7 7 0 0 1 8 11Z" />
        <path className="flota" style={{ animationDelay: '-1.6s' }} d="M232 74a7 7 0 0 1 7 -9a10 10 0 0 1 18 -2a8 8 0 0 1 9 11Z" />
      </g>
      <path d="M0 164Q100 146 210 162T400 156V260H0Z" fill="#5fc04f" />
      <path d="M0 176Q130 160 250 174T400 170V260H0Z" fill="#7bd45f" />
      <path d="M0 8Q200 44 400 8" fill="none" stroke="#fff" strokeWidth="3" />
      {Array.from({ length: 10 }, (_, i) => {
        const x = 4 + i * 40
        const y = (v: number) => 8 + 36 * 2 * (v / 400) * (1 - v / 400)
        return <path key={i} d={`M${x} ${y(x)}L${x + 32} ${y(x + 32)}L${x + 16} ${y(x + 16) + 21}Z`} fill={BANDERINES[i % BANDERINES.length]} />
      })}

      {/* Mesa con su mantel */}
      <path d="M0 190H400V238Q385 254 370 238Q355 254 340 238Q325 254 310 238Q295 254 280 238Q265 254 250 238Q235 254 220 238Q205 254 190 238Q175 254 160 238Q145 254 130 238Q115 254 100 238Q85 254 70 238Q55 254 40 238Q25 254 10 238Q5 244 0 246Z" fill="url(#bebidas-mantel)" />
      <rect y="184" width="400" height="9" fill="#1763d6" />

      {/* Dispensador de limonada */}
      <path d="M26 184L32 162H88L94 184Z" fill="#19b5a5" />
      <g clipPath="url(#bebidas-dispensador)">
        <rect x="18" y="74" width="84" height="88" fill="#fff" opacity="0.4" />
        <rect x="18" y="90" width="84" height="72" fill="#ffe14a" />
        <path className="ola" d="M0 91q7 -6 14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0V97H0Z" fill="#ffe14a" />
        <g className="flota">
          <Rodaja x={42} y={112} r={13} color="#ffb700" />
          <rect x="66" y="98" width="15" height="15" rx="3" fill="#fff" opacity="0.8" transform="rotate(14 73 105)" />
        </g>
        <g className="flota" style={{ animationDelay: '-1.3s' }}>
          <Rodaja x={78} y={136} r={12} color="#8fd13f" />
          <rect x="30" y="134" width="14" height="14" rx="3" fill="#fff" opacity="0.8" transform="rotate(-16 37 141)" />
        </g>
      </g>
      <rect x="18" y="74" width="84" height="88" rx="14" fill="none" stroke="#fff" strokeWidth="3.5" />
      <rect x="14" y="66" width="92" height="12" rx="6" fill="#d6156a" />
      <circle cx="60" cy="62" r="6" fill="#ffb700" />
      <path d="M60 160V170M52 166H68" stroke="#43203f" strokeWidth="5" strokeLinecap="round" />

      {/* Vaso que se llena y se vacia */}
      <g clipPath="url(#bebidas-vaso)">
        <rect x="200" y="138" width="40" height="50" fill="#fff" opacity="0.35" />
        <rect className="se-llena" x="200" y="146" width="40" height="42" fill="#ff8f2f" />
      </g>
      <path className="chorro" d="M220 112V184" stroke="#ff8f2f" strokeWidth="6" strokeLinecap="round" />
      <path d="M203 138H237L232 187H208Z" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />

      {/* Jarra de zumo de naranja */}
      <g transform="translate(150 152)">
        <g className="sirve">
          <path d="M-21 -18Q-42 -20 -40 2Q-39 20 -22 18" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
          <g clipPath="url(#bebidas-jarra)">
            <rect x="-24" y="-32" width="48" height="64" fill="#fff" opacity="0.4" />
            <rect x="-24" y="-14" width="48" height="48" fill="#ff8f2f" />
            <Rodaja x={-4} y={8} r={12} color="#ff7a1f" />
          </g>
          <path d="M-20 -30H17L28 -34L22 -20L23 28Q23 32 19 32H-19Q-23 32 -23 28Z" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinejoin="round" />
        </g>
      </g>

      {/* Cubo con hielo y botellas de agua */}
      {[
        { x: 274, giro: -10, tapon: '#1763d6' },
        { x: 300, giro: 9, tapon: '#d6156a' }
      ].map(({ x, giro, tapon }) => (
        <g key={x} transform={`rotate(${giro} ${x} 170)`}>
          <path d={`M${x - 5} 100H${x + 5}V112Q${x + 13} 118 ${x + 13} 130V176H${x - 13}V130Q${x - 13} 118 ${x - 5} 112Z`} fill="#c9efff" stroke="#fff" strokeWidth="2.5" />
          <rect x={x - 6.5} y="91" width="13" height="10" rx="3" fill={tapon} />
          <rect x={x - 13} y="130" width="26" height="14" fill={tapon} opacity="0.75" />
        </g>
      ))}
      <g fill="#fff" stroke="#9adcf7" strokeWidth="2">
        <rect x="258" y="138" width="17" height="17" rx="3.5" transform="rotate(-14 266 146)" />
        <rect x="278" y="135" width="17" height="17" rx="3.5" transform="rotate(10 286 143)" />
        <rect x="298" y="138" width="17" height="17" rx="3.5" transform="rotate(24 306 146)" />
      </g>
      <path d="M250 148H324L316 185H258Z" fill="#ffb700" />
      <path d="M250 148H324L322.5 156H251.500Z" fill="#ffd95a" />
      <g transform="translate(287 171)">
        <path className="estrella-luce" d="M0 -10L2.5 -2.500L10 0L2.5 2.500L0 10L-2.5 2.500L-10 0L-2.5 -2.500Z" fill="#fff" />
      </g>

      {/* Refrescos con burbujas, pajita y fruta */}
      {VASOS.map(({ x, alto, color, claro, fruta, pajita }) => (
        <g key={x} transform={`translate(${x} 186)`}>
          <path d={`M3 ${-alto * 0.5}L10 ${-alto - 18}L17 ${-alto - 20}`} fill="none" stroke={pajita} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M-14 ${-alto}H14L10 0H-10Z`} fill={claro} opacity="0.6" />
          <path d={`M-13 ${-alto + 9}H13L10 0H-10Z`} fill={color} />
          {BURBUJAS.map(({ dx, retraso }) => (
            <circle key={dx} className="burbuja" cx={dx} cy={-8} r="2" fill="#fff" style={{ animationDelay: retraso }} />
          ))}
          <path d={`M-14 ${-alto}H14L10 0H-10Z`} fill="none" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="-12" cy={-alto} r="7" fill={fruta} />
          <circle cx="-14" cy={-alto - 2} r="1.8" fill="#fff" opacity="0.8" />
        </g>
      ))}
    </svg>
  )
}
