// UBICACION: src/components/EscenaMesas.tsx
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

// Reparte n cosas en circulo: devuelve el giro de cada una
const giros = (n: number) => Array.from({ length: n }, (_, i) => (i * 360) / n)

// Un plato en su sitio de la mesa. Cada cierto tiempo se acaba y llega otro lleno, y
// nunca coinciden dos: cada uno lleva su propio desfase
const PLATOS = 8
const VUELTA = 16
function Plato({ n, x, y, children }: { n: number; x: number; y: number; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="plato" style={{ animationDuration: `${VUELTA}s`, animationDelay: `${-(n * VUELTA) / PLATOS - 1}s` }}>
        {children}
      </g>
    </g>
  )
}

function Loza({ r }: { r: number }) {
  return (
    <>
      <circle cy="4" r={r} fill="#43203f" opacity="0.18" />
      <circle r={r} fill="#fff" />
      <circle r={r - 5} fill="#f1ecf5" />
    </>
  )
}

function Gamba({ giro, d }: { giro: number; d: number }) {
  return (
    <g transform={`rotate(${giro}) translate(0 ${-d}) rotate(40)`}>
      <path d="M-7 3A8 8 0 1 1 6 5" fill="none" stroke="#ff7a4f" strokeWidth="5" strokeLinecap="round" />
      <path d="M6 5l5 1M6 5l2 5" stroke="#e0402f" strokeWidth="2" strokeLinecap="round" />
    </g>
  )
}

// La mesa vista desde arriba, con la comida repartida para que cada uno se sirva
export default function EscenaMesas() {
  const { t } = useTranslation()

  return (
    <svg
      viewBox="0 0 400 330"
      role="img"
      aria-label={t('comida.mesas.dibujo')}
      className="block w-full rounded-xl"
      style={{ marginBottom: '5cqw' }}
    >
      <defs>
        <pattern id="mesas-mantel" width="40" height="40" patternUnits="userSpaceOnUse">
          <rect width="40" height="40" fill="#fff" />
          <path d="M0 0H20V40H0Z" fill="#ff7fa6" opacity="0.42" />
          <path d="M0 0H40V20H0Z" fill="#ff7fa6" opacity="0.42" />
        </pattern>
      </defs>
      <rect width="400" height="330" fill="#56b877" />
      <rect x="12" y="16" width="376" height="306" rx="20" fill="#2f7d4d" opacity="0.5" />
      <rect x="12" y="10" width="376" height="306" rx="20" fill="url(#mesas-mantel)" />
      <rect x="12" y="10" width="376" height="306" rx="20" fill="none" stroke="#d6156a" strokeWidth="5" />

      {/* Paella */}
      <Plato n={0} x={90} y={88}>
        <circle cy="5" r="56" fill="#43203f" opacity="0.18" />
        <path d="M-66 -9H66M-66 9H66" stroke="#43303f" strokeWidth="6" />
        <path d="M-66 -9V9M66 -9V9" stroke="#43303f" strokeWidth="6" strokeLinecap="round" />
        <circle r="55" fill="#43303f" />
        <circle r="48" fill="#ffb81f" />
        {giros(26).map((g, i) => (
          <circle key={g} r="1.8" fill={i % 2 ? '#ffe07a' : '#e08a00'} transform={`rotate(${g * 1.7}) translate(${10 + ((i * 17) % 34)} 0)`} />
        ))}
        {giros(6).map((g) => (
          <path key={g} d="M0 -13V-29" stroke="#e0402f" strokeWidth="5" strokeLinecap="round" transform={`rotate(${g + 12})`} />
        ))}
        {giros(9).map((g) => (
          <circle key={g} r="2.8" fill="#3f8a00" transform={`rotate(${g}) translate(20 0)`} />
        ))}
        {giros(5).map((g) => (
          <Gamba key={g} giro={g} d={34} />
        ))}
        {giros(3).map((g) => (
          <g key={g} transform={`rotate(${g + 35}) translate(0 -41)`}>
            <path d="M-9 0A9 9 0 0 1 9 0Z" fill="#ffd21f" />
            <path d="M-6 -1A6 6 0 0 1 6 -1Z" fill="#fff6b8" />
          </g>
        ))}
      </Plato>
      {[72, 94, 114].map((x, i) => (
        <path
          key={x}
          className="humo"
          style={{ animationDelay: `${i * -1.6}s` }}
          d={`M${x} 92q-9 -9 0 -18t0 -18t0 -15`}
          fill="none"
          stroke="#fff"
          strokeWidth="6"
          strokeLinecap="round"
        />
      ))}

      {/* Pizza: una porcion sale y vuelve */}
      <Plato n={3} x={216} y={76}>
        <circle cy="4" r="50" fill="#43203f" opacity="0.18" />
        <circle r="50" fill="#c98a52" />
        <circle r="46" fill="#a9683a" opacity="0.35" />
        {giros(8).map((g, i) => (
          <g key={g} transform={`rotate(${g})`}>
            <g className={i === 1 ? 'porcion' : undefined}>
              <path d="M0 -1L-16.5 -40.5A44 44 0 0 1 16.5 -40.5Z" fill="#e8a04a" />
              <path d="M0 -4L-14 -36.5A39 39 0 0 1 14 -36.5Z" fill="#ffd95a" />
              <circle cx={i % 2 ? -4 : 4} cy="-30" r="5" fill="#d8392b" />
              <circle cx={i % 2 ? 4 : -2} cy="-18" r="3.6" fill="#d8392b" />
              <path d="M-7 -23q4 -5 7 0q-4 4 -7 0Z" fill="#3f8a00" />
            </g>
          </g>
        ))}
      </Plato>

      {/* Ensalada */}
      <Plato n={6} x={326} y={84}>
        <Loza r={46} />
        <circle r="36" fill="#3f8a00" />
        {giros(9).map((g, i) => (
          <path key={g} d="M0 -8q-12 -12 0 -27q12 15 0 27Z" fill={i % 2 ? '#7ccf3a' : '#a8e05a'} transform={`rotate(${g})`} />
        ))}
        {giros(5).map((g) => (
          <g key={g} transform={`rotate(${g + 20}) translate(0 -24)`}>
            <circle r="6.5" fill="#e0402f" />
            <circle r="4" fill="#ff7a6a" />
          </g>
        ))}
        {giros(4).map((g) => (
          <circle key={g} r="3.5" fill="none" stroke="#43203f" strokeWidth="2.6" transform={`rotate(${g + 50}) translate(0 -13)`} />
        ))}
        <ellipse rx="8" ry="6.5" fill="#fff" />
        <circle r="3.8" fill="#ffb700" />
      </Plato>

      {/* Tortilla de patatas */}
      <Plato n={1} x={64} y={214}>
        <Loza r={42} />
        <path d="M0 0L30 -9A32 32 0 1 1 9 -31Z" fill="#e89a1f" />
        <path d="M0 0L26 -8A27.5 27.5 0 1 1 8 -26Z" fill="#ffc43d" />
        {giros(7).map((g) => (
          <ellipse key={g} rx="5.5" ry="3.5" fill="#e8a52a" transform={`rotate(${g * 0.72 + 62}) translate(17 0)`} />
        ))}
        <path d="M5 -5L31 -13A32 32 0 0 0 14 -31Z" fill="#ffd772" stroke="#e89a1f" strokeWidth="3" strokeLinejoin="round" transform="translate(5 -5)" />
      </Plato>

      {/* Tabla de hamburguesitas */}
      <Plato n={4} x={172} y={190}>
        <rect x="-52" y="-30" width="104" height="68" rx="12" fill="#43203f" opacity="0.18" />
        <rect x="-52" y="-34" width="104" height="68" rx="12" fill="#a9683a" />
        <rect x="-47" y="-29" width="94" height="58" rx="9" fill="#c98a52" />
        {[-30, 0, 30].flatMap((x) =>
          [-14, 14].map((y) => (
            <g key={`${x}${y}`} transform={`translate(${x} ${y})`}>
              <path d="M-13 2q3 6 6.5 2t6.5 2t6.5 -2t6.5 -2" fill="none" stroke="#7ccf3a" strokeWidth="4" strokeLinecap="round" />
              <circle r="11.5" fill="#e8963a" />
              <circle cx="-2" cy="-2" r="8" fill="#f5b25a" />
              <path d="M-5 -3l2 -1M1 -6l2 1M3 1l2 -1M-3 3l2 1" stroke="#fff3cf" strokeWidth="1.8" strokeLinecap="round" />
            </g>
          ))
        )}
      </Plato>

      {/* Tarta de fresas */}
      <Plato n={7} x={286} y={204}>
        <Loza r={50} />
        <circle r="38" fill="#ff8fb0" />
        <circle r="31" fill="#fff" />
        {giros(12).map((g) => (
          <circle key={g} r="6" fill="#ffd3e0" transform={`rotate(${g}) translate(0 -34)`} />
        ))}
        {giros(6).map((g) => (
          <g key={g} transform={`rotate(${g}) translate(0 -19)`}>
            <path d="M0 9C-9 3 -8 -6 0 -6S9 3 0 9Z" fill="#e01f45" />
            <path d="M-5 -5L0 -9L5 -5L0 -2Z" fill="#3f8a00" />
          </g>
        ))}
        <path className="latido" d="M0 9C-13 0 -10 -8 -5 -8Q-1 -8 0 -4Q1 -8 5 -8C10 -8 13 0 0 9Z" fill="#d6156a" />
      </Plato>

      {/* Sandia */}
      <Plato n={2} x={340} y={272}>
        {[-28, 0, 28].map((g) => (
          <g key={g} transform={`rotate(${g} 0 20)`}>
            <path d="M0 18L-15 -20A40 40 0 0 1 15 -20Z" fill="#2f9e4f" />
            <path d="M0 16L-12.5 -16A36 36 0 0 1 12.5 -16Z" fill="#fff" />
            <path d="M0 15L-11.5 -13A33 33 0 0 1 11.5 -13Z" fill="#ff4f5e" />
            <path d="M-4 -9v3M4 -9v3M0 -1v3" stroke="#43203f" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        ))}
      </Plato>

      {/* Patatas y brochetas de fruta */}
      <Plato n={5} x={190} y={276}>
        <circle cy="4" r="29" fill="#43203f" opacity="0.18" />
        <circle r="29" fill="#1763d6" />
        <circle r="24" fill="#0f4fb5" />
        {giros(11).map((g, i) => (
          <ellipse key={g} rx="9" ry="6.5" fill={i % 2 ? '#ffd95a' : '#ffc43d'} stroke="#e8a52a" transform={`rotate(${g * 1.3}) translate(${6 + ((i * 7) % 12)} 0) rotate(${i * 40})`} />
        ))}
      </Plato>
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${116 + i * 5} ${270 + i * 19}) rotate(-8)`}>
          <path d="M-34 0H36" stroke="#a9835a" strokeWidth="2.6" strokeLinecap="round" />
          {['#ff4f5e', '#ffb700', '#7ccf3a', '#7a28c9'].map((color, k) => (
            <circle key={color} cx={-22 + k * 14} r="6.8" fill={color} stroke="#fff" strokeWidth="1.4" />
          ))}
        </g>
      ))}
    </svg>
  )
}
