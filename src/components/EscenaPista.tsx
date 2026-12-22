// UBICACION: src/components/EscenaPista.tsx
import { useTranslation } from 'react-i18next'
import { Persona } from './EscenaAforo'
import { Bola } from './PanelFiesta'

const COLORES = ['#ff4f8b', '#ffb700', '#19b5a5', '#ff7a2f', '#4aa8ff', '#7a28c9']
const FILAS = [172, 196, 226, 262, 306]
const COLUMNAS = 9
const BAILARINES = [
  { x: 74, y: 206, escala: 1.4, mujer: false, orden: 2 },
  { x: 154, y: 198, escala: 1.4, mujer: true, orden: 1 },
  { x: 246, y: 198, escala: 1.4, mujer: false, orden: 3 },
  { x: 328, y: 206, escala: 1.4, mujer: true, orden: 4 },
  { x: 110, y: 270, escala: 1.85, mujer: true, orden: 2 },
  { x: 202, y: 278, escala: 1.95, mujer: false, orden: 1 },
  { x: 294, y: 270, escala: 1.85, mujer: true, orden: 0 }
]

// Borde de cada columna del suelo: se abre hacia delante, en perspectiva
const borde = (columna: number, y: number) => 200 + (columna - COLUMNAS / 2) * (40 + (y - 172) * 0.2)

// Pista de baile con el suelo de luces, focos y bola de espejos
export default function EscenaPista() {
  const { t } = useTranslation()

  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label={t('musica.pista')}
      className="block w-full rounded-xl"
    >
      <defs>
        <linearGradient id="pista-noche" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2c1470" />
          <stop offset="1" stopColor="#c02a8a" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#pista-noche)" />
      {[40, 140, 260, 360].map((x, i) => (
        <g key={x} transform={`translate(${x} -8)`}>
          <path className="foco" style={{ animationDelay: `${i * -1.4}s` }} d="M0 0L-34 330H34Z" fill={COLORES[i + 1]} opacity="0.28" />
        </g>
      ))}

      {FILAS.slice(0, -1).map((y, f) =>
        Array.from({ length: COLUMNAS }, (_, c) => (
          <path
            key={`${f}${c}`}
            className="brasa"
            style={{ animationDelay: `${((f * 4 + c * 7) % 9) * -0.3}s` }}
            d={`M${borde(c, y)} ${y}H${borde(c + 1, y)}L${borde(c + 1, FILAS[f + 1])} ${FILAS[f + 1]}H${borde(c, FILAS[f + 1])}Z`}
            fill={COLORES[(f * 2 + c) % 6]}
            stroke="#2c1470"
            strokeWidth="2.5"
          />
        ))
      )}

      <path d="M200 0V30" stroke="#fff" strokeWidth="2.5" />
      <g transform="translate(200 62)">
        <Bola r={33} />
      </g>
      {[
        [62, 70],
        [116, 40],
        [288, 44],
        [346, 76]
      ].map(([x, y], i) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <g className="flota" style={{ animationDelay: `${i * -0.8}s` }} fill={['#ffd21f', '#8fe3d8', '#ff9cc2', '#fff'][i]}>
            <ellipse cx="-10" cy="13" rx="8" ry="6" transform="rotate(-20 -10 13)" />
            <ellipse cx="13" cy="9" rx="8" ry="6" transform="rotate(-20 13 9)" />
            <path d="M-6 12V-14L21-19V8H17V-9L-2-5.5V12Z" />
          </g>
        </g>
      ))}

      {BAILARINES.map(({ x, y, escala, mujer, orden }, i) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${escala})`}>
          <ellipse cy="1" rx="16" ry="3.5" fill="#1d0f45" opacity="0.5" />
          <g className="menea" style={{ animationDelay: `${i * -0.33}s` }}>
            <Persona mujer={mujer} orden={orden} />
          </g>
        </g>
      ))}
    </svg>
  )
}
