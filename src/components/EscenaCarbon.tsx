// UBICACION: src/components/EscenaCarbon.tsx
import { useTranslation } from 'react-i18next'

const SACOS = [
  { x: 62, giro: -3 },
  { x: 140, giro: 0 },
  { x: 218, giro: 3 }
]
const BRASAS = [
  { x: 36, y: 204, r: 12, retraso: '0s' },
  { x: 60, y: 208, r: 14, retraso: '-0.7s' },
  { x: 88, y: 205, r: 12, retraso: '-1.3s' },
  { x: 114, y: 209, r: 14, retraso: '-0.3s' },
  { x: 142, y: 206, r: 13, retraso: '-1s' },
  { x: 170, y: 209, r: 14, retraso: '-1.6s' },
  { x: 198, y: 205, r: 12, retraso: '-0.5s' },
  { x: 226, y: 208, r: 14, retraso: '-1.2s' }
]

// Cuanto carbon hace falta: tres sacos de cinco kilos y el cartel con el total
export default function EscenaCarbon() {
  const { t } = useTranslation()

  return (
    <svg
      viewBox="0 0 400 230"
      role="img"
      aria-label={t('comida.carbon.dibujo')}
      className="block w-full rounded-xl font-sans font-bold"
      style={{ marginBottom: '4cqw' }}
    >
      <rect width="400" height="230" fill="#ffe7bd" />
      <circle cx="140" cy="112" r="116" fill="#ffd58a" />
      <path d="M0 194H400V230H0Z" fill="#8fd86f" />
      {SACOS.map(({ x, giro }) => (
        <g key={x} transform={`translate(${x} 196) rotate(${giro})`}>
          <path d="M-33 0Q-40 -58 -30 -118H30Q40 -58 33 0Z" fill="#43203f" />
          <path d="M-31 -118Q-36 -136 -28 -142L-14 -136L0 -143L14 -136L28 -142Q36 -136 31 -118Z" fill="#6a3a66" />
          <path d="M-32 -119H32" stroke="#ffd21f" strokeWidth="5" strokeLinecap="round" />
          <path d="M-36 -86H36L35.5 -40H-35.500Z" fill="#ff7a2f" />
          <text y="-68" textAnchor="middle" textLength="60" lengthAdjust="spacingAndGlyphs" fontSize="13.5" fill="#fff">
            {t('comida.saco')}
          </text>
          <text y="-47" textAnchor="middle" fontSize="20" fill="#fff">
            5 kg
          </text>
        </g>
      ))}
      {BRASAS.map(({ x, y, r, retraso }) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d={`M${-r} 2L${-r * 0.6} ${-r * 0.8}L${r * 0.3} ${-r}L${r} ${-r * 0.2}L${r * 0.7} ${r * 0.8}L${-r * 0.5} ${r}Z`} fill="#2b1b33" />
          <path className="brasa" style={{ animationDelay: retraso }} d={`M${-r * 0.5} 1L${-r * 0.2} ${-r * 0.5}L${r * 0.4} ${-r * 0.4}L${r * 0.4} ${r * 0.4}L${-r * 0.2} ${r * 0.5}Z`} fill="#ff5a2a" />
        </g>
      ))}
      <path d="M322 120V212" stroke="#d6156a" strokeWidth="8" strokeLinecap="round" />
      <rect x="262" y="52" width="122" height="84" rx="9" fill="#fffdf7" stroke="#d6156a" strokeWidth="4" />
      <text x="323" y="90" textAnchor="middle" fontSize="31" fill="#d6156a">
        15 kg
      </text>
      <text x="323" y="118" textAnchor="middle" textLength="100" lengthAdjust="spacingAndGlyphs" fontSize="16" fill="#43203f">
        {t('comida.carbon.letrero')}
      </text>
    </svg>
  )
}
