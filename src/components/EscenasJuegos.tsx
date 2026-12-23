// UBICACION: src/components/EscenasJuegos.tsx
import type { CSSProperties, ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Persona } from './EscenaAforo'

const VERDE = '#1f9d55'
const ROJO = '#e01f45'

// Marco comun de los juegos: el fondo, el suelo y el ciclo que comparten sus dos fases.
// En la primera se juega; en la segunda, "fase-b", se ve lo que pasa al final
function Marco({ clave, pared, suelo, ciclo, children }: { clave: string; pared: [string, string]; suelo: string; ciclo: number; children: ReactNode }) {
  const { t } = useTranslation()

  return (
    <svg
      viewBox="0 0 400 260"
      role="img"
      aria-label={t(`musica.${clave}`)}
      className="block w-full rounded-xl"
      style={{ '--ciclo': `${ciclo}s` } as CSSProperties}
    >
      <defs>
        <linearGradient id={`juego-${clave}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={pared[0]} />
          <stop offset="1" stopColor={pared[1]} />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill={`url(#juego-${clave})`} />
      <path d="M0 196H400V260H0Z" fill={suelo} />
      {children}
    </svg>
  )
}

function Jugador({ x, y, escala, mujer, orden, gesto, retraso = 0 }: { x: number; y: number; escala: number; mujer: boolean; orden: number; gesto?: string; retraso?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      <ellipse cy="1" rx="16" ry="3.5" fill="#1d0f45" opacity="0.25" />
      <g className={gesto} style={{ animationDelay: `${retraso}s` }}>
        <Persona mujer={mujer} orden={orden} />
      </g>
    </g>
  )
}

function Nota({ x, y, color, retraso }: { x: number; y: number; color: string; retraso: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="flota" style={{ animationDelay: `${retraso}s` }} fill={color}>
        <ellipse cx="-10" cy="13" rx="8" ry="6" transform="rotate(-20 -10 13)" />
        <ellipse cx="13" cy="9" rx="8" ry="6" transform="rotate(-20 13 9)" />
        <path d="M-6 12V-14L21-19V8H17V-9L-2-5.5V12Z" />
      </g>
    </g>
  )
}

function Bocadillo({ x, y, ancho = 62, alto = 46, pico = 0, borde = '#43203f', children }: { x: number; y: number; ancho?: number; alto?: number; pico?: number; borde?: string; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${pico - 8} ${alto / 2 - 3}L${pico} ${alto / 2 + 14}L${pico + 8} ${alto / 2 - 3}`} fill="#fff" stroke={borde} strokeWidth="3" strokeLinejoin="round" />
      <rect x={-ancho / 2} y={-alto / 2} width={ancho} height={alto} rx="13" fill="#fff" stroke={borde} strokeWidth="3" />
      <path d={`M${pico - 6.5} ${alto / 2 - 1.5}H${pico + 6.5}`} stroke="#fff" strokeWidth="4" />
      {children}
    </g>
  )
}

function Bien({ x, y, r = 12 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={VERDE} stroke="#fff" strokeWidth="2.5" />
      <path d={`M${-r * 0.45} 0L${-r * 0.1} ${r * 0.38}L${r * 0.5} ${-r * 0.36}`} fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

function Duda() {
  return (
    <>
      <path d="M-8 -7Q-8 -15 0 -15Q9 -15 9 -7Q9 -1 0 2V7" fill="none" stroke="#7a28c9" strokeWidth="5" strokeLinecap="round" />
      <circle cy="15" r="3.2" fill="#7a28c9" />
    </>
  )
}

// La musica se para: el simbolo de pausa
function Pausa({ x, y }: { x: number; y: number }) {
  return (
    <g className="fase-b" transform={`translate(${x} ${y})`}>
      <circle r="24" fill={ROJO} stroke="#fff" strokeWidth="4" />
      <path d="M-7 -9V9M7 -9V9" stroke="#fff" strokeWidth="6.5" strokeLinecap="round" />
    </g>
  )
}

// Lo que cuenta cada persona al presentarse: de donde viene, que le gusta y con quien vive
const PRESENTACIONES = [
  {
    mujer: true,
    orden: 3,
    dibujo: (
      <>
        <path d="M0 15C-9 4 -12 0 -12 -5A12 12 0 0 1 12 -5C12 0 9 4 0 15Z" fill={ROJO} />
        <circle cy="-5" r="4.5" fill="#fff" />
      </>
    )
  },
  {
    mujer: false,
    orden: 2,
    dibujo: (
      <g transform="translate(-3 1) scale(0.8)" fill="#7a28c9">
        <ellipse cx="-10" cy="13" rx="8" ry="6" transform="rotate(-20 -10 13)" />
        <ellipse cx="13" cy="9" rx="8" ry="6" transform="rotate(-20 13 9)" />
        <path d="M-6 12V-14L21 -19V8H17V-9L-2 -5.5V12Z" />
      </g>
    )
  },
  {
    mujer: true,
    orden: 0,
    dibujo: (
      <g fill="#ff7a2f">
        <ellipse cy="7" rx="9.5" ry="7.5" />
        <ellipse cx="-12" cy="-2" rx="4" ry="5.5" transform="rotate(-24 -12 -2)" />
        <ellipse cx="-4.5" cy="-9" rx="4" ry="5.8" />
        <ellipse cx="4.5" cy="-9" rx="4" ry="5.8" />
        <ellipse cx="12" cy="-2" rx="4" ry="5.5" transform="rotate(24 12 -2)" />
      </g>
    )
  }
]

const PUBLICO = [44, 106, 168, 232, 294, 356]

// Las presentaciones: cada asistente sale al escenario, saluda por el microfono, cuenta
// algo de si mismo y deja el sitio al siguiente. El publico aplaude
export function EscenaPresentaciones() {
  const { t } = useTranslation()

  return (
    <Marco clave="presentaciones" pared={['#3a1a86', '#a04bd0']} suelo="#24104f" ciclo={10.5}>
      <path d="M200 -40L118 186H282Z" fill="#fff3a8" opacity="0.32" />
      <path d="M0 172H400V188H0Z" fill="#ffc68f" />
      <path d="M0 188H400V210H0Z" fill="#d6156a" />
      <ellipse cx="200" cy="180" rx="74" ry="7" fill="#fff3a8" opacity="0.75" />
      {Array.from({ length: 13 }, (_, i) => (
        <circle key={i} cx={20 + i * 30} cy="199" r="4.5" fill="#ffe28a" />
      ))}

      {PRESENTACIONES.map(({ mujer, orden }, i) => (
        <g key={i} className="sale-escena" style={{ animationDelay: `${i * 3.5 - 10.5}s` }}>
          <Jugador x={196} y={181} escala={1.75} mujer={mujer} orden={orden} gesto="menea-suave" />
        </g>
      ))}

      {/* Microfono de pie */}
      <path d="M232 184V112M220 184H244" stroke="#1d0f45" strokeWidth="4" strokeLinecap="round" />
      <path d="M232 112L223 101" stroke="#1d0f45" strokeWidth="7" strokeLinecap="round" />
      <circle cx="220" cy="98" r="7.5" fill="#8f97ab" stroke="#fff" strokeWidth="2" />

      {/* Telon */}
      <path d="M0 0H62Q70 100 44 188H0Z" fill="#e01f45" />
      <path d="M400 0H338Q330 100 356 188H400Z" fill="#e01f45" />
      <path d="M20 0Q26 100 14 188M42 0Q48 100 30 188M380 0Q374 100 386 188M358 0Q352 100 370 188" fill="none" stroke="#a80f30" strokeWidth="4" />
      <path d="M0 0H400V16Q375 38 350 16Q325 38 300 16Q275 38 250 16Q225 38 200 16Q175 38 150 16Q125 38 100 16Q75 38 50 16Q25 38 0 16Z" fill="#e01f45" stroke="#ffb700" strokeWidth="3" />

      {PRESENTACIONES.map(({ dibujo }, i) => (
        <g key={i} className="dice-escena" style={{ animationDelay: `${i * 3.5 - 10.5}s` }}>
          <Bocadillo x={304} y={72} ancho={152} alto={52} pico={-54}>
            <text x="-23" y="7.5" textAnchor="middle" fontSize="23" fontWeight="700" fill="#43203f">
              {t('musica.hola')}
            </text>
            <g transform="translate(49 0)">{dibujo}</g>
          </Bocadillo>
        </g>
      ))}

      {/* Publico, de espaldas */}
      {PUBLICO.map((x, i) => (
        <g key={x} transform={`translate(${x} 262)`}>
          <g className="baila" style={{ animationDelay: `${i * -0.23}s` }} fill="#6a3cc0" stroke="#6a3cc0">
            <path d="M-15 -18L-20 -39M15 -18L20 -39" strokeWidth="7" strokeLinecap="round" />
            <circle cy="-36" r="11.5" stroke="none" />
            <path d="M-19 4Q-19 -22 0 -22Q19 -22 19 4Z" stroke="none" />
          </g>
        </g>
      ))}
    </Marco>
  )
}

const SILLAS = [
  { x: 104, color: '#ff4f8b' },
  { x: 168, color: '#ffb700' },
  { x: 232, color: '#19b5a5' },
  { x: 296, color: '#4aa8ff' }
]
const RONDA = [
  { mujer: true, orden: 0 },
  { mujer: false, orden: 1 },
  { mujer: true, orden: 2 },
  { mujer: false, orden: 3 },
  { mujer: true, orden: 4 }
]

// Los que dan vueltas: cada uno se dibuja detras y delante de las sillas, y se ve en un
// sitio o en el otro segun por donde vaya
function Ronda({ delante }: { delante: boolean }) {
  return (
    <g className="fase-a">
      {RONDA.map(({ mujer, orden }, i) => {
        const estilo = { animationDelay: `${(i * -4) / RONDA.length}s` }
        return (
          <g key={orden} className={delante ? 'ronda-delante' : 'ronda-detras'} style={estilo}>
            <g className="ronda-x" style={estilo}>
              <g className="ronda-y" style={estilo}>
                <g transform="translate(200 206) scale(1.35)">
                  <g className="baila" style={{ animationDelay: `${i * -0.2}s` }}>
                    <Persona mujer={mujer} orden={orden} />
                  </g>
                </g>
              </g>
            </g>
          </g>
        )
      })}
    </g>
  )
}

// Juego de las sillas: suena la musica y dan vueltas; se para y uno se queda sin silla
export function EscenaSillas() {
  return (
    <Marco clave="sillas" pared={['#8ee0ff', '#e3f8ff']} suelo="#ffcf8a" ciclo={8}>
      <g className="fase-a">
        <Nota x={56} y={44} color="#7a28c9" retraso={0} />
        <Nota x={150} y={30} color="#ff4f8b" retraso={-0.9} />
        <Nota x={250} y={40} color="#19b5a5" retraso={-1.7} />
        <Nota x={344} y={34} color="#ff7a2f" retraso={-2.3} />
      </g>
      <Pausa x={200} y={38} />
      <Ronda delante={false} />
      {SILLAS.map(({ x, color }) => (
        <g key={x}>
          <path d={`M${x - 20} 210V152M${x + 20} 210V152`} stroke={color} strokeWidth="6" strokeLinecap="round" />
          <rect x={x - 22} y="146" width="44" height="26" rx="7" fill={color} />
          <path d={`M${x - 19} 208V236M${x + 19} 208V236`} stroke="#43203f" strokeWidth="5" strokeLinecap="round" />
          <rect x={x - 25} y="200" width="50" height="11" rx="5" fill={color} stroke="#fff" strokeWidth="1.5" />
        </g>
      ))}
      <g className="fase-b">
        {SILLAS.map(({ x }, i) => {
          const { mujer, orden } = RONDA[i]
          return (
            <g key={x} transform={`translate(${x} 216) scale(1.35)`}>
              <path d="M-5 -6V11M5 -6V11" stroke={mujer ? '#e8b088' : '#2b3a67'} strokeWidth="6" strokeLinecap="round" />
              <Persona mujer={mujer} orden={orden} />
            </g>
          )
        })}
        <Jugador x={362} y={244} escala={1.45} mujer orden={4} gesto="menea" />
        <Bocadillo x={352} y={118} ancho={50} alto={40} pico={6}>
          <path d="M0 -11V3" stroke={ROJO} strokeWidth="6" strokeLinecap="round" />
          <circle cy="12" r="3.4" fill={ROJO} />
        </Bocadillo>
      </g>
      <Ronda delante />
    </Marco>
  )
}

const BARRAS = [18, 30, 24, 36, 22, 32, 20]

// Adivina la cancion: dos equipos escuchan y uno la acierta
export function EscenaCancion() {
  const equipo = (gesto: string, lado: number) =>
    [
      { x: 38, y: 232, mujer: true, orden: 1 },
      { x: 112, y: 232, mujer: true, orden: 3 },
      { x: 75, y: 246, mujer: false, orden: 2 }
    ].map(({ x, y, mujer, orden }, i) => (
      <Jugador key={x} x={lado > 0 ? 400 - x : x} y={y} escala={1.45} mujer={lado > 0 ? !mujer : mujer} orden={lado > 0 ? orden + 1 : orden} gesto={gesto} retraso={i * -0.25} />
    ))

  return (
    <Marco clave="cancion" pared={['#ffd21f', '#fff0a8']} suelo="#ff9f62" ciclo={7}>
      <Nota x={158} y={52} color="#d6156a" retraso={0} />
      <Nota x={200} y={34} color="#1763d6" retraso={-1} />
      <Nota x={244} y={54} color="#19b5a5" retraso={-2} />

      {/* Altavoz con las barras al ritmo */}
      <path d="M158 236H242V246H158Z" fill="#43203f" />
      <rect x="152" y="94" width="96" height="144" rx="14" fill="#7a28c9" stroke="#fff" strokeWidth="3" />
      <g className="bombeo" style={{ transformOrigin: '200px 196px' }}>
        <circle cx="200" cy="196" r="30" fill="#43203f" />
        <circle cx="200" cy="196" r="20" fill="#ff4f8b" />
        <circle cx="200" cy="196" r="8" fill="#fff" />
      </g>
      <rect x="162" y="106" width="76" height="48" rx="8" fill="#2c1470" />
      {BARRAS.map((alto, i) => (
        <rect key={i} className="barra-ritmo" x={167 + i * 9.6} y={148 - alto} width="6.5" height={alto} rx="2" fill={['#ff4f8b', '#ffb700', '#19b5a5'][i % 3]} style={{ animationDelay: `${i * -0.23}s` }} />
      ))}

      {equipo('menea-suave', 1)}
      <g className="fase-a">{equipo('menea-suave', -1)}</g>
      <g className="fase-b">{equipo('baila', -1)}</g>

      <g className="fase-a">
        <Bocadillo x={75} y={100}>
          <Duda />
        </Bocadillo>
      </g>
      <Bocadillo x={325} y={100}>
        <Duda />
      </Bocadillo>
      <g className="fase-b">
        <Bocadillo x={75} y={96} ancho={78} alto={54} borde={VERDE}>
          <g transform="translate(-10 3) scale(0.85)" fill="#d6156a">
            <ellipse cx="-10" cy="13" rx="8" ry="6" transform="rotate(-20 -10 13)" />
            <ellipse cx="13" cy="9" rx="8" ry="6" transform="rotate(-20 13 9)" />
            <path d="M-6 12V-14L21-19V8H17V-9L-2-5.5V12Z" />
          </g>
          <Bien x={27} y={-16} />
        </Bocadillo>
      </g>
    </Marco>
  )
}

const ESTATUAS = [
  { x: 56, mujer: false, orden: 4, giro: -13 },
  { x: 128, mujer: true, orden: 0, giro: 11 },
  { x: 200, mujer: false, orden: 1, giro: -7 },
  { x: 272, mujer: true, orden: 3, giro: -14 },
  { x: 344, mujer: false, orden: 2, giro: 13 }
]

// Las estatuas: bailan con la musica y, cuando se para, se quedan clavados en su pose
export function EscenaEstatuas() {
  return (
    <Marco clave="estatuas" pared={['#19b5a5', '#b8f2e6']} suelo="#ffe08a" ciclo={7}>
      <g className="fase-a">
        <Nota x={56} y={48} color="#fff" retraso={0} />
        <Nota x={150} y={32} color="#ffd21f" retraso={-0.9} />
        <Nota x={250} y={42} color="#fff" retraso={-1.7} />
        <Nota x={344} y={36} color="#ffd21f" retraso={-2.3} />
        {ESTATUAS.map(({ x, mujer, orden }, i) => (
          <Jugador key={x} x={x} y={236} escala={1.75} mujer={mujer} orden={orden} gesto="menea" retraso={i * -0.33} />
        ))}
      </g>
      <Pausa x={200} y={38} />
      <g className="fase-b">
        {ESTATUAS.map(({ x, mujer, orden, giro }, i) => (
          <g key={x}>
            <path d={`M${x - 30} 228H${x + 30}L${x + 34} 250H${x - 34}Z`} fill="#e6dcef" stroke="#b9a8d6" strokeWidth="2" strokeLinejoin="round" />
            <rect x={x - 34} y="220" width="68" height="10" rx="4" fill="#fff" stroke="#b9a8d6" strokeWidth="2" />
            <g transform={`translate(${x} 221) rotate(${giro}) scale(1.7)`}>
              <Persona mujer={mujer} orden={orden} />
            </g>
            <g transform={`translate(${x + (i % 2 ? -24 : 24)} ${84 + (i % 3) * 9})`}>
              <path className="estrella-luce" style={{ animationDelay: `${i * -0.5}s` }} d="M0 -11L2.6 -2.6L11 0L2.6 2.6L0 11L-2.6 2.6L-11 0L-2.6 -2.6Z" fill="#fff" />
            </g>
          </g>
        ))}
      </g>
    </Marco>
  )
}

// Peliculas con mimica: uno actua sin hablar y su equipo acaba acertando
export function EscenaMimica() {
  return (
    <Marco clave="mimica" pared={['#2c1470', '#7a3fc0']} suelo="#4b2a96" ciclo={8}>
      <path d="M112 -30L30 226H194Z" fill="#fff3a8" opacity="0.3" />
      <ellipse cx="112" cy="226" rx="82" ry="17" fill="#ffd21f" opacity="0.8" />

      {/* Claqueta */}
      <g transform="translate(36 96)">
        <rect x="-24" y="-8" width="48" height="34" rx="4" fill="#fffdf7" />
        <path d="M-17 4H17M-17 13H6" stroke="#7a28c9" strokeWidth="3.5" strokeLinecap="round" />
        <g className="claqueta">
          <path d="M-24 -9V-19H24V-9Z" fill="#43203f" />
          <path d="M-17 -9L-11 -19H-3L-9 -9ZM-1 -9L5 -19H13L7 -9ZM15 -9L21 -19H24V-12L22 -9Z" fill="#fff" />
        </g>
      </g>

      {/* Quien actua: rema en una barca que no existe */}
      <Jugador x={112} y={222} escala={2.1} mujer={false} orden={2} gesto="menea" />
      <path className="mimo" d="M44 176Q112 200 180 176L160 218H64Z" fill="#fff" fillOpacity="0.16" stroke="#fff" strokeWidth="4" strokeDasharray="9 7" strokeLinejoin="round" />

      <Jugador x={236} y={240} escala={1.55} mujer orden={3} gesto="menea-suave" />
      <Jugador x={358} y={240} escala={1.55} mujer={false} orden={0} gesto="menea-suave" retraso={-0.7} />
      <Jugador x={297} y={252} escala={1.55} mujer orden={0} gesto="baila" />

      <g className="fase-a">
        <Bocadillo x={234} y={98}>
          <Duda />
        </Bocadillo>
        <Bocadillo x={348} y={86}>
          <Duda />
        </Bocadillo>
      </g>
      <g className="fase-b">
        <Bocadillo x={296} y={74} ancho={122} alto={86} borde={VERDE}>
          <path d="M-50 20q8 -7 16 0t16 0t16 0t16 0t16 0t16 0V32H-50Z" fill="#4aa8ff" />
          <path d="M-32 6H32L22 20H-22Z" fill={ROJO} />
          <path d="M-2 4V-30L22 2Z" fill="#ffb700" />
          <path d="M-6 4V-22L-24 2Z" fill="#ff8fc0" />
          <Bien x={54} y={-36} r={15} />
        </Bocadillo>
      </g>
    </Marco>
  )
}
