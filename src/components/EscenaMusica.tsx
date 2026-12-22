// UBICACION: src/components/EscenaMusica.tsx
import { useTranslation } from 'react-i18next'

const BARRAS = ['#ff4f8b', '#ffb700', '#19b5a5', '#ff7a2f', '#4aa8ff', '#ff4f8b', '#ffb700', '#19b5a5', '#ff7a2f', '#4aa8ff', '#ff4f8b', '#ffb700']
const NOTAS = [
  { x: 74, color: '#ffd21f', retraso: '0s' },
  { x: 128, color: '#ff8fb0', retraso: '-1.7s' },
  { x: 274, color: '#8fe3d8', retraso: '-0.9s' },
  { x: 330, color: '#fff', retraso: '-2.6s' }
]

// Plato con su disco girando
function Plato({ x, color }: { x: number; color: string }) {
  return (
    <g transform={`translate(${x} 226)`}>
      <rect x="-42" y="-23" width="84" height="46" rx="7" fill="#5b3a8f" />
      <g transform="scale(1 0.55)">
        <g className="disco">
          <circle r="36" fill="#1a1226" />
          <circle r="29" fill="none" stroke="#4a3d63" strokeWidth="1.5" />
          <circle r="22" fill="none" stroke="#4a3d63" strokeWidth="1.5" />
          <path d="M0-34A34 34 0 0 1 24-24L9-9A13 13 0 0 0 0-13Z" fill="#fff" opacity="0.22" />
          <circle r="13" fill={color} />
          <path d="M-8-3H4" stroke="#fff" strokeWidth="3" />
          <circle r="2.5" fill="#fff" />
        </g>
      </g>
      <path d="M36-18L24 2" stroke="#d9d3e6" strokeWidth="3.5" strokeLinecap="round" />
    </g>
  )
}

function Altavoz({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <rect x="-30" y="118" width="60" height="152" rx="8" fill="#241a3a" />
      {[
        [152, 15],
        [212, 23]
      ].map(([y, r]) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <g className="bombeo">
            <circle r={r} fill="#4a3d63" />
            <circle r={r * 0.68} fill="#8d7aa8" />
            <circle r={r * 0.32} fill="#241a3a" />
          </g>
        </g>
      ))}
    </g>
  )
}

// El DJ del equipo pinchando: giran los discos, suben y bajan las luces y salen notas
export default function EscenaMusica() {
  const { t } = useTranslation()

  return (
    <svg
      viewBox="0 0 400 290"
      role="img"
      aria-label={t('musica.dj')}
      className="block w-full rounded-xl"
      style={{ marginBottom: '5cqw' }}
    >
      <defs>
        <linearGradient id="musica-noche" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3c1a86" />
          <stop offset="1" stopColor="#c02a8a" />
        </linearGradient>
      </defs>
      <rect width="400" height="290" fill="url(#musica-noche)" />
      {[70, 200, 330].map((x, i) => (
        <g key={x} transform={`translate(${x} -10)`}>
          <path className="foco" style={{ animationDelay: `${i * -1.5}s` }} d="M0 0L-38 330H38Z" fill={['#4aa8ff', '#ffd21f', '#19b5a5'][i]} opacity="0.26" />
        </g>
      ))}

      {/* Luces que siguen el ritmo */}
      {BARRAS.map((color, i) => (
        <rect
          key={i}
          className="barra-ritmo"
          style={{ animationDelay: `${((i * 5) % 7) * -0.17}s`, animationDuration: `${0.75 + (i % 4) * 0.13}s` }}
          x={84 + i * 19.5}
          y="80"
          width="13"
          height="124"
          rx="4"
          fill={color}
          opacity="0.8"
        />
      ))}

      {/* DJ */}
      <g className="baila">
        <path d="M158 212Q158 158 200 158T242 212Z" fill="#ffb700" />
        <path d="M187 146H213V164Q200 176 187 164Z" fill="#8a4f2c" />
        <path d="M166 178L128 212" stroke="#a9683f" strokeWidth="15" strokeLinecap="round" />
        <path d="M234 178L262 128" stroke="#a9683f" strokeWidth="15" strokeLinecap="round" />
        <path d="M234 178L247 155" stroke="#ffb700" strokeWidth="19" strokeLinecap="round" />
        <path d="M166 178L148 194" stroke="#ffb700" strokeWidth="19" strokeLinecap="round" />
        <path d="M262 128L255 108M262 128L264 106M262 128L273 110" stroke="#a9683f" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="200" cy="124" r="30" fill="#a9683f" />
        <path d="M169 122Q166 88 200 88T231 122Q222 106 200 106T169 122Z" fill="#2a1420" />
        <path d="M168 122Q166 82 200 82T232 122" fill="none" stroke="#19b5a5" strokeWidth="6" />
        <rect x="160" y="113" width="14" height="25" rx="7" fill="#0a7f73" />
        <rect x="226" y="113" width="14" height="25" rx="7" fill="#0a7f73" />
        <rect x="178" y="115" width="19" height="13" rx="6" fill="#43203f" />
        <rect x="203" y="115" width="19" height="13" rx="6" fill="#43203f" />
        <path d="M196 120H204" stroke="#43203f" strokeWidth="3" />
        <path d="M181 118l6 0M206 118l6 0" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />
        <path d="M188 136H212Q210 149 200 149T188 136Z" fill="#fff" />
      </g>

      <Altavoz x={42} />
      <Altavoz x={358} />

      {/* Mesa de mezclas */}
      <path d="M78 204H322L334 290H66Z" fill="#2b1f4d" />
      <path d="M78 204H322L324 216H76Z" fill="#43307a" />
      <Plato x={132} color="#ff4f8b" />
      <Plato x={268} color="#19b5a5" />
      {[188, 200, 212].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 212V240`} stroke="#8d7aa8" strokeWidth="2.5" strokeLinecap="round" />
          <rect className="deslizador" style={{ animationDelay: `${i * -0.6}s` }} x={x - 5} y="222" width="10" height="6" rx="2" fill="#ffd21f" />
        </g>
      ))}
      <path className="latido" d="M200 281C184 270 187 258 194 258 198 258 200 261 200 264 200 261 202 258 206 258 213 258 216 270 200 281Z" fill="#ff4f8b" />

      {NOTAS.map(({ x, color, retraso }) => (
        <g key={x} transform={`translate(${x} 128)`}>
          <g className="nota-sube" style={{ animationDelay: retraso }} fill={color}>
            <ellipse cx="-10" cy="13" rx="8" ry="6" transform="rotate(-20 -10 13)" />
            <ellipse cx="13" cy="9" rx="8" ry="6" transform="rotate(-20 13 9)" />
            <path d="M-6 12V-14L21-19V8H17V-9L-2-5.5V12Z" />
          </g>
        </g>
      ))}
    </svg>
  )
}
