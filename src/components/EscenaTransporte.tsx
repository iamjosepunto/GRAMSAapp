// UBICACION: src/components/EscenaTransporte.tsx
import { useTranslation } from 'react-i18next'
import { Persona } from './EscenaAforo'

function Coche({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 22Q0 13 9 12L17 2Q19 0 23 0H40Q44 0 46 3L52 12Q61 13 61 22V28H0Z" fill={color} />
      <path d="M15 12L21 4.5H29V12ZM33 12V4.5H40Q42 4.5 43 6L47 12Z" fill="#e8f6ff" />
      <circle cx="14" cy="28" r="7" fill="#222" />
      <circle cx="47" cy="28" r="7" fill="#222" />
      <circle cx="14" cy="28" r="3" fill="#ddd" />
      <circle cx="47" cy="28" r="3" fill="#ddd" />
    </g>
  )
}

// El local. El origen es la esquina de abajo a la izquierda
function Local({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 -70H102V0H0Z" fill="#fffdf7" />
      <path d="M-10 -64L51 -108L112 -64Z" fill="#c4502e" />
      <path d="M8 0V-42q0 -10 12 -10t12 10V0Z" fill="#7a28c9" />
      <rect x="46" y="-50" width="44" height="28" rx="3" fill="#ffd21f" />
      <path d="M68 -50V-22M46 -36H90" stroke="#fffdf7" strokeWidth="3" />
      <path d="M51 -71C39 -80 41 -90 47 -90Q50 -90 51 -86Q52 -90 55 -90C61 -90 63 -80 51 -71Z" fill="#fff" />
    </g>
  )
}

function Arbol({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0V-24" stroke="#8a5a2b" strokeWidth="7" strokeLinecap="round" />
      <circle cx="-11" cy="-32" r="15" fill="#3f8a00" />
      <circle cx="11" cy="-32" r="15" fill="#4c9c0c" />
      <circle cy="-46" r="17" fill="#58ad16" />
    </g>
  )
}

function Cartel({ x, nombre }: { x: number; nombre: string }) {
  return (
    <g>
      <path d={`M${x + 18} 100V132M${x + 92} 100V132`} stroke="#6b7280" strokeWidth="5" />
      <rect x={x} y="70" width="110" height="36" rx="6" fill="#1763d6" stroke="#fff" strokeWidth="3" />
      <text x={x + 55} y="96.5" textAnchor="middle" fontSize="25" fill="#fff">
        {nombre}
      </text>
    </g>
  )
}

// El autobus Madrid-Toledo para cerca del local
export default function EscenaTransporte() {
  const { t } = useTranslation()

  return (
    <svg
      viewBox="0 0 400 372"
      role="img"
      aria-label={t('transporte.dibujo')}
      className="block w-full rounded-xl font-mono font-bold"
      style={{ marginBottom: '5cqw' }}
    >
      <rect width="400" height="372" fill="#bfe6ff" />
      <path d="M0 132Q60 84 130 116T270 108T400 118V200H0Z" fill="#8fd08a" />
      <rect y="186" width="400" height="186" fill="#a9dc8f" />

      <g transform="translate(58 36)">
        <circle r="24" fill="#fff" stroke="var(--color-ink)" strokeWidth="5" />
        <path d="M0 0L9 -8" stroke="var(--color-ink)" strokeWidth="5" strokeLinecap="round" />
        <path className="manecilla" d="M0 0V-17" stroke="#d6156a" strokeWidth="4" strokeLinecap="round" />
      </g>
      <text x="96" y="48" fontSize="36" fill="var(--color-ink)">
        {t('transporte.cada')}
      </text>

      <Cartel x={6} nombre="Madrid" />
      <Cartel x={284} nombre="Toledo" />

      <rect y="130" width="400" height="58" fill="#4b5563" />
      <path d="M0 159H400" stroke="#fff" strokeWidth="4" strokeDasharray="22 16" />
      <path d="M0 188H400" stroke="#e5e7eb" strokeWidth="6" />

      <path d="M205 192C205 250 236 268 240 340H290" fill="none" stroke="#f3e2b3" strokeWidth="26" strokeLinecap="round" />
      <path d="M205 196C205 250 236 268 240 340H284" fill="none" stroke="#b98a3a" strokeWidth="4" strokeDasharray="2 11" strokeLinecap="round" />

      <path d="M236 192V92" stroke="#374151" strokeWidth="5" />
      <rect x="221" y="72" width="30" height="30" rx="5" fill="#ffb700" stroke="#fff" strokeWidth="3" />
      <path d="M228 80h16v12h-16ZM231 92v4M241 92v4" fill="#43203f" stroke="#43203f" strokeWidth="3" />

      <g className="autobus">
        <rect x="84" y="112" width="132" height="60" rx="10" fill="#0a7f73" />
        <rect x="84" y="150" width="132" height="8" fill="#ffd21f" />
        {[92, 118, 144].map((x) => (
          <rect key={x} x={x} y="121" width="21" height="21" rx="3" fill="#dff4ff" />
        ))}
        <rect x="171" y="121" width="17" height="45" rx="3" fill="#dff4ff" />
        <path d="M194 121h15q7 0 7 7v14h-22Z" fill="#dff4ff" />
        <circle cx="110" cy="173" r="11" fill="#222" />
        <circle cx="110" cy="173" r="4.5" fill="#ddd" />
        <circle cx="194" cy="173" r="11" fill="#222" />
        <circle cx="194" cy="173" r="4.5" fill="#ddd" />
      </g>

      <Arbol x={48} y={300} />
      <Arbol x={104} y={270} />
      <Arbol x={150} y={338} />

      <Local x={282} y={354} />

      <rect x="266" y="198" width="120" height="40" rx="20" fill="#fff" />
      <path d="M272 224L258 238L286 234Z" fill="#fff" />
      <text x="326" y="228" textAnchor="middle" fontSize="29" fill="var(--color-crema)">
        {t('transporte.andando')}
      </text>

      <g className="paseo">
        <g transform="translate(212 296) scale(0.78)">
          <Persona mujer orden={1} />
        </g>
        <g transform="translate(238 298) scale(0.78)">
          <Persona mujer={false} orden={3} />
        </g>
      </g>
    </svg>
  )
}

const COLUMNA = 66
const COLORES = ['#1763d6', '#d62f3c', '#fffdf7', '#7a28c9', '#ff7a2f']

// Un coche que llega por la calle, aparca y del que baja alguien que cruza al local
function Llegada({ color, mujer }: { color: string; mujer: boolean }) {
  return (
    <>
      <g className="aparca">
        <Coche x={132} y={214} color={color} />
      </g>
      <g className="cruza">
        <g transform="translate(214 184) scale(0.66)">
          <Persona mujer={mujer} orden={mujer ? 4 : 1} />
        </g>
      </g>
    </>
  )
}

// El aparcamiento queda enfrente del local: se deja el coche y se cruza la calle
export function EscenaAparcamiento() {
  const { t } = useTranslation()

  return (
    <svg
      viewBox="0 0 400 312"
      role="img"
      aria-label={t('transporte.dibujoCoche')}
      className="block w-full rounded-xl font-mono font-bold"
      style={{ marginBottom: '5cqw' }}
    >
      <rect width="400" height="312" fill="#bfe6ff" />
      <path d="M0 92Q80 52 170 82T400 70V140H0Z" fill="#8fd08a" />
      <rect y="112" width="400" height="200" fill="#a9dc8f" />
      <Arbol x={60} y={126} />
      <Arbol x={112} y={122} />
      <Arbol x={360} y={124} />
      <Local x={205} y={130} />

      <rect y="138" width="400" height="50" fill="#4b5563" />
      <path d="M0 163H400" stroke="#fff" strokeWidth="4" strokeDasharray="22 16" />
      <rect x="201" y="136" width="48" height="54" fill="#4b5563" />
      <path d="M201 143H249M201 157H249M201 171H249M201 185H249" stroke="#fff" strokeWidth="7" />

      <rect x="58" y="198" width="334" height="108" rx="6" fill="#6b7280" />
      <path d="M201 207H249M201 221H249M201 235H249M201 249H249" stroke="#fff" strokeWidth="7" opacity="0.85" />
      {[1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${60 + i * COLUMNA} 204V250M${60 + i * COLUMNA} 258V302`} stroke="#fff" strokeWidth="3" />
      ))}
      {[0, 4].map((i) => (
        <Coche key={i} x={62 + i * COLUMNA} y={214} color={COLORES[4 - i]} />
      ))}
      {COLORES.map((color, i) => (
        <Coche key={color} x={62 + i * COLUMNA} y={264} color={color} />
      ))}

      <path d="M29 302V262" stroke="#374151" strokeWidth="6" />
      <rect x="7" y="220" width="44" height="44" rx="7" fill="#1763d6" stroke="#fff" strokeWidth="3" />
      <text x="29" y="254" textAnchor="middle" fontSize="34" fill="#fff">
        P
      </text>

      <Llegada color="#ffb700" mujer />
      {/* El otro lado es el mismo dibujo en espejo, con medio ciclo de diferencia */}
      <g className="medio-ciclo" transform="translate(450 0) scale(-1 1)">
        <Llegada color="#19b5a5" mujer={false} />
      </g>
    </svg>
  )
}
