// UBICACION: src/components/EscenaLimbo.tsx
import type { CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'
import { Persona } from './EscenaAforo'

const LUCES = ['#ff4f8b', '#ffd21f', '#19b5a5', '#ff7a2f', '#4aa8ff', '#ffd21f', '#ff4f8b', '#19b5a5', '#ff7a2f', '#4aa8ff']
const PUBLICO = [
  { x: 34, mujer: false, orden: 3 },
  { x: 84, mujer: true, orden: 1 },
  { x: 312, mujer: false, orden: 1 },
  { x: 362, mujer: true, orden: 4 }
]

// Participante de perfil. El tronco gira desde la cadera, que es el punto (0, -46)
function Limbero({ piel, pelo, ropa, pantalon, mujer }: { piel: string; pelo: string; ropa: string; pantalon: string; mujer: boolean }) {
  return (
    <>
      <ellipse cx="6" cy="2" rx="26" ry="5" fill="#43203f" opacity="0.25" />
      <g className="limbo-piernas">
        <path d="M-2-46L12-25 2-2H12" fill="none" stroke={pantalon} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" opacity="0.82" />
        <path d="M0-46L23-27 16-2" fill="none" stroke={pantalon} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M0-1H12M15-1H28" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
      </g>
      <g transform="translate(0 -46)">
        <g className="limbo-tronco">
          <path d="M-2-38L-22-20-34-34" fill="none" stroke={piel} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-12 4Q-15-22-10-42 0-50 10-42 14-22 12 4 0 10-12 4Z" fill={ropa} />
          <path d="M-5-46H5V-54H-5Z" fill={piel} />
          {mujer && <path d="M-15-68Q-30-52-24-30-12-36-8-52Z" fill={pelo} />}
          <circle cy="-66" r="16.5" fill={piel} />
          <path d="M-16-60Q-22-86 0-86 13-86 15-73 2-74-4-66-7-60-10-54Z" fill={pelo} />
          <circle cx="8" cy="-68" r="2.2" fill="#2a1626" />
          <path d="M16-67q4 3 0 5" fill={piel} />
          <path d="M5-59Q11-54 14-60" fill="none" stroke="#8a0f35" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M2-36L20-24 34-38" fill="none" stroke={piel} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-8-42Q0-34 8-42" fill="none" stroke="#ffd21f" strokeWidth="5" strokeLinecap="round" strokeDasharray="0.1 6" />
        </g>
      </g>
    </>
  )
}

// El limbo: se pasa por debajo de la barra echando el cuerpo hacia atras
export default function EscenaLimbo() {
  const { t } = useTranslation()

  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label={t('musica.limbo')}
      className="block w-full rounded-xl"
    >
      <defs>
        <linearGradient id="limbo-tarde" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a3fc4" />
          <stop offset="0.55" stopColor="#ff6f91" />
          <stop offset="1" stopColor="#ffc46b" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#limbo-tarde)" />
      <circle cx="200" cy="176" r="66" fill="#ffe08a" />
      <path d="M0 196Q100 178 200 190T400 184V300H0Z" fill="#19b5a5" />
      <path d="M0 232Q140 216 400 230V300H0Z" fill="#0a7f73" />

      {/* Palmeras que se mecen */}
      {[
        [20, 1],
        [384, -1]
      ].map(([x, lado]) => (
        <g key={x} transform={`translate(${x} 214) scale(${lado} 1)`}>
          <path d="M0 0Q12-60 2-122" fill="none" stroke="#7a4a2a" strokeWidth="9" strokeLinecap="round" />
          <g transform="translate(2 -122)">
            <g className="palma" fill="#1f7d4c">
              {[-168, -128, -90, -48, -10, 24].map((g) => (
                <path key={g} d="M0 0Q26-20 60 4 28 0 0 0Z" transform={`rotate(${g})`} />
              ))}
            </g>
          </g>
        </g>
      ))}

      <path d="M0 24Q200 74 400 24" fill="none" stroke="#fff" strokeWidth="2.5" opacity="0.85" />
      {LUCES.map((color, i) => {
        const x = 22 + i * 39.5
        const y = 24 + 100 * (x / 400) * (1 - x / 400)
        return (
          <g key={x} className="brasa" style={{ animationDelay: `${i * -0.37}s` }}>
            <circle cx={x} cy={y + 9} r="14" fill={color} opacity="0.35" />
            <circle cx={x} cy={y + 9} r="7" fill={color} stroke="#fff" strokeWidth="1.5" />
          </g>
        )
      })}

      {PUBLICO.map(({ x, mujer, orden }, i) => (
        <g key={x} transform={`translate(${x} 226) scale(1.45)`}>
          <g className="baila" style={{ animationDelay: `${i * -0.27}s` }}>
            <Persona mujer={mujer} orden={orden} />
          </g>
        </g>
      ))}

      {/* Poste de detras, participantes y, por delante, barra y poste */}
      <path d="M176 240V128" stroke="#8a5a34" strokeWidth="8" strokeLinecap="round" />
      <g className="limbo-pasa">
        <Limbero mujer piel="#a9683f" pelo="#2a1420" ropa="#ffb700" pantalon="#d6156a" />
      </g>
      <g className="limbo-pasa" style={{ '--desfase': '-4.5s' } as CSSProperties}>
        <Limbero mujer={false} piel="#f4bf98" pelo="#7a3d1d" ropa="#1763d6" pantalon="#43203f" />
      </g>
      <path d="M168 170L240 192" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
      <path d="M168 170L240 192" stroke="#d6156a" strokeWidth="9" strokeLinecap="round" strokeDasharray="0.1 15" />
      <path d="M232 284V140" stroke="#a9683a" strokeWidth="10" strokeLinecap="round" />
      <path d="M176 128v-8M232 140v-9" stroke="#ffd21f" strokeWidth="13" strokeLinecap="round" />
    </svg>
  )
}
