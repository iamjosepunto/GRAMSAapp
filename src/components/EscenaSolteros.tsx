// UBICACION: src/components/EscenaSolteros.tsx
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Persona } from './EscenaAforo'

// Ocho ventanas, con una persona sola en cada una: true es una mujer
const VECINOS = [true, false, false, true, false, true, true, false]
const POR_PLANTA = VECINOS.length / 2
const CORAZON = 'M0 12C-16 1-13-11-6-11-2-11 0-8 0-5 0-8 2-11 6-11 13-11 16 1 0 12Z'
const COLORES = ['#ff4f8b', '#ffb700', '#19b5a5', '#ff7a2f', '#4aa8ff']

// Primero se encienden las ventanas, una a una; despues bajan todos a la plaza
const BAJADA = VECINOS.length
const FIN = VECINOS.length * 2
// Tiempo que bailan juntos antes de volver a empezar
const DESCANSO = 6000

const sinMovimiento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const ventana = (i: number) => ({ x: 88 + (i % POR_PLANTA) * 74.6, y: i < POR_PLANTA ? 128 : 222 })
const plaza = (i: number) => ({ x: 52 + i * 42.3, y: i % 2 ? 354 : 340 })

// Un edificio de noche con una persona sola en cada ventana, que acaba en una plaza
// con todos bailando juntos
export default function EscenaSolteros() {
  const { t } = useTranslation()
  // Con las animaciones desactivadas en el dispositivo se ve ya el final
  const [paso, setPaso] = useState(() => (sinMovimiento() ? FIN : 0))
  const juntos = paso === FIN

  useEffect(() => {
    if (sinMovimiento()) return
    // Despues de bailar un rato vuelve a empezar
    const espera = window.setTimeout(
      () => setPaso(juntos ? 0 : paso + 1),
      juntos ? DESCANSO : paso === 0 ? 1300 : paso === BAJADA ? 900 : 380
    )
    return () => window.clearTimeout(espera)
  }, [paso, juntos])

  const encendida = (i: number) => paso > i
  const abajo = (i: number) => paso > BAJADA + i || juntos
  // Los de la fila de delante se pintan despues, para que tapen a los de detras
  const orden = VECINOS.map((_, i) => i).sort((a, b) => (a % 2) - (b % 2))

  return (
    <div className="relative" style={{ marginBottom: '5cqw' }}>
      <svg viewBox="0 0 400 372" role="img" aria-label={t('solteros.dibujo')} className="block w-full rounded-xl">
        <defs>
          <linearGradient id="solteros-noche" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0c1b4d" />
            <stop offset="1" stopColor="#3c55b8" />
          </linearGradient>
        </defs>
        <rect width="400" height="372" fill="url(#solteros-noche)" />
        {[[22, 60], [60, 18], [120, 26], [236, 14], [300, 24], [384, 92], [14, 130], [388, 170], [18, 214]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="2" fill="#fff" opacity="0.85" />
        ))}
        <path d="M30 24a17 17 0 1 0 17 24a14 14 0 0 1 -17 -24Z" fill="#ffe89a" />

        <path d="M34 52H366V280H34Z" fill="#c4574a" />
        <path d="M26 40H374V56H26Z" fill="#8f3a33" />
        <path d="M34 144H366V152H34Z" fill="#a8463c" />
        {VECINOS.map((_, i) => {
          const { x, y } = ventana(i)
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              <rect className="ventana" x="-28" y="-62" width="56" height="70" rx="5" fill={encendida(i) ? '#ffd95a' : '#1f2a5c'} stroke="#fff" strokeWidth="4" />
              <path className="vecino-luz" d={CORAZON} transform="translate(0 -27) scale(1.3)" fill="#ff2f6d" opacity={abajo(i) ? 1 : 0} />
              <rect x="-33" y="6" width="66" height="7" rx="3" fill="#fff" />
            </g>
          )
        })}

        <rect y="280" width="400" height="92" fill="#54b06a" />
        <ellipse cx="200" cy="350" rx="190" ry="34" fill="#f3e2b3" />

        <path d="M0 262Q100 296 200 274T400 262" fill="none" stroke="#2a1626" strokeWidth="2.5" />
        {Array.from({ length: 11 }, (_, i) => {
          const f = (i + 0.5) / 11
          // Altura del cable en cada punto: dos curvas suaves
          const g = f < 0.5 ? f * 2 : f * 2 - 1
          const [a, c, b] = f < 0.5 ? [262, 296, 274] : [274, 252, 262]
          return (
            <circle
              key={i}
              className="bombilla"
              cx={f * 400}
              cy={(1 - g) ** 2 * a + 2 * g * (1 - g) * c + g * g * b + 5}
              r="6"
              fill={juntos ? COLORES[i % COLORES.length] : '#5b6796'}
            />
          )
        })}

        {orden.map((i) => {
          const { x, y } = abajo(i) ? plaza(i) : ventana(i)
          return (
            <g key={i} className="vecino" style={{ transform: `translate(${x}px, ${y}px) scale(${abajo(i) ? 1.02 : 0.88})` }}>
              <g className="vecino-luz" opacity={encendida(i) ? 1 : 0.38}>
                <g className={juntos ? 'baila' : undefined} style={{ animationDelay: `${(i % 4) * -0.3}s` }}>
                  <Persona mujer={VECINOS[i]} orden={i} />
                </g>
              </g>
            </g>
          )
        })}

        {juntos &&
          !sinMovimiento() &&
          [94, 178, 262, 326].map((x, i) => (
            <g key={x} transform={`translate(${x} 292)`}>
              <path className="sube" d={CORAZON} fill={i % 2 ? '#fff' : '#ff2f6d'} style={{ animationDelay: `${i * 0.6}s` }} opacity="0" />
            </g>
          ))}
      </svg>
    </div>
  )
}
