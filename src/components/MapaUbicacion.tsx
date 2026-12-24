// UBICACION: src/components/MapaUbicacion.tsx
import { useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import MAPA from '../mapa.json'

// Mapa de situacion en tres niveles: Espana, provincia de Toledo y La Sagra. Al
// abrirse viaja solo desde el primero hasta el ultimo y ahi cae el marcador.
// Trazados de src/mapa.json: limites del Instituto Geografico Nacional
// (CC-BY 4.0) y paises vecinos de Natural Earth
type Vista = { x: number; y: number; w: number }

// Alto del mapa respecto a su ancho. Las vistas del json son cuadradas: se
// reparte arriba y abajo lo que sobra
const PROPORCION = 1.3
const VISTAS: Vista[] = MAPA.vistas.map(([x, y, w]) => ({ x, y: y - (w * (PROPORCION - 1)) / 2, w }))
const ULTIMA = VISTAS.length - 1
// Tiempo parado en La Sagra, o en el nivel que se pulse, antes de seguir el bucle
const DESCANSO = 7000
const siguiente = (n: number) => (n === ULTIMA ? 0 : n + 1)
const [CX, CY] = MAPA.puntos.cabanas
const PAUSA = 1100
const VIAJE = 1500

const CARRETERA = `M${MAPA.carretera.map(([x, y]) => `${x} ${y}`).join('L')}`
// Los dos coches van hacia el pueblo: uno baja de Madrid y otro sube de Toledo
const LLEGADA = 8
const DESDE_MADRID = `M${MAPA.carretera.slice(4, LLEGADA + 1).map(([x, y]) => `${x} ${y}`).join('L')}`
const DESDE_TOLEDO = `M${MAPA.carretera.slice(LLEGADA).reverse().map(([x, y]) => `${x} ${y}`).join('L')}`

const PUEBLOS: { nombre: string; x: number; y: number }[] = [
  { nombre: 'Illescas', x: 443.9, y: 488.2 },
  { nombre: 'Yuncos', x: 437.2, y: 493.6 },
  { nombre: 'Recas', x: 427.4, y: 496 },
  { nombre: 'Magán', x: 438.6, y: 503.4 },
  { nombre: 'Olías del Rey', x: 426, y: 505.6 }
]

const sinMovimiento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Coche({ ruta, color, inicio }: { ruta: string; color: string; inicio: string }) {
  return (
    <g>
      <g transform="rotate(90)">
        <rect x="-0.42" y="-0.78" width="0.84" height="1.56" rx="0.3" fill={color} stroke="#fff" strokeWidth="0.14" />
        <rect x="-0.27" y="-0.42" width="0.54" height="0.32" rx="0.08" fill="#dff1ff" />
        <rect x="-0.27" y="0.22" width="0.54" height="0.24" rx="0.08" fill="#dff1ff" />
      </g>
      <animateMotion path={ruta} dur="4.5s" begin={inicio} repeatCount="indefinite" rotate="auto" />
    </g>
  )
}

export default function MapaUbicacion() {
  const { t } = useTranslation()
  const [nivel, setNivel] = useState(() => (sinMovimiento() ? ULTIMA : 0))
  const [quieto, setQuieto] = useState(true)
  const lienzo = useRef<SVGSVGElement>(null)
  const marcador = useRef<HTMLDivElement>(null)
  const actual = useRef<Vista>(VISTAS[nivel])
  const cuadro = useRef(0)
  const espera = useRef(0)

  // El marcador va fuera del svg para que no crezca al acercar el mapa
  const pintar = useCallback((v: Vista) => {
    actual.current = v
    lienzo.current?.setAttribute('viewBox', `${v.x} ${v.y} ${v.w} ${v.w * PROPORCION}`)
    if (marcador.current) {
      marcador.current.style.left = `${((CX - v.x) / v.w) * 100}%`
      marcador.current.style.top = `${((CY - v.y) / (v.w * PROPORCION)) * 100}%`
    }
  }, [])

  const viajar = useCallback(
    (destino: number) => {
      cancelAnimationFrame(cuadro.current)
      setNivel(destino)
      const a = actual.current
      const b = VISTAS[destino]
      if (sinMovimiento() || a === b) {
        pintar(b)
        return
      }
      setQuieto(false)
      const salida = performance.now()
      const paso = (ahora: number) => {
        const p = Math.min(1, (ahora - salida) / VIAJE)
        const e = p < 0.5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2
        // Zoom constante: el ancho cambia en escala logaritmica y el encuadre lo sigue
        const w = a.w * (b.w / a.w) ** e
        const k = a.w === b.w ? e : (a.w - w) / (a.w - b.w)
        if (p < 1) {
          pintar({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, w })
          cuadro.current = requestAnimationFrame(paso)
        } else {
          pintar(b)
          setQuieto(true)
        }
      }
      cuadro.current = requestAnimationFrame(paso)
    },
    [pintar]
  )

  const seguir = useCallback(
    function avanzar(n: number) {
      viajar(n)
      espera.current = window.setTimeout(() => avanzar(siguiente(n)), VIAJE + (n === ULTIMA ? DESCANSO : PAUSA))
    },
    [viajar]
  )

  // El viaje se repite en bucle: al llegar descansa y vuelve a salir desde Espana
  useEffect(() => {
    pintar(actual.current)
    if (sinMovimiento()) return
    espera.current = window.setTimeout(() => seguir(1), PAUSA)
    return () => {
      clearTimeout(espera.current)
      cancelAnimationFrame(cuadro.current)
    }
  }, [pintar, seguir])

  // Si se pulsa un nivel, se queda en el un rato y despues sigue el bucle
  const elegir = (n: number) => {
    clearTimeout(espera.current)
    viajar(n)
    if (!sinMovimiento()) espera.current = window.setTimeout(() => seguir(siguiente(n)), VIAJE + DESCANSO)
  }

  const capa = (n: number) => ({ opacity: nivel === n ? 1 : 0, transition: 'opacity 500ms' })
  const rotulo = { fontFamily: 'var(--font-sans)', fontWeight: 700, paintOrder: 'stroke' as const }
  const halo = { stroke: '#fffdf7', strokeLinejoin: 'round' as const }
  const { madrid, toledo } = MAPA.puntos
  const [mx, my, mw, mh] = MAPA.marcoCanarias

  return (
    <div style={{ marginTop: '4cqw' }}>
      <div
        className="relative w-full overflow-hidden rounded-xl border-2 border-crema"
        style={{ aspectRatio: `1 / ${PROPORCION}` }}
        role="img"
        aria-label={t('ubicacion.mapa')}
      >
        <svg ref={lienzo} aria-hidden="true" className="absolute inset-0 h-full w-full">
          <rect x="-600" y="-600" width="2400" height="2400" fill="#a9e0ff" />
          <g strokeLinejoin="round">
            <path d={MAPA.vecinos} fill="#f3ead2" stroke="#f3ead2" strokeWidth="5" />
            <rect x={mx} y={my} width={mw} height={mh} rx="10" fill="#c9ecff" stroke="#fff" strokeWidth="4" />
            <path d={MAPA.canarias} fill="#ffe08a" stroke="#fff" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
            <path d={MAPA.espana} fill="#ffe08a" stroke="#fff" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
            <path d={MAPA.toledo} fill="#ff8fb0" stroke="#e0186c" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </g>

          <g style={{ opacity: nivel === ULTIMA ? 1 : 0, transition: 'opacity 700ms' }} strokeLinejoin="round">
            <path d={MAPA.toledo} fill="#d9f0c4" stroke="#6cb35a" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <path d={MAPA.municipios} fill="none" stroke="#8cc47a" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
            <path d={MAPA.cabanas} fill="#ffd21f" stroke="#ff7a2f" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          </g>

          <g style={{ opacity: nivel === 0 ? 0 : 1, transition: 'opacity 700ms' }} fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={CARRETERA} stroke="#1763d6" strokeWidth="7" vectorEffect="non-scaling-stroke" />
            <path d={CARRETERA} stroke="#fff" strokeWidth="1.6" strokeDasharray="6 6" vectorEffect="non-scaling-stroke" />
          </g>

          {/* Nivel 1: Espana */}
          <g style={{ ...capa(0), ...rotulo }} textAnchor="middle" fontSize="52" fill="#43203f" {...halo} strokeWidth="10">
            <text x="640" y="330">{t('ubicacion.niveles.0')}</text>
            <text x="400" y="610" fill="#c0105a">Toledo</text>
          </g>

          {/* Nivel 2: provincia */}
          <g style={{ ...capa(1), ...rotulo }} fontSize="10" fill="#43203f" {...halo} strokeWidth="2.2">
            <circle cx={madrid[0]} cy={madrid[1]} r="3" fill="var(--color-crema)" stroke="#fff" strokeWidth="1" />
            <text x={madrid[0]} y={madrid[1] - 6} textAnchor="middle">Madrid</text>
            <circle cx={toledo[0]} cy={toledo[1]} r="3" fill="var(--color-crema)" stroke="#fff" strokeWidth="1" />
            <text x={toledo[0] + 5} y={toledo[1] + 9}>Toledo</text>
          </g>

          {/* Nivel 3: La Sagra */}
          <g style={{ ...capa(2), ...rotulo }} fontSize="1.25" textAnchor="middle" fill="#3b6b2f" {...halo} strokeWidth="0.34">
            {PUEBLOS.map((p) => (
              <text key={p.nombre} x={p.x} y={p.y}>
                {p.nombre}
              </text>
            ))}
            <circle cx={toledo[0]} cy={toledo[1]} r="0.55" fill="var(--color-crema)" stroke="#fff" strokeWidth="0.2" />
            <text x={toledo[0] - 1.2} y={toledo[1] + 0.6} textAnchor="end" fontSize="1.7" fill="var(--color-crema)">Toledo</text>
            <g transform="translate(434.6 508.4)">
              <rect x="-1.5" y="-0.85" width="3" height="1.7" rx="0.4" fill="#1763d6" stroke="#fff" strokeWidth="0.18" />
              <text y="0.42" fontSize="1.15" fill="#fff" stroke="none">A-42</text>
            </g>
          </g>
          {nivel === ULTIMA && quieto && !sinMovimiento() && (
            <g>
              <Coche ruta={DESDE_MADRID} color="#e0186c" inicio="0s" />
              <Coche ruta={DESDE_TOLEDO} color="#ff7a2f" inicio="-2.2s" />
            </g>
          )}
        </svg>

        <div ref={marcador} aria-hidden="true" className="pointer-events-none absolute h-0 w-0">
          <span className="onda" />
          <div key={quieto && nivel === ULTIMA ? 'fijo' : 'viaje'} className={quieto && nivel === ULTIMA ? 'pin pin-cae' : 'pin'}>
            {nivel === ULTIMA && quieto && (
              <span
                className="absolute bottom-full left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-accent text-center font-sans font-bold text-white"
                style={{ fontSize: '5.3cqw', lineHeight: 1.2, padding: '1.2cqw 2.4cqw', marginBottom: '1cqw' }}
              >
                Cabañas de la Sagra
              </span>
            )}
            <svg viewBox="0 0 60 78" style={{ width: '12cqw', display: 'block' }}>
              <path d="M30 76C14 54 4 44 4 29A26 26 0 0 1 56 29C56 44 46 54 30 76Z" fill="#e0186c" stroke="#fff" strokeWidth="4" />
              <path d="M30 45C12 31 18 16 30 24C42 16 48 31 30 45Z" fill="#fff" />
            </svg>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3" style={{ gap: '2cqw', marginTop: '3cqw' }}>
        {VISTAS.map((_, n) => (
          <button
            key={n}
            type="button"
            aria-pressed={n === nivel}
            onClick={() => elegir(n)}
            className={[
              'cursor-pointer rounded-lg border-2 border-crema text-center font-sans font-bold',
              n === nivel ? 'bg-logo text-white' : 'bg-fondo text-ink'
            ].join(' ')}
            style={{ fontSize: '5.6cqw', lineHeight: 1.2, padding: '2cqw 0' }}
          >
            {t(`ubicacion.niveles.${n}`)}
          </button>
        ))}
      </div>
      <p className="text-right text-muted" style={{ fontSize: '3.4cqw', lineHeight: 1.3, marginTop: '1.6cqw' }}>
        {t('ubicacion.fuente')}
      </p>
    </div>
  )
}
