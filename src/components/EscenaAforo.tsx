// UBICACION: src/components/EscenaAforo.tsx
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

// Personas que caben en cada turno de un evento. Siempre par: la mitad sube a cada lado
const AFORO = 20
const MITAD = AFORO / 2
const POR_FILA = MITAD / 2

// Orden de llegada: true es una mujer. Nadie llega en parejas perfectas, asi que
// el balancin se inclina a un lado y a otro hasta que se equilibra al final
const LLEGADAS = [...'MMHMHHHMMHMMHHHMHMMH'].map((letra) => letra === 'M')

const PAUSA = 430
// Tiempo que se ve el final antes de volver a empezar
const DESCANSO = 6000

const PIELES = ['#f6c9a4', '#8d5a3a', '#e8b088', '#c98a5e', '#fbd8bd']
const PELOS = ['#3b2314', '#1d1a22', '#b5521f', '#6b3f22', '#e0a93b']
const ROPAS = ['#ff4f8b', '#ffb700', '#19b5a5', '#ff7a2f', '#4aa8ff', '#7a28c9']

const sinMovimiento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Lugar de cada persona: dos filas por lado, la de detras subida a un escalon
function sitio(mujer: boolean, orden: number) {
  const detras = orden >= POR_FILA
  const lado = mujer ? -1 : 1
  return { x: 200 + lado * (44 + (orden % POR_FILA) * 31 + (detras ? 14 : 0)), y: detras ? 210 : 252, detras }
}

export function Persona({ mujer, orden }: { mujer: boolean; orden: number }) {
  const piel = PIELES[(orden * 3 + (mujer ? 0 : 2)) % PIELES.length]
  const pelo = PELOS[(orden * 2 + (mujer ? 1 : 0)) % PELOS.length]
  const ropa = ROPAS[(orden + (mujer ? 0 : 2)) % ROPAS.length]

  return (
    <g strokeLinecap="round">
      {mujer && <path d="M-12 -51a12 12 0 0 1 24 0v16q-12 6 -24 0Z" fill={pelo} />}
      <path d="M-4 -12V-2M4 -12V-2" stroke={mujer ? piel : '#2b3a67'} strokeWidth={mujer ? 4 : 6} />
      <path d="M-9 -32L-14 -45M9 -32L14 -45" stroke={piel} strokeWidth="4.5" />
      <path
        d={mujer ? 'M-8 -35Q0 -39 8 -35L13 -9Q0 -5 -13 -9Z' : 'M-10 -32Q-10 -37 -4 -37H4Q10 -37 10 -32V-12H-10Z'}
        fill={ropa}
      />
      <circle cy="-49" r="10" fill={piel} />
      {mujer ? (
        <path d="M-10.5 -49Q-9 -61 1 -61Q10 -60 10.5 -49Q4 -51 0 -56Q-4 -50 -10.5 -49Z" fill={pelo} />
      ) : (
        <path d="M-10.5 -50Q-11 -62 0 -62Q11 -62 10.5 -50Q7 -56 0 -55.500Q-7 -56 -10.5 -50Z" fill={pelo} />
      )}
      {!mujer && orden % 3 === 0 && <path d="M-10 -48Q-9 -38 0 -38Q9 -38 10 -48Q5 -43 0 -43Q-5 -43 -10 -48Z" fill={pelo} />}
      <circle cx="-3.5" cy="-49" r="1.3" fill="#2a1626" />
      <circle cx="3.5" cy="-49" r="1.3" fill="#2a1626" />
      <path d="M-3 -44.500Q0 -41.5 3 -44.5" fill="none" stroke={!mujer && orden % 3 === 0 ? '#fff' : '#2a1626'} strokeWidth="1.3" />
    </g>
  )
}

// Las 20 plazas de cada turno: mujeres y hombres llegan de uno en uno y se suben a
// un balancin que acaba en equilibrio
export default function EscenaAforo() {
  const { t } = useTranslation()
  // Con las animaciones desactivadas en el dispositivo se ve ya completo
  const [dentro, setDentro] = useState(() => (sinMovimiento() ? AFORO : 0))
  const completo = dentro === AFORO

  useEffect(() => {
    if (sinMovimiento()) return
    // Al completarse descansa un rato y vuelve a empezar
    const espera = window.setTimeout(
      () => setDentro(completo ? 0 : dentro + 1),
      completo ? DESCANSO : dentro === 0 ? 700 : PAUSA
    )
    return () => window.clearTimeout(espera)
  }, [dentro, completo])

  const llegados = LLEGADAS.slice(0, dentro)
  const mujeres = llegados.filter(Boolean).length
  const hombres = dentro - mujeres

  const plazas = [true, false].flatMap((mujer) =>
    Array.from({ length: MITAD }, (_, orden) => ({ mujer, orden, ...sitio(mujer, orden) }))
  )
  // Primero la fila de detras, para que la de delante la tape
  const fila = (detras: boolean) =>
    plazas
      .filter((plaza) => plaza.detras === detras)
      .map(({ mujer, orden, x, y }) => (
        <g key={`${mujer}${orden}`} transform={`translate(${x} ${y})`}>
          {orden < (mujer ? mujeres : hombres) ? (
            <g className="llega">
              <g className={completo ? 'baila' : undefined} style={{ animationDelay: `${(orden % 4) * -0.3}s` }}>
                <Persona mujer={mujer} orden={orden} />
              </g>
            </g>
          ) : (
            <path d="M-10 -2V-30Q-10 -37 0 -37Q10 -37 10 -30V-2ZM-9 -49a9 9 0 1 0 18 0a9 9 0 1 0 -18 0Z" fill="#fff" opacity="0.18" />
          )}
        </g>
      ))

  return (
    <div className="relative" style={{ marginBottom: '5cqw' }}>
      <svg viewBox="0 0 400 372" role="img" aria-label={t('aforo.dibujo')} className="block w-full rounded-xl font-mono font-bold">
        <defs>
          <linearGradient id="aforo-noche" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4a1a9e" />
            <stop offset="1" stopColor="#a3206f" />
          </linearGradient>
        </defs>
        <rect width="400" height="372" fill="url(#aforo-noche)" />
        <ellipse cx="200" cy="352" rx="230" ry="46" fill="#2a1048" opacity="0.55" />

        <text x="200" y="76" textAnchor="middle" fontSize="68" fill="#ffd21f">
          {dentro}
          <tspan fontSize="40" fill="#fff">{`/${AFORO}`}</tspan>
        </text>

        <path d="M200 262L168 340H232Z" fill="#ffb700" />
        <path d="M200 262L200 340H232Z" fill="#e08a00" />
        <g
          className={completo ? 'balancin balancin-vivo' : 'balancin'}
          style={{ transform: completo ? undefined : `rotate(${(hombres - mujeres) * 3.5}deg)` }}
        >
          <rect x="28" y="208" width="146" height="46" rx="5" fill="#2a1048" />
          <rect x="226" y="208" width="146" height="46" rx="5" fill="#2a1048" />
          {fila(true)}
          <rect x="10" y="252" width="380" height="13" rx="6.5" fill="#fff" />
          {fila(false)}
        </g>
        <g className={completo ? 'latido' : undefined}>
          <path d="M200 283C172 262 176 238 190 238Q198 238 200 247Q202 238 210 238C224 238 228 262 200 283Z" fill={completo ? '#ff2f6d' : '#8d7aa8'} stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
        </g>

        {[
          { x: 84, numero: mujeres, nombre: t('aforo.mujeres') },
          { x: 316, numero: hombres, nombre: t('aforo.hombres') }
        ].map(({ x, numero, nombre }) => (
          <text key={x} x={x} y="322" textAnchor="middle" fontSize="38" fill="#fff">
            {numero}
            <tspan x={x} dy="30" fontSize="25">
              {nombre}
            </tspan>
          </text>
        ))}
      </svg>
    </div>
  )
}
