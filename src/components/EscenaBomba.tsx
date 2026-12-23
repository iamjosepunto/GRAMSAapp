// UBICACION: src/components/EscenaBomba.tsx
import { useTranslation } from 'react-i18next'

const COPOS = [
  { x: 14, retraso: '0s' },
  { x: 36, retraso: '-1.4s' },
  { x: 58, retraso: '-0.7s' },
  { x: 80, retraso: '-2s' },
  { x: 100, retraso: '-1.1s' }
]
const AIRES = [
  { x: 206, retraso: '0s' },
  { x: 232, retraso: '-0.8s' },
  { x: 258, retraso: '-1.6s' },
  { x: 284, retraso: '-0.4s' }
]
const BANDERINES = ['#ff4f8b', '#ffb700', '#19b5a5', '#ff7a2f', '#4aa8ff', '#7a28c9']

// Un amigo de pie, detras de la mesa
function Amigo({ x, piel, pelo, ropa, largo, retraso }: { x: number; piel: string; pelo: string; ropa: string; largo: boolean; retraso: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <g className="menea-suave" style={{ animationDelay: retraso }}>
        {largo && <path d="M-17 142Q-20 119 0 118Q20 119 17 142L20 168Q0 177 -20 168Z" fill={pelo} />}
        <path d="M-23 214V188Q-23 166 0 166Q23 166 23 188V214Z" fill={ropa} />
        <rect x="-5.5" y="154" width="11" height="16" rx="5" fill={piel} />
        <circle cy="141" r="16" fill={piel} />
        {largo ? (
          <path d="M-16.5 140Q-17 122 0 122Q17 122 16.5 140Q8 136 4 129Q-4 138 -16.5 140Z" fill={pelo} />
        ) : (
          <path d="M-16.5 138Q-18 121 0 121Q18 121 16.5 138Q12 132 6 131H-6Q-12 132 -16.5 138Z" fill={pelo} />
        )}
        <circle cx="-9" cy="146" r="3.4" fill="#ff5f6d" opacity="0.55" />
        <circle cx="9" cy="146" r="3.4" fill="#ff5f6d" opacity="0.55" />
        <path d="M-8.5 141q2.5 -4 5 0M3.5 141q2.5 -4 5 0" fill="none" stroke="#2b1b33" strokeWidth="1.9" strokeLinecap="round" />
        <path d="M-5.5 147Q0 154.5 5.5 147Z" fill="#fff" stroke="#2b1b33" strokeWidth="1.3" strokeLinejoin="round" />
      </g>
    </g>
  )
}

// Medio ciclo es invierno: fuera nieva y dentro sale aire caliente. El otro medio es
// verano: fuera luce el sol y dentro sale aire fresco
export default function EscenaBomba() {
  const { t } = useTranslation()

  return (
    <svg
      viewBox="0 -44 400 304"
      role="img"
      aria-label={t('chimenea.bomba.dibujo')}
      className="block w-full rounded-xl font-sans font-bold"
      style={{ marginBottom: '5cqw' }}
    >
      <defs>
        <linearGradient id="bomba-dentro" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd9a3" />
          <stop offset="1" stopColor="#ffb98a" />
        </linearGradient>
        <linearGradient id="bomba-fresco" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d8f4ff" />
          <stop offset="1" stopColor="#a9defa" />
        </linearGradient>
      </defs>

      {/* Fuera */}
      <rect y="-44" width="118" height="304" fill="#2c3f8f" />
      <circle cx="88" cy="34" r="12" fill="#fff3c4" />
      {COPOS.map(({ x, retraso }) => (
        <circle key={x} className="copo-largo" cx={x} cy="-50" r="3" fill="#fff" style={{ animationDelay: retraso }} />
      ))}
      <path d="M0 222Q30 208 62 218T118 214V260H0Z" fill="#fff" />
      <g className="en-verano">
        <rect y="-44" width="118" height="304" fill="#6fcbff" />
        <g transform="translate(60 48)">
          <g className="sol-gira" fill="#ffb700">
            {Array.from({ length: 10 }, (_, i) => (
              <path key={i} d="M-4 -27L0 -39L4 -27Z" transform={`rotate(${i * 36})`} />
            ))}
          </g>
          <circle r="22" fill="#ffd21f" />
        </g>
        <path d="M0 222Q30 208 62 218T118 214V260H0Z" fill="#6fce55" />
      </g>

      {/* Unidad de fuera, con su ventilador */}
      <path d="M22 206V218M92 206V218" stroke="#43203f" strokeWidth="7" strokeLinecap="round" />
      <rect x="10" y="138" width="94" height="70" rx="7" fill="#fffdf7" stroke="#b9c4de" strokeWidth="3" />
      <circle cx="46" cy="173" r="28" fill="#7f9fd6" />
      <g transform="translate(46 173)">
        <g className="disco">
          {[0, 120, 240].map((giro) => (
            <path key={giro} d="M0 0Q-13 -9 -7 -24Q9 -24 0 0Z" fill="#fffdf7" transform={`rotate(${giro})`} />
          ))}
          <circle r="5" fill="#43203f" />
        </g>
        <circle r="28" fill="none" stroke="#43203f" strokeWidth="2.5" />
        <path d="M-28 0H28M0 -28V28M-20 -20L20 20M20 -20L-20 20" stroke="#43203f" strokeWidth="1.2" opacity="0.5" />
      </g>
      <path d="M83 152H97M83 162H97M83 172H97M83 182H97" stroke="#b9c4de" strokeWidth="3.5" strokeLinecap="round" />

      {/* Dentro */}
      <rect x="130" y="-44" width="270" height="304" fill="url(#bomba-dentro)" />
      <path d="M130 226H400V260H130Z" fill="#ff8f5a" />
      <g className="en-verano">
        <rect x="130" y="-44" width="270" height="304" fill="url(#bomba-fresco)" />
        <path d="M130 226H400V260H130Z" fill="#6fb6ee" />
      </g>
      <rect x="116" y="-44" width="16" height="304" fill="#fffdf7" />
      <path d="M124 -36V250" stroke="#e6dcef" strokeWidth="2" strokeDasharray="14 8" />
      <path d="M132 4Q266 36 400 4" fill="none" stroke="#7a28c9" strokeWidth="3" />
      {Array.from({ length: 7 }, (_, i) => {
        const x = 136 + i * 38
        const y = (v: number) => 4 + 32 * 2 * ((v - 132) / 268) * (1 - (v - 132) / 268)
        return <path key={i} d={`M${x} ${y(x)}L${x + 30} ${y(x + 30)}L${x + 15} ${y(x + 15) + 18}Z`} fill={BANDERINES[i % BANDERINES.length]} />
      })}

      {/* Cartel de la estacion, que cambia con el dibujo */}
      <rect x="6" y="-29" width="104" height="32" rx="7" fill="#7a28c9" stroke="#ffd21f" strokeWidth="3" />
      <g fontSize="17" textAnchor="middle" letterSpacing="0.4" fill="#fff">
        <text className="letra-invierno" x="58" y="-7">
          {t('chimenea.bomba.invierno')}
        </text>
        <text className="letra-verano" x="58" y="-7">
          {t('chimenea.bomba.verano')}
        </text>
      </g>

      {/* Cartel de la sala, encima de la guirnalda */}
      <rect x="163" y="-29" width="204" height="32" rx="7" fill="#7a28c9" stroke="#ffd21f" strokeWidth="3" />
      <text x="265" y="-6" textAnchor="middle" fontSize="19" letterSpacing="0.6" fill="#fff">
        {t('chimenea.bomba.sala')}
      </text>

      {/* Tubo que une las dos unidades */}
      <path d="M104 150H124V74H180" fill="none" stroke="#19b5a5" strokeWidth="6" strokeLinejoin="round" />

      {/* Unidad de dentro: la lama sube y baja, y sale aire caliente */}
      <rect x="176" y="50" width="136" height="44" rx="10" fill="#fffdf7" stroke="#d9cfe6" strokeWidth="2.5" />
      <g fontSize="16" textAnchor="middle" letterSpacing="1.5">
        <text className="letra-invierno" x="244" y="73" fill="#e0402f">
          {t('chimenea.bomba.calor')}
        </text>
        <text className="letra-verano" x="244" y="73" fill="#1763d6">
          {t('chimenea.bomba.frio')}
        </text>
      </g>
      <path d="M188 82H300" stroke="#43203f" strokeWidth="5" strokeLinecap="round" />
      <path className="lama" d="M188 86H300" stroke="#cfc4de" strokeWidth="5" strokeLinecap="round" />
      {[
        { estacion: 'en-invierno', color: '#ff5a2a' },
        { estacion: 'en-verano', color: '#1763d6' }
      ].map(({ estacion, color }) => (
        <g key={estacion} className={estacion} fill="none" stroke={color} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
          {AIRES.map(({ x, retraso }) => (
            <path key={x} className="aire" style={{ animationDelay: retraso }} d={`M${x} 98q-8 7 0 14t0 14M${x - 6} 121l6 6l6 -6`} />
          ))}
        </g>
      ))}

      {/* Termometro: en invierno sube y en verano baja, hasta la franja verde de estar a gusto */}
      <rect x="350" y="62" width="24" height="82" rx="12" fill="#fffdf7" stroke="#43203f" strokeWidth="2.5" />
      <rect x="358" y="70" width="8" height="58" rx="4" fill="#e6dcef" />
      <rect x="350" y="86" width="24" height="15" fill="#6fce55" />
      <rect x="358" y="86" width="8" height="15" fill="#e6dcef" />
      <rect className="mercurio-anual" x="358" y="72" width="8" height="58" rx="3" fill="#e01f45" />
      <circle cx="362" cy="131" r="8" fill="#e01f45" />
      <path d="M369 78h5M369 90h5M369 102h5M369 114h5" stroke="#43203f" strokeWidth="1.6" />

      {/* Tres amigos alrededor de la mesa */}
      <Amigo x={184} piel="#c98463" pelo="#1f1830" ropa="#19b5a5" largo={false} retraso="0s" />
      <Amigo x={258} piel="#f3b98f" pelo="#d9603f" ropa="#7a28c9" largo retraso="-1.1s" />
      <Amigo x={330} piel="#f3b98f" pelo="#43203f" ropa="#1763d6" largo={false} retraso="-0.5s" />
      <rect x="150" y="204" width="216" height="14" rx="6" fill="#d6156a" />
      <path d="M170 218V250M346 218V250" stroke="#a30f50" strokeWidth="8" strokeLinecap="round" />
      {[
        { x: 214, color: '#ff8f2f' },
        { x: 292, color: '#ff4f8b' }
      ].map(({ x, color }) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d="M3 184L7 172" stroke="#7a28c9" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M-8 180H8L6 204H-6Z" fill="#fff" opacity="0.75" />
          <path d="M-7.5 186H7.500L6 204H-6Z" fill={color} />
        </g>
      ))}
      <ellipse cx="253" cy="201" rx="19" ry="4.5" fill="#fffdf7" />
      <circle cx="245" cy="196" r="5" fill="#ffb700" />
      <circle cx="255" cy="195" r="5.5" fill="#e01f45" />
      <circle cx="263" cy="197" r="4.5" fill="#3f9e3a" />
    </svg>
  )
}
