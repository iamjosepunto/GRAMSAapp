// UBICACION: src/components/EscenaChimenea.tsx
import { useTranslation } from 'react-i18next'

const BANDERINES = ['#ff4f8b', '#ffb700', '#19b5a5', '#ff7a2f', '#4aa8ff', '#7a28c9']
const COPOS = [
  { x: 254, retraso: '0s' },
  { x: 266, retraso: '-1.3s' },
  { x: 279, retraso: '-0.6s' },
  { x: 291, retraso: '-1.9s' }
]
const CHISPAS = [
  { x: 98, retraso: '0s' },
  { x: 113, retraso: '-1.1s' },
  { x: 128, retraso: '-0.5s' },
  { x: 143, retraso: '-1.6s' }
]
// Llamas de atras a delante: cada una con su altura y su ritmo
const LLAMAS = [
  { x: 98, alto: 50, ancho: 15, color: '#ff4f2a', retraso: '-0.2s' },
  { x: 143, alto: 52, ancho: 15, color: '#ff4f2a', retraso: '-0.5s' },
  { x: 120, alto: 70, ancho: 20, color: '#ff4f2a', retraso: '0s' },
  { x: 106, alto: 42, ancho: 12, color: '#ff8f1f', retraso: '-0.35s' },
  { x: 135, alto: 44, ancho: 12, color: '#ff8f1f', retraso: '-0.1s' },
  { x: 120, alto: 50, ancho: 13, color: '#ffb700', retraso: '-0.6s' },
  { x: 120, alto: 28, ancho: 8, color: '#fff3a8', retraso: '-0.3s' }
]
// El calor sale del fuego en ondas que cruzan todo el salon
const ONDAS = ['0s', '-1s', '-2s']

function Llama({ x, alto, ancho, color, retraso }: (typeof LLAMAS)[number]) {
  return (
    <path
      className="llama"
      style={{ animationDelay: retraso }}
      d={`M${x} 240C${x - ancho * 1.5} 240 ${x - ancho * 1.3} ${240 - alto * 0.45} ${x - ancho * 0.35} ${240 - alto * 0.62}Q${x - ancho * 0.1} ${240 - alto * 0.85} ${x + ancho * 0.1} ${240 - alto}Q${x + ancho * 0.3} ${240 - alto * 0.72} ${x + ancho * 0.8} ${240 - alto * 0.55}C${x + ancho * 1.5} ${240 - alto * 0.3} ${x + ancho * 1.3} 240 ${x} 240Z`}
      fill={color}
    />
  )
}

// Una persona sentada en el sofa, con una taza caliente
function Persona({ x, piel, pelo, ropa, largo, taza, retraso }: { x: number; piel: string; pelo: string; ropa: string; largo: boolean; taza: string; retraso: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <g className="tirita" style={{ animationDelay: retraso }}>
        {largo && <path d="M-17 164Q-20 142 0 141Q20 142 17 164L20 190Q0 200 -20 190Z" fill={pelo} />}
        <path d="M-22 236V208Q-22 188 0 188Q22 188 22 208V236Z" fill={ropa} />
        <rect x="-5.5" y="176" width="11" height="16" rx="5" fill={piel} />
        <circle cy="164" r="15.5" fill={piel} />
        {largo ? (
          <path d="M-16 163Q-17 146 0 146Q17 146 16 163Q8 159 4 152Q-4 161 -16 163Z" fill={pelo} />
        ) : (
          <path d="M-16 161Q-18 145 0 145Q18 145 16 161Q12 155 6 154H-6Q-12 155 -16 161Z" fill={pelo} />
        )}
        <circle className="calor" cx="-9" cy="169" r="3.4" fill="#ff5f6d" opacity="0.55" />
        <circle className="calor" cx="9" cy="169" r="3.4" fill="#ff5f6d" opacity="0.55" />
        <path d="M-8.5 164q2.5 -4 5 0M3.5 164q2.5 -4 5 0" fill="none" stroke="#2b1b33" strokeWidth="1.9" strokeLinecap="round" />
        <path d="M-5 170Q0 176.5 5 170Z" fill="#fff" stroke="#2b1b33" strokeWidth="1.3" strokeLinejoin="round" />
        {/* Vapor y taza, sujeta entre las dos mangas */}
        <path className="burbuja" style={{ animationDelay: retraso }} d="M-3 201q-2 -2.5 0 -5t0 -5M4 201q-2 -2.5 0 -5t0 -5" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        <rect x="-8.5" y="203" width="17" height="17" rx="3.5" fill={taza} />
        <path d="M-8.5 208H8.5" stroke="#fff" strokeWidth="2" opacity="0.7" />
        <path d="M-19 205Q-20 220 -9 215M19 205Q20 220 9 215" fill="none" stroke="#43203f" strokeOpacity="0.25" strokeWidth="11" strokeLinecap="round" />
        <path d="M-19 204Q-20 219 -10 214M19 204Q20 219 10 214" fill="none" stroke={ropa} strokeWidth="9.5" strokeLinecap="round" />
        <circle cx="-8.5" cy="212.5" r="4.6" fill={piel} />
        <circle cx="8.5" cy="212.5" r="4.6" fill={piel} />
      </g>
    </g>
  )
}

// El salon esta frio, se aviva la chimenea y el calor llega enseguida a todas partes
export default function EscenaChimenea() {
  const { t } = useTranslation()

  return (
    <svg
      viewBox="0 0 400 290"
      role="img"
      aria-label={t('chimenea.invierno.dibujo')}
      className="block w-full rounded-xl"
      style={{ marginBottom: '5cqw' }}
    >
      <defs>
        <radialGradient id="chimenea-luz" cx="0.3" cy="0.75" r="0.85">
          <stop offset="0" stopColor="#ffb347" stopOpacity="0.95" />
          <stop offset="0.5" stopColor="#ff8a4a" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ff7a5a" stopOpacity="0.18" />
        </radialGradient>
        <linearGradient id="chimenea-campana" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e6dcef" />
          <stop offset="0.45" stopColor="#fffdf7" />
          <stop offset="1" stopColor="#e9dff0" />
        </linearGradient>
        <clipPath id="chimenea-hueco">
          <path d="M72 246V176Q72 156 92 156H148Q168 156 168 176V246Z" />
        </clipPath>
        <clipPath id="chimenea-ventana">
          <rect x="246" y="62" width="54" height="60" rx="3" />
        </clipPath>
        <pattern id="chimenea-ladrillo" width="24" height="16" patternUnits="userSpaceOnUse" x="44" y="134">
          <rect width="24" height="16" fill="#ffd2ae" />
          <rect x="0.8" y="0.8" width="22.4" height="6.4" rx="1.2" fill="#ee7444" />
          <rect x="-11.2" y="8.8" width="22.4" height="6.4" rx="1.2" fill="#e2603a" />
          <rect x="12.8" y="8.8" width="22.4" height="6.4" rx="1.2" fill="#e2603a" />
        </pattern>
      </defs>

      {/* Pared y suelo: frios de partida, con la luz del fuego encima */}
      <rect width="400" height="290" fill="#a9c6ee" />
      <path d="M0 246H400V290H0Z" fill="#7f9fd6" />
      <g className="calor">
        <rect width="400" height="246" fill="#ffe7bd" />
        <path d="M0 246H400V290H0Z" fill="#ffa46b" />
        <rect width="400" height="290" fill="url(#chimenea-luz)" />
      </g>
      <path d="M0 268H400M60 246L30 290M140 246L125 290M220 246L225 290M300 246L325 290M380 246L425 290" stroke="#fff" strokeWidth="1.5" opacity="0.35" />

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

      {/* Ventana: fuera hace frio y nieva */}
      <rect x="240" y="56" width="66" height="72" rx="5" fill="#fffdf7" />
      <g clipPath="url(#chimenea-ventana)">
        <rect x="246" y="62" width="54" height="60" fill="#2c3f8f" />
        <circle cx="288" cy="76" r="6.5" fill="#fff3c4" />
        <path d="M246 112Q262 104 276 111T300 108V122H246Z" fill="#fff" />
        {COPOS.map(({ x, retraso }) => (
          <circle key={x} className="copo" cx={x} cy="62" r="2.2" fill="#fff" style={{ animationDelay: retraso }} />
        ))}
      </g>
      <path d="M273 62V122M246 92H300" stroke="#fffdf7" strokeWidth="3.5" />

      {/* Termometro: sube enseguida */}
      <rect x="344" y="56" width="24" height="82" rx="12" fill="#fffdf7" stroke="#43203f" strokeWidth="2.5" />
      <rect x="352" y="64" width="8" height="58" rx="4" fill="#e6dcef" />
      <rect className="mercurio" x="352" y="66" width="8" height="58" rx="3" fill="#e01f45" />
      <circle cx="356" cy="125" r="8" fill="#e01f45" />
      <path d="M363 72h5M363 84h5M363 96h5M363 108h5" stroke="#43203f" strokeWidth="1.6" />

      {/* Chimenea de ladrillo con su campana blanca y su repisa */}
      <path d="M84 0H156L198 118H42Z" fill="url(#chimenea-campana)" />
      <rect x="44" y="134" width="152" height="112" fill="url(#chimenea-ladrillo)" />
      <path d="M64 246V174Q64 148 90 148H150Q176 148 176 174V246Z" fill="#ffc48f" />
      <path d="M72 246V176Q72 156 92 156H148Q168 156 168 176V246Z" fill="#3a1238" />
      <g clipPath="url(#chimenea-hueco)">
        <ellipse className="brasa" cx="120" cy="238" rx="56" ry="46" fill="#ff5a2a" opacity="0.6" />
        <g className="aviva">
          {LLAMAS.map((l, i) => (
            <Llama key={i} {...l} />
          ))}
        </g>
        {CHISPAS.map(({ x, retraso }) => (
          <circle key={x} className="pavesa" cx={x} cy="214" r="2.1" fill="#ffd21f" style={{ animationDelay: retraso }} />
        ))}
      </g>
      {/* Troncos */}
      <g strokeLinecap="round">
        <path d="M90 240L148 230" stroke="#a63a5a" strokeWidth="11" />
        <path d="M92 230L150 240" stroke="#c44a5e" strokeWidth="11" />
        <circle cx="92" cy="230" r="4" fill="#ffc48f" />
        <circle cx="148" cy="230" r="4" fill="#ffc48f" />
      </g>
      <rect x="34" y="246" width="172" height="11" rx="4" fill="#ffb98a" />
      <rect x="30" y="116" width="180" height="19" rx="4" fill="#f2a93b" />
      <path d="M38 122H120M136 122H200M52 129H168" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity="0.5" />
      {/* Sobre la repisa: un jarron y dos velas */}
      <path d="M58 116q-9 -10 -3 -19h10q6 9 -3 19Z" fill="#19b5a5" />
      <path d="M60 97V80M60 90l-8 -9M60 90l8 -9" stroke="#3f8a00" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="60" cy="78" r="5" fill="#ff4f8b" />
      <circle cx="51" cy="80" r="4.2" fill="#ffd21f" />
      <circle cx="69" cy="80" r="4.2" fill="#ffd21f" />
      <rect x="168" y="97" width="9" height="19" rx="1.5" fill="#ff4f8b" />
      <rect x="182" y="103" width="9" height="13" rx="1.5" fill="#7a28c9" />
      <path className="llama" d="M172.5 96q-5 -5 0 -12q5 7 0 12Z" fill="#ffb700" />
      <path className="llama" style={{ animationDelay: '-0.4s' }} d="M186.5 102q-5 -5 0 -12q5 7 0 12Z" fill="#ffb700" />

      {/* Ondas de calor por todo el salon */}
      <g fill="none" stroke="#ff6a2a" strokeWidth="5">
        {ONDAS.map((retraso) => (
          <circle key={retraso} className="onda-calor" cx="120" cy="210" r="290" style={{ animationDelay: retraso }} />
        ))}
      </g>

      {/* Dos amigos en el sofa */}
      <rect x="226" y="186" width="166" height="64" rx="16" fill="#4fae3a" />
      <Persona x={277} piel="#f3b98f" pelo="#43203f" ropa="#d6156a" largo taza="#ffd21f" retraso="0s" />
      <Persona x={339} piel="#c98463" pelo="#1f1830" ropa="#1763d6" largo={false} taza="#ff8fb0" retraso="-0.1s" />
      <rect x="236" y="229" width="146" height="26" rx="9" fill="#6fce55" />
      <path d="M309 231V253" stroke="#4fae3a" strokeWidth="2.5" />
      <rect x="216" y="206" width="26" height="52" rx="12" fill="#5fc046" />
      <rect x="376" y="206" width="24" height="52" rx="12" fill="#5fc046" />
      <path d="M228 258v9M388 258v9" stroke="#43203f" strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}
