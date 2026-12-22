// UBICACION: src/components/PanelFiesta.tsx
import type { ReactNode } from 'react'

const COLORES = ['#ff4f8b', '#ffb700', '#19b5a5', '#ff7a2f', '#4aa8ff', '#7a28c9']
const ESTRELLA = 'M0-12L3.5-4 12-3.5 5.5 2 7.5 11 0 6-7.5 11-5.5 2-12-3.5-3.5-4Z'
const CORAZON = 'M0 12C-16 1-13-11-6-11-2-11 0-8 0-5 0-8 2-11 6-11 13-11 16 1 0 12Z'

// Bola de luces: los focos de colores giran a su alrededor y los espejos centellean
export function Bola({ r }: { r: number }) {
  const filas = [-0.72, -0.36, 0, 0.36, 0.72]
  return (
    <>
      <g className="focos-bola">
        {COLORES.map((color, i) => (
          <path key={color} d={`M0 0L${-r * 0.42} ${-r * 1.95}H${r * 0.42}Z`} fill={color} opacity="0.3" transform={`rotate(${i * 60})`} />
        ))}
      </g>
      <circle r={r} fill="#8f7bd6" />
      {filas.flatMap((v, f) => {
        const ancho = Math.sqrt(1 - v * v)
        return [-0.72, -0.24, 0.24, 0.72].map((u, c) => (
          <rect
            key={`${f}${c}`}
            className="espejo"
            // El brillo pasa de izquierda a derecha: parece que la bola da vueltas
            style={{ animationDelay: `${c * 0.3 - f * 0.12 - 3}s` }}
            x={(u - 0.19) * ancho * r}
            y={(v - 0.14) * r}
            width={0.38 * ancho * r}
            height={0.28 * r}
            rx={r * 0.05}
            fill={['#fff', '#d9ccff', '#ff9cc2', '#9fe8ff'][(f + c) % 4]}
          />
        ))
      })}
    </>
  )
}

function Globo({ color }: { color: string }) {
  return (
    <>
      <path d="M0 30q-7 9 0 18t0 18" fill="none" stroke="var(--color-muted)" strokeWidth="1.8" />
      <path d="M0 23l-5.5 9h11Z" fill={color} />
      <ellipse rx="21" ry="26.5" fill={color} />
      <ellipse cx="-7" cy="-10" rx="5" ry="8" fill="#fff" opacity="0.55" transform="rotate(20 -7 -10)" />
    </>
  )
}

// Sitio de cada cosa en un panel de 260 x 560: doce globos y, entre ellos, lo demas
const GLOBOS = [
  [30, 54], [228, 58], [92, 178], [162, 170], [32, 262], [160, 272],
  [226, 268], [92, 384], [228, 376], [34, 474], [152, 482], [228, 488]
]
const VOLADORES: { x: number; y: number; dibujo: ReactNode }[] = [
  {
    // Avion de papel
    x: 36, y: 160,
    dibujo: (
      <>
        <path d="M-46 24Q-34 34-22 16" fill="none" stroke="#8d7aa8" strokeWidth="2" strokeDasharray="4 5" strokeLinecap="round" />
        <path d="M-24 2L26-18 4 20-4 8Z" fill="#fff" stroke="#4aa8ff" strokeWidth="2" strokeLinejoin="round" />
        <path d="M26-18L-4 8-6 20 4 12Z" fill="#cfe6ff" stroke="#4aa8ff" strokeWidth="2" strokeLinejoin="round" />
      </>
    )
  },
  {
    // Cometa
    x: 226, y: 162,
    dibujo: (
      <>
        <path d="M0 30Q14 42 0 52T4 76" fill="none" stroke="#8d7aa8" strokeWidth="2" />
        <path d="M-1 46l-8-5v10ZM-1 46l8-5v10ZM2 64l-8-5v10ZM2 64l8-5v10Z" fill="#ffb700" />
        <path d="M0-32L22-4 0 30Z" fill="#19b5a5" />
        <path d="M0-32L-22-4 0 30Z" fill="#ff4f8b" />
        <path d="M-22-4H22M0-32V30" stroke="#fff" strokeWidth="2" />
      </>
    )
  },
  {
    // Farolillo
    x: 94, y: 276,
    dibujo: (
      <>
        <path d="M0-46V-26" stroke="#8d7aa8" strokeWidth="2" />
        <ellipse className="brasa" rx="33" ry="30" fill="#ffd21f" opacity="0.35" />
        <ellipse rx="24" ry="21" fill="#ff7a2f" />
        <ellipse rx="14" ry="21" fill="#ff9a4f" />
        <ellipse rx="5" ry="21" fill="#ffc27a" />
        <rect x="-9" y="-26" width="18" height="6" rx="2" fill="#43203f" />
        <rect x="-9" y="20" width="18" height="6" rx="2" fill="#43203f" />
        <path d="M-5 26V38M0 26V42M5 26V38" stroke="#d6156a" strokeWidth="2.5" strokeLinecap="round" />
      </>
    )
  },
  { x: 34, y: 370, dibujo: <path className="estrella-luce" d={ESTRELLA} transform="scale(1.9)" fill="#ffb700" /> },
  {
    // Nota musical
    x: 92, y: 494,
    dibujo: (
      <g fill="#7a28c9" transform="scale(1.15)">
        <ellipse cx="-10" cy="13" rx="8" ry="6" transform="rotate(-20 -10 13)" />
        <ellipse cx="13" cy="9" rx="8" ry="6" transform="rotate(-20 13 9)" />
        <path d="M-6 12V-14L21-19V8H17V-9L-2-5.5V12Z" />
      </g>
    )
  },
  { x: 192, y: 432, dibujo: <path d={CORAZON} transform="scale(1.35)" fill="#d6156a" /> }
]

// Hueco de la derecha en el ordenador: globos, cosas que vuelan, bolas de luces y confeti
export default function PanelFiesta() {
  return (
    <svg viewBox="0 0 260 560" className="block h-full w-full">
      {Array.from({ length: 30 }, (_, i) => (
        <g key={i} transform={`translate(${6 + ((i * 71) % 250)} 0)`}>
          <g className="confeti-panel" style={{ animationDuration: `${8 + (i % 5) * 1.3}s`, animationDelay: `${i * -1.13}s` }}>
            {i % 4 === 3 ? (
              <path d="M0-9q5 4.5 0 9t0 9" fill="none" stroke={COLORES[i % 6]} strokeWidth="3" strokeLinecap="round" />
            ) : (
              <rect x="-5" y="-3" width="10" height="6" rx="1.5" fill={COLORES[i % 6]} />
            )}
          </g>
        </g>
      ))}

      <path d="M130 0V40" stroke="#8d7aa8" strokeWidth="2.5" />
      <g transform="translate(130 76)">
        <Bola r={36} />
      </g>
      <path d="M160 330V346" stroke="#8d7aa8" strokeWidth="2" />
      <g transform="translate(160 368)">
        <Bola r={22} />
      </g>

      {VOLADORES.map(({ x, y, dibujo }, i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g className="flota flota-mas" style={{ animationDelay: `${i * -0.9}s` }}>
            {dibujo}
          </g>
        </g>
      ))}
      {GLOBOS.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g className="flota" style={{ animationDelay: `${i * -0.7}s` }}>
            <Globo color={COLORES[(i * 5 + (i > 5 ? 2 : 0)) % 6]} />
          </g>
        </g>
      ))}
    </svg>
  )
}
