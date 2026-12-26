// UBICACION: src/App.tsx
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import DatosSolteros from './components/DatosSolteros'
import EscenaAforo from './components/EscenaAforo'
import EscenaBarbacoa from './components/EscenaBarbacoa'
import EscenaCanguro from './components/EscenaCanguro'
import EscenaCarbon from './components/EscenaCarbon'
import EscenaChimenea from './components/EscenaChimenea'
import EscenaBebidas from './components/EscenaBebidas'
import EscenaBomba from './components/EscenaBomba'
import EscenaBrindis from './components/EscenaBrindis'
import EscenaMesas from './components/EscenaMesas'
import EscenaMusica from './components/EscenaMusica'
import EscenaPiscina from './components/EscenaPiscina'
import EscenaPista from './components/EscenaPista'
import MaterialesChimenea from './components/MaterialesChimenea'
import PanelFiesta from './components/PanelFiesta'
import TablaMateriales from './components/TablaMateriales'
import EscenaSolteros from './components/EscenaSolteros'
import { EscenaCancion, EscenaEstatuas, EscenaMimica, EscenaPresentaciones, EscenaSillas } from './components/EscenasJuegos'
import EscenaTransporte, { EscenaAparcamiento } from './components/EscenaTransporte'
import MapaUbicacion from './components/MapaUbicacion'
import LanguageSwitcher from './components/LanguageSwitcher'
import i18next from './i18n'
import { SLUGS, leerRuta, rutaDe, subsDe } from './rutas'
import { enlaceA } from './enlace'

// Paneles de las subrutas, de arriba abajo
// entera: la imagen se ve completa, sin recortar los bordes
type Panel = { clave: string; imagen: string; animada: string; entera?: boolean }

const PANELES: Record<string, Panel[]> = {
  'what-it-is': [
    { clave: 'p1', imagen: '/logo-gramsa.webp', animada: '/logo-animado.webp', entera: true },
    { clave: 'p2', imagen: '/para-quien.webp', animada: '/para-quien-animado.webp' },
    { clave: 'p3', imagen: '/particular.webp', animada: '/particular-animado.webp' }
  ]
}

// Secciones cuyas subrutas se listan en la columna izquierda. Las demas llegan
// a las suyas desde las zonas clicables de su escena
const CON_SUBMENU = ['events']

// Aire entre el borde derecho de la imagen y lo que se apoya en ella
const SEPARACION = 5

const OG_LOCALES: Record<string, string> = {
  es: 'es_ES',
  en: 'en_US'
}

const DOMINIO = 'https://gramsa.app'

// Unica direccion de contacto del proyecto: vive aqui y no en los diccionarios
// porque es la misma en los dos idiomas y la usa el enlace de Telegram
const TELEGRAM = '@gramsa_app'

// Galeria: cada foto es public/foto-NN.webp con su miniatura public/mini-NN.webp.
// Son quince, de la 02 a la 16
const FOTOS = Array.from({ length: 15 }, (_, i) => String(i + 2).padStart(2, '0'))

type Red = { nombre: string; url: string | null; traducir?: boolean }

// Paginas donde tambien se anuncian los eventos. Cada entrada nueva aparece
// sola en la pantalla de redes sociales, en los dos idiomas. Mientras url sea null,
// el boton abre la pantalla de en construccion; al poner la direccion, enlaza a ella
const REDES: Red[] = [
  { nombre: 'Facebook Events', url: null },
  { nombre: 'Sortons', url: null },
  { nombre: 'Wherevents', url: null },
  { nombre: 'Eventbrite', url: null },
  // El nombre de esta es un texto de la web: sale de los archivos de idioma
  { nombre: 'redes.quedadas', url: null, traducir: true }
]

// La direccion manda sobre el idioma guardado: entrar en /es/... deja la web
// en espanol. Se resuelve antes del primer render para que no haya parpadeo
const RUTA_INICIAL = leerRuta(window.location.pathname)
if (RUTA_INICIAL) void i18next.changeLanguage(RUTA_INICIAL.idioma)

function abreSubmenu(indice: number) {
  return CON_SUBMENU.includes(SLUGS.en[indice]) && subsDe(indice) !== null
}

// Objetivo, eventos y contacto se localizan por su slug ingles, no por su posicion: asi los
// botones de la portada siguen valiendo si cambia el orden del menu
const OBJETIVO = SLUGS.en.indexOf('our-aim')
const EVENTOS = SLUGS.en.indexOf('events')
const CONTACTO = SLUGS.en.indexOf('contact')
const TRANSPORTE = SLUGS.en.indexOf('transport')
const COMIDA = SLUGS.en.indexOf('food-and-drink')
const MUSICA = SLUGS.en.indexOf('music-and-activities')
// Entradas del menu que son dos palabras unidas por una «y»
const CON_NEXO = [SLUGS.en.indexOf('capacity'), SLUGS.en.indexOf('winter-and-summer'), COMIDA, MUSICA, TRANSPORTE, CONTACTO]

// Separacion del menu con el borde izquierdo de la pantalla, en movil
const MARGEN_MENU = 5
// Ancho del logo de la cabecera, en movil. El dibujo trae 5px de aire a cada lado
const ANCHO_LOGO = 78
const AIRE_LOGO = 5
// El archivo del logo trae una bandera debajo del nombre, que no se ensena en ningun sitio
const SIN_BANDERA = '[clip-path:inset(0_0_18.6%_0)]'

const INTRO_VISTA = 'intro-vista'

// La presentacion solo tiene sentido al entrar por la puerta principal: si la
// direccion apunta a otra seccion o a una subruta, o si ya se vio en esta
// sesion, se entra directo al contenido
function tocaPresentacion() {
  if (RUTA_INICIAL && (RUTA_INICIAL.indice !== 0 || RUTA_INICIAL.sub !== null)) return false
  try {
    return sessionStorage.getItem(INTRO_VISTA) !== '1'
  } catch {
    return true
  }
}

// Una seccion con submenu nunca se queda vacia: si no viene subruta, se abre la primera
const SUB_INICIAL =
  RUTA_INICIAL === null
    ? null
    : abreSubmenu(RUTA_INICIAL.indice)
      ? (RUTA_INICIAL.sub ?? 0)
      : RUTA_INICIAL.sub

// Los dos menus comparten aspecto: se saca aqui para no repetir las clases
// GRAMSA.app se escribe siempre asi, tambien dentro de textos en mayusculas
// y lo mismo «APPs», con la ese en minuscula
const CON_MINUSCULAS = /(GRAMSA\.app|APPs)/

function conMarca(texto: string) {
  // Al partir con un grupo, las posiciones impares son las palabras encontradas
  const trozos = texto.split(CON_MINUSCULAS)
  if (trozos.length === 1) return texto
  return trozos.map((trozo, i) =>
    i % 2 ? (
      <span key={i} className="normal-case">
        {trozo}
      </span>
    ) : (
      trozo
    )
  )
}

// «Comida y bebida» va en dos lineas en el movil: alli sobra la «y» del medio
function sinNexo(texto: string) {
  const [primera, nexo, ultima] = texto.split(' ')
  return (
    <>
      {primera} <span className="movil:sr-only">{nexo} </span>
      {ultima}
    </>
  )
}

// Letra de un boton del menu en el movil. Cada caracter ocupa 0,6 em: si la palabra mas
// larga no cabe en el hueco del boton, primero se junta y, si no basta, encoge lo justo
function letraQueCabe(texto: string, hueco: number) {
  const larga = Math.max(...texto.split(' ').map((palabra) => palabra.length))
  if (larga * 0.6 <= hueco) return undefined
  const junta = larga > 9 ? 0.05 : 0.07
  return { letterSpacing: `-${junta}em`, fontSize: `${Math.min(1, hueco / (larga * (0.6 - junta)))}em` }
}

function claseBoton(activo: boolean) {
  return [
    'volumen flex cursor-pointer items-center justify-center rounded-lg px-0 py-0 text-center font-mono text-[1em] font-bold uppercase leading-[1.15] tracking-normal',
    // Cada entrada conserva el alto de una fila de quince y el resto de la
    // columna queda vacio. El canto del volumen ocupa los 6px de debajo, dentro
    // de esa misma fila: asi el menu mide lo mismo y el canto queda a la vista
    'mb-[6px] flex-none basis-[calc(100%/15-6px)]',
    'pc:justify-start pc:px-3 pc:py-[5px] pc:text-left pc:text-[1.2rem] pc:tracking-[0.08em]',
    'border border-crema',
    activo
      ? 'bg-logo text-white'
      : 'bg-surface text-muted hover:bg-line hover:text-crema'
  ].join(' ')
}

function setMeta(selector: string, content: string) {
  const tag = document.head.querySelector<HTMLMetaElement>(selector)
  if (tag) tag.content = content
}

// Flecha del tirador: indica que se puede llevar arriba y abajo
function Flecha({ trazo }: { trazo: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="aspect-square w-3/5 flex-none"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={trazo} />
    </svg>
  )
}

// Boton de volver de las pantallas que se abren desde otra
function BotonVolver({ alPulsar }: { alPulsar: () => void }) {
  const { t } = useTranslation()
  return (
    <button
      type="button"
      onClick={alPulsar}
      className="volumen volver cursor-pointer whitespace-nowrap rounded-xl bg-enlace font-mono font-bold uppercase text-white"
      style={{ fontSize: '6.4cqw', letterSpacing: '0.02em', lineHeight: 1.1, padding: '2cqw 3.4cqw' }}
    >
      {`<< ${t('subs.volver')}`}
    </button>
  )
}

// Flecha de anterior o siguiente, a juego con el boton de volver
function BotonFlecha({ paso, alPulsar }: { paso: 1 | -1; alPulsar: (paso: number) => void }) {
  const { t } = useTranslation()
  return (
    <button
      type="button"
      onClick={() => alPulsar(paso)}
      aria-label={t(paso === 1 ? 'paneles.siguiente' : 'paneles.anterior')}
      className="volumen volver flex flex-none cursor-pointer items-center justify-center rounded-xl bg-enlace text-white"
      style={{ width: '11cqw', height: '11cqw' }}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        style={{ width: '7cqw' }}
        fill="none"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={paso === 1 ? 'M9 5l7 7-7 7' : 'M15 5l-7 7 7 7'} />
      </svg>
    </button>
  )
}

// Llamada a apuntarse, fija al pie de las secciones: lleva a contacto
function PieApuntarse({ alPulsar }: { alPulsar: () => void }) {
  const { t, i18n } = useTranslation()
  return (
    <div className="flex-none border-t border-line/60" style={{ padding: '3.4cqw 5cqw 4.4cqw' }}>
      <a
        {...enlaceA(rutaDe(i18n.language, CONTACTO), alPulsar)}
        className="volumen llamada block w-full cursor-pointer rounded-2xl bg-llamada text-center font-mono font-bold uppercase text-white"
        style={{ fontSize: '7.1cqw', letterSpacing: 0, lineHeight: 1.2, padding: '2.6cqw 1cqw' }}
      >
        {`${t('eventos.enlace')} >>`}
      </a>
    </div>
  )
}

// Caja con desplazamiento y barra propia. La del navegador no sirve en el movil:
// alli no se puede agarrar con el dedo, y en iPhone tampoco se puede ensanchar
const TIRADOR_MINIMO = 104

function Desplazable({ children, pie }: { children: ReactNode; pie?: ReactNode }) {
  const zona = useRef<HTMLDivElement>(null)
  const carril = useRef<HTMLDivElement>(null)
  // Distancia entre el dedo y el borde superior del tirador mientras se arrastra
  const agarre = useRef<number | null>(null)
  const hace = useRef(false)
  const [barra, setBarra] = useState({ alto: 0, arriba: 0, hace: false })

  const medir = (alCambiarTamano: boolean) => {
    const z = zona.current
    const c = carril.current
    if (!z || !c) return
    const recorrido = z.scrollHeight - z.clientHeight
    // La barra estrecha el texto y lo alarga: que haga falta se mide sin ella, o se
    // quedaria puesta en pantallas donde todo cabe
    if (alCambiarTamano) {
      c.style.display = 'none'
      hace.current = z.scrollHeight - z.clientHeight > 1
      c.style.display = ''
    }
    const largo = c.clientHeight
    const alto = Math.min(largo, Math.max(TIRADOR_MINIMO, (z.clientHeight / z.scrollHeight) * largo))
    const arriba = recorrido > 0 ? (z.scrollTop / recorrido) * (largo - alto) : 0
    setBarra({ alto, arriba, hace: hace.current })
  }

  // El contenido crece al cargar las imagenes: se observa cada bloque, no solo la caja
  useEffect(() => {
    const z = zona.current
    if (!z) return
    const tamanos = new ResizeObserver(() => medir(true))
    const observar = () => {
      tamanos.disconnect()
      tamanos.observe(z)
      Array.from(z.children).forEach((hijo) => tamanos.observe(hijo))
      medir(true)
    }
    const cambios = new MutationObserver(observar)
    cambios.observe(z, { childList: true })
    observar()
    return () => {
      tamanos.disconnect()
      cambios.disconnect()
    }
  }, [])

  const llevarA = (y: number) => {
    const z = zona.current
    const c = carril.current
    if (!z || !c || agarre.current === null) return
    const libre = c.clientHeight - barra.alto
    if (libre <= 0) return
    const arriba = y - c.getBoundingClientRect().top - agarre.current
    z.scrollTop = (arriba / libre) * (z.scrollHeight - z.clientHeight)
  }

  return (
    <div
      className="flex h-full w-full flex-col overflow-hidden rounded-2xl border-2 border-crema bg-surface"
      style={{ containerType: 'size' }}
    >
      <div className="flex min-h-0 flex-1">
        <div
          ref={zona}
          onScroll={() => medir(false)}
          tabIndex={0}
          className="sin-barra scroll-pt-[26cqw] flex h-full min-w-0 flex-1 flex-col overflow-y-auto"
        >
          {children}
        </div>
        <div
          ref={carril}
          aria-hidden="true"
          className={[
            'carril relative h-full flex-none cursor-pointer touch-none overflow-hidden',
            barra.hace ? 'w-[min(48px,15.3cqw)]' : 'w-0'
          ].join(' ')}
          onPointerDown={(e) => {
            e.preventDefault()
            e.currentTarget.setPointerCapture(e.pointerId)
            const y = e.clientY - e.currentTarget.getBoundingClientRect().top
            const enTirador = y >= barra.arriba && y <= barra.arriba + barra.alto
            // Fuera del tirador, este salta hasta quedar centrado en el dedo
            agarre.current = enTirador ? y - barra.arriba : barra.alto / 2
            if (!enTirador) llevarA(e.clientY)
          }}
          onPointerMove={(e) => llevarA(e.clientY)}
          onPointerUp={() => {
            agarre.current = null
          }}
          onPointerCancel={() => {
            agarre.current = null
          }}
        >
          <div className="guirnalda absolute inset-0" />
          <div className="guirnalda-luz absolute inset-x-0 top-0" style={{ height: barra.arriba + barra.alto / 2 }} />
          <div
            className="tirador absolute inset-x-[4px] flex flex-col items-center justify-between overflow-hidden rounded-full bg-crema py-2 text-white"
            style={{ height: barra.alto, transform: `translateY(${barra.arriba}px)` }}
          >
            <Flecha trazo="M5 15l7-7 7 7" />
            {/* Puntos blancos de flecha a flecha: la marca habitual de que se puede arrastrar */}
            <span className="puntos my-1 w-[30px] flex-1" />
            <Flecha trazo="M5 9l7 7 7-7" />
          </div>
        </div>
      </div>
      {pie}
    </div>
  )
}

// Colores de las tres zonas de la escena y de los banderines
// Color de cada boton de la portada, de arriba abajo
const BOTONES_PORTADA = ['var(--color-logo)', '#3f8a00', '#1b2a5e', 'var(--color-logo)']
const BOTONES = ['var(--color-cielo)', 'var(--color-enlace)', '#7a28c9']
const ALEGRES = ['#ff4f8b', '#ffb700', '#19b5a5', '#ff7a2f', '#4aa8ff']

// Altura de la cuerda en cada punto: dos curvas iguales, una por mitad
function alturaCuerda(x: number) {
  const segunda = x > 360
  const t = (segunda ? x - 360 : x) / 360
  const [a, b] = segunda ? [14, 12] : [12, 14]
  return (1 - t) ** 2 * a + 2 * t * (1 - t) * 62 + t ** 2 * b
}

// Guirnalda de banderines en lo alto de la escena y confeti a los lados del logo
function Banderines() {
  return (
    <g aria-hidden="true">
      <path d="M0 12 Q180 62 360 14 Q540 62 720 12" fill="none" stroke="var(--color-crema)" strokeWidth="4" />
      {Array.from({ length: 13 }, (_, i) => {
        const x = 14 + i * 54
        return (
          <path
            key={i}
            d={`M${x} ${alturaCuerda(x)} L${x + 40} ${alturaCuerda(x + 40)} L${x + 20} ${alturaCuerda(x + 20) + 46} Z`}
            fill={ALEGRES[i % ALEGRES.length]}
          />
        )
      })}
      {Array.from({ length: 24 }, (_, i) => (
        <rect
          key={i}
          x={(i % 2 ? 610 : 24) + ((i * 37) % 70)}
          y={90 + ((i * 131) % 470)}
          width="20"
          height="11"
          rx="3"
          fill={ALEGRES[i % ALEGRES.length]}
          transform={`rotate(${(i * 47) % 180} ${(i % 2 ? 620 : 34) + ((i * 37) % 70)} ${95 + ((i * 131) % 470)})`}
        />
      ))}
    </g>
  )
}

// Globos que flotan: cuatro bajo el menu del movil y dieciocho a la derecha en el
// ordenador. Los colores se repiten por orden
const GLOBOS = [
  { color: '#ff4f8b', retraso: '0s' },
  { color: '#4aa8ff', retraso: '-1.3s' },
  { color: '#ffb700', retraso: '-2.1s' },
  { color: '#19b5a5', retraso: '-0.7s' },
  { color: '#7a28c9', retraso: '-1.8s' },
  { color: '#ff7a2f', retraso: '-2.6s' }
]

function Globos({ cuantos }: { cuantos: number }) {
  return Array.from({ length: cuantos }, (_, i) => ({ ...GLOBOS[i % GLOBOS.length], i })).map(({ color, retraso, i }) => (
    <svg key={i} viewBox="0 0 60 132" className="globo absolute" style={{ animationDelay: `calc(${retraso} - ${i * 0.35}s)` }}>
      <path d="M30 74 q-9 12 0 23 t0 23" fill="none" stroke="var(--color-muted)" strokeWidth="2" />
      <path d="M30 66l-7 11h14Z" fill={color} />
      <ellipse cx="30" cy="36" rx="26" ry="33" fill={color} />
      <ellipse cx="21" cy="23" rx="6" ry="10" fill="#fff" opacity="0.55" transform="rotate(20 21 23)" />
    </svg>
  ))
}

// «Reserva aquí tu plaza gratuita» del aviso, que lleva a contacto
function EnlaceReserva({ alContactar }: { alContactar: () => void }) {
  const { t, i18n } = useTranslation()

  return (
    <a {...enlaceA(rutaDe(i18n.language, CONTACTO), alContactar)} className="font-bold underline">
      {t('aviso.reserva')}
    </a>
  )
}

// Imagen con version animada: empieza la fija y, en cuanto la animada esta descargada,
// la releva en el mismo sitio, sin cortar el movimiento que lleve. Con las animaciones
// desactivadas en el dispositivo se queda la fija
function useAnimada(fija: string, animada?: string) {
  const [lista, setLista] = useState<string | null>(null)

  useEffect(() => {
    if (!animada || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let vigente = true
    const imagen = new Image()
    imagen.src = animada
    imagen.decode().then(
      () => vigente && setLista(animada),
      // Si no se puede descargar, se queda la fija
      () => undefined
    )
    return () => {
      vigente = false
    }
  }, [animada])

  return animada && lista === animada ? animada : fija
}

// De donde sale el nombre: todo en mayusculas, con las siglas mas grandes y del color
// del logo, y el resto mas pequeno y mas claro. Una mayuscula suelta, como las de la
// version en ingles, es grande pero clara. Vale para la presentacion, que es HTML, y
// para la portada, que es un dibujo
function Siglas({ dibujo = false }: { dibujo?: boolean }) {
  const { t } = useTranslation()
  const Trozo = dibujo ? 'tspan' : 'span'

  return t('hero.siglas')
    .split(/([A-Z]+)/)
    .map((trozo, i) => (
      <Trozo
        key={i}
        className={trozo.length > 1 && i % 2 ? 'font-extrabold' : 'uppercase'}
        style={{ color: trozo.length > 1 && i % 2 ? '#e0186b' : '#ec5490', fill: 'currentColor', fontSize: i % 2 ? undefined : '0.78em' }}
      >
        {trozo}
      </Trozo>
    ))
}

// Logo de inicio: los batidos brindan y el corazon late. Pesa mas que el fijo, asi
// que se ve el fijo hasta que el animado esta descargado. Con las animaciones
// desactivadas en el dispositivo se queda el fijo
function LogoAnimado({ y, lado }: { y: number; lado: number }) {
  const [listo, setListo] = useState(false)
  const [quieto] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  return (
    <>
      {!listo && <image x="0" y={y} width={lado} height={lado} href="/logo-gramsa.webp" className={SIN_BANDERA} />}
      {!quieto && (
        <foreignObject x="0" y={y} width={lado} height={lado}>
          <img
            src="/logo-animado.webp"
            alt=""
            onLoad={() => setListo(true)}
            className={`block h-full w-full ${SIN_BANDERA}`}
            style={{ visibility: listo ? 'visible' : 'hidden' }}
          />
        </foreignObject>
      )}
    </>
  )
}

// Titulo de una pantalla o de un apartado: el aspecto esta en index.css
function Titulo({ margen, children }: { margen: string; children: ReactNode }) {
  return (
    <h2 className="titulo" style={{ margin: margen }}>
      <span>{children}</span>
    </h2>
  )
}

// Titulo que se queda arriba mientras se desliza su pantalla. Si la pantalla tiene
// varios, cada uno manda en su apartado y el siguiente lo empuja al llegar. «suelto»
// es para el que no va dentro de una caja con margenes
function TituloFijo({ debajo = '4cqw', suelto = false, children }: { debajo?: string; suelto?: boolean; children: ReactNode }) {
  return (
    <div
      className="titulo-fijo sticky top-0 z-10 shrink-0 bg-surface"
      style={{ margin: suelto ? '3cqw 0 0' : '-3cqw -6cqw 0', padding: `3cqw 6cqw ${debajo}` }}
    >
      <Titulo margen="0">{children}</Titulo>
    </div>
  )
}

// Una idea por linea, con su estrella delante. La segunda linea de cada una se alinea
// con el texto y no con la estrella
function Punto({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-[0.45em]">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="vineta">
        <path fill="currentColor" d="M12 1.5l3.2 6.9 7.5.9-5.5 5.2 1.4 7.4L12 18.2 5.4 21.9l1.4-7.4L1.3 9.3l7.5-.9Z" />
      </svg>
      <span className="min-w-0">{children}</span>
    </li>
  )
}

// El nombre completo del grupo, dentro de una frase, se escribe como en el logo
function ConSiglas({ texto }: { texto: string }) {
  const { t } = useTranslation()
  const [antes, despues] = texto.split(t('hero.siglas'))
  if (despues === undefined) return texto

  return (
    <>
      {antes}
      <span className="font-display font-bold">
        <Siglas />
      </span>
      {despues}
    </>
  )
}

// Texto de los diccionarios: si cuenta varias cosas, viene partido en lineas y se
// pinta como lista; si no, tal cual
function Lineas({ texto }: { texto: string }) {
  const lineas = texto.split('\n')
  if (lineas.length === 1) return texto
  return (
    <ul className="flex flex-col gap-[0.25em]">
      {lineas.map((linea) => (
        <Punto key={linea}>
          <ConSiglas texto={linea} />
        </Punto>
      ))}
    </ul>
  )
}

// Escena de INTRODUCCION: todo dibujado en codigo salvo el logo, que se trae
// del archivo. Las zonas de abajo llevan cada una a su propia subruta
function EscenaIntroduccion({
  titulo,
  etiquetas,
  enlaces,
  aviso,
  alPulsar,
  alContactar
}: {
  titulo: string
  aviso: { titulo: string; edad: string; texto: string; plazo: string }
  etiquetas: string[]
  // Direccion de la pagina a la que lleva cada etiqueta
  enlaces: string[]
  alPulsar: (sub: number) => void
  alContactar: () => void
}) {
  const ALTO = 128
  const HUECO = 12
  const CANTO = 16
  const LOGO_Y = 42
  const LOGO_LADO = 720
  // El dibujo del logo acaba 80 unidades antes que su caja: la primera zona
  // aprovecha casi todo ese aire, para que el aviso de abajo quepa con una idea por linea
  const PRIMERA = LOGO_Y + LOGO_LADO - 74

  return (
    <svg
      viewBox="0 0 720 1606"
      role="group"
      aria-label={titulo}
      className="h-full w-full rounded-2xl border-2 border-crema bg-surface"
    >
      <rect width="720" height="1606" fill="var(--color-surface)" />
      <defs>
        <linearGradient id="brillo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.38" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0.06" />
          <stop offset="1" stopColor="#000" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <Banderines />

      <LogoAnimado y={LOGO_Y} lado={LOGO_LADO} />
      <text x="360" y={LOGO_Y + 627} textAnchor="middle" fontSize="34" className="font-display font-bold">
        <Siglas dibujo />
      </text>

      {etiquetas.map((texto, i) => (
        <a
          key={texto}
          {...enlaceA(enlaces[i], () => alPulsar(i))}
          aria-label={texto}
          className={
            i === etiquetas.length - 1 ? 'llamada-svg group cursor-pointer' : 'group cursor-pointer'
          }
        >
          {/* Canto: la misma forma, mas oscura y un poco mas abajo */}
          <rect
            x="30"
            y={PRIMERA + i * (ALTO + HUECO) + CANTO}
            width="660"
            height={ALTO - 8}
            rx="34"
            className="canto"
            fill={BOTONES_PORTADA[i % BOTONES_PORTADA.length]}
          />
          <g className="cara">
            <rect
              x="30"
              y={PRIMERA + i * (ALTO + HUECO)}
              width="660"
              height={ALTO - 8}
              rx="34"
              fill={BOTONES_PORTADA[i % BOTONES_PORTADA.length]}
            />
            <rect
              x="30"
              y={PRIMERA + i * (ALTO + HUECO)}
              width="660"
              height={ALTO - 8}
              rx="34"
              fill="url(#brillo)"
            />
            <foreignObject x="30" y={PRIMERA + i * (ALTO + HUECO)} width="660" height={ALTO - 8}>
              <div className="flex h-full w-full items-center justify-center px-4 text-center font-mono text-[46px] font-medium uppercase leading-tight tracking-normal text-white">
                <span>{conMarca(texto)}</span>
              </div>
            </foreignObject>
          </g>
        </a>
      ))}

      <foreignObject x="30" y={PRIMERA + etiquetas.length * (ALTO + HUECO)} width="660" height="354">
        <div className="font-sans text-[35px] leading-[1.14]">
          <TablaAviso
            titulo={aviso.titulo}
            edad={aviso.edad}
            lista={aviso.texto}
            reserva={
              <>
                <EnlaceReserva alContactar={alContactar} /> {aviso.plazo}
              </>
            }
          />
        </div>
      </foreignObject>
    </svg>
  )
}

// Las tres condiciones de los eventos privados en una tabla, cada una con su dibujo.
// Se mide en em para servir igual en la portada y en las demas pantallas
function TablaAviso({ titulo, edad, lista, reserva }: { titulo: string; edad: string; lista: string; reserva: ReactNode }) {
  const filas = [
    {
      clave: 'edad',
      fondo: 'var(--color-aviso)',
      texto: <strong>{edad}</strong>,
      dibujo: (
        <>
          <circle cx="20" cy="20" r="17" fill="#fff" stroke="#c8321f" strokeWidth="5" />
          <text x="20" y="26" textAnchor="middle" fontSize="16.5" fontWeight="800" letterSpacing="-0.8" fill="currentColor">
            +18
          </text>
        </>
      )
    },
    {
      clave: 'lista',
      fondo: '#ffd563',
      texto: <strong>{lista}</strong>,
      dibujo: (
        <>
          <rect x="6" y="5" width="28" height="33" rx="4" fill="#fff" stroke="currentColor" strokeWidth="2.6" />
          <rect x="13" y="1.5" width="14" height="7" rx="2.5" fill="currentColor" />
          <path d="M11 17l2.5 2.5 4-4.5M11 28l2.5 2.5 4-4.5" fill="none" stroke="#0a7f73" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21.5 18H29M21.5 29H29" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
        </>
      )
    },
    {
      clave: 'reserva',
      fondo: 'var(--color-aviso)',
      texto: reserva,
      dibujo: (
        <>
          <rect x="4" y="7" width="32" height="30" rx="5" fill="#fff" stroke="currentColor" strokeWidth="2.6" />
          <path d="M4 16V12Q4 7 9 7H31Q36 7 36 12V16Z" fill="#d6156a" stroke="currentColor" strokeWidth="2.6" />
          <path d="M12 3V10M28 3V10" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M13 26l5 5 9-9.5" fill="none" stroke="#0a7f73" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )
    }
  ]

  return (
    <div className="overflow-hidden rounded-[0.7em] border-[0.09em] border-aviso-letra">
      <table className="w-full border-collapse text-left text-aviso-letra">
        <thead>
          <tr className="bg-aviso-letra text-aviso">
            <th scope="colgroup" colSpan={2} className="px-[0.5em] py-[0.12em] text-center font-bold uppercase">
              {titulo}
            </th>
          </tr>
        </thead>
        <tbody>
          {filas.map(({ clave, fondo, texto, dibujo }) => (
            <tr key={clave} className="border-aviso-letra not-first:border-t-[0.06em]" style={{ background: fondo }}>
              <td className="w-[2.2em] py-[0.12em] pl-[0.35em] align-middle">
                <svg viewBox="0 0 40 40" aria-hidden="true" className="block w-[1.75em]">
                  {dibujo}
                </svg>
              </td>
              <td className="px-[0.35em] py-[0.16em] align-middle">{texto}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Aviso de evento privado: solo se entra estando en la lista. En contacto no se
// pasa alContactar, porque el enlace llevaria a la pantalla en la que ya se esta, y la
// letra es algo menor para que el boton de Telegram se vea sin deslizar
function Aviso({ alContactar }: { alContactar?: () => void }) {
  const { t } = useTranslation()
  // En contacto va mas junto: alli todo tiene que caber sin deslizar
  const junto = !alContactar
  return (
    <div style={{ marginBottom: junto ? '2.6cqw' : '4cqw', fontSize: alContactar ? '6.3cqw' : '5.7cqw', lineHeight: junto ? 1.21 : 1.35 }}>
      <TablaAviso
        titulo={t('aviso.titulo')}
        edad={t('aviso.edad')}
        lista={t('aviso.texto')}
        reserva={
          <>
            {alContactar ? <EnlaceReserva alContactar={alContactar} /> : <u className="font-bold">{t('aviso.reserva')}</u>}{' '}
            {t('aviso.plazo')}
          </>
        }
      />
    </div>
  )
}

// Pantalla de una subruta: sus paneles, uno debajo de otro, cada uno con su imagen y su
// texto. Se recorre con la barra vertical, como el resto de secciones
function PantallaPaneles({
  ruta,
  paneles,
  alContactar
}: {
  ruta: string
  paneles: Panel[]
  alContactar: () => void
}) {
  const { t } = useTranslation()

  return (
    <Desplazable pie={<PieApuntarse alPulsar={alContactar} />}>
      <div className="flex flex-col" style={{ gap: '8cqw', padding: '6cqw' }}>
        {paneles.map((panel) => {
          const base = `paneles.${ruta}.${panel.clave}`
          return (
            <section key={panel.clave}>
              <TituloFijo>{conMarca(t(`${base}.titulo`))}</TituloFijo>
              <ImagenConAro
                src={panel.imagen}
                animada={panel.animada}
                alt={t(`${base}.titulo`)}
                claseCaja={[
                  'relative w-full overflow-hidden rounded-xl',
                  panel.entera ? 'aspect-[25/22] bg-fondo' : 'aspect-[4/3]'
                ].join(' ')}
                // El logo va sin la bandera: la caja se queda con lo que mide el resto
                claseImg={panel.entera ? `h-auto w-full translate-y-[1.5%] ${SIN_BANDERA}` : undefined}
              />
              <div className="text-ink" style={{ fontSize: '7.4cqw', lineHeight: 1.5, marginTop: '4cqw' }}>
                <Lineas texto={t(`${base}.texto`)} />
              </div>
            </section>
          )
        })}
      </div>
    </Desplazable>
  )
}

// Las imagenes animadas pesan mas que las fijas: solo se descargan cuando la imagen
// esta a punto de verse
function useCerca() {
  const imagen = useRef<HTMLImageElement>(null)
  const [cerca, setCerca] = useState(false)

  useEffect(() => {
    if (!imagen.current) return
    const vigia = new IntersectionObserver(
      (vistas) => {
        if (vistas.some((v) => v.isIntersecting)) {
          setCerca(true)
          vigia.disconnect()
        }
      },
      // Una caja con barra propia recorta el margen, por eso se mide respecto a ella
      { root: imagen.current.closest('.sin-barra'), rootMargin: '400px 0px' }
    )
    vigia.observe(imagen.current)
    return () => vigia.disconnect()
  }, [])

  return { imagen, cerca }
}

// Dibujo animado de un apartado
function DibujoAnimado({ nombre, alt, margen }: { nombre: string; alt: string; margen?: string }) {
  const { imagen, cerca } = useCerca()
  const src = useAnimada(`/${nombre}.webp`, cerca ? `/${nombre}-animado.webp` : undefined)

  return (
    <img
      ref={imagen}
      src={src}
      alt={alt}
      width={1200}
      height={800}
      className="aspect-[3/2] w-full rounded-xl object-cover"
      style={{ marginTop: margen }}
    />
  )
}

// Imagen con aro de carga: el aro gira hasta que el navegador termina de
// descargarla y entonces se retira. Sin esto, el hueco queda en negro
function ImagenConAro({
  src,
  animada,
  alt,
  claseCaja,
  claseImg = 'h-full w-full object-cover',
  alCargar
}: {
  src: string
  animada?: string
  alt: string
  claseCaja: string
  claseImg?: string
  alCargar?: (src: string) => void
}) {
  // Se guarda QUE imagen termino de cargar, no un simple si o no: al pasar de
  // panel cambia el src y el aro vuelve solo, sin desmontar el componente
  const [cargadaSrc, setCargadaSrc] = useState<string | null>(null)
  const cargada = cargadaSrc === src
  const { imagen, cerca } = useCerca()
  const visible = useAnimada(src, cerca ? animada : undefined)

  // Tambien se avisa en el error: si una imagen no llega, el texto no puede
  // quedarse escondido para siempre
  const marcar = () => {
    setCargadaSrc(src)
    alCargar?.(src)
  }

  return (
    <div className={claseCaja}>
      {!cargada && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="aro" aria-hidden="true" />
        </div>
      )}
      <img
        ref={imagen}
        src={visible}
        alt={alt}
        width={900}
        height={900}
        className={claseImg}
        onLoad={() => marcar()}
        onError={() => marcar()}
      />
    </div>
  )
}

// Un dato de Telegram dentro de su tabla: la etiqueta de cabecera y, debajo, el valor
// con su boton de copiar al lado
function DatoTelegram({ etiqueta, valor, fondo }: { etiqueta: string; valor: string; fondo: string }) {
  const { t } = useTranslation()
  const [copiado, setCopiado] = useState(false)

  const copiar = () => {
    if (!navigator.clipboard) return
    void navigator.clipboard.writeText(valor).then(() => {
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2000)
    })
  }

  return (
    <>
      <tr className="border-crema bg-logo text-white not-first:border-t-2">
        <th scope="rowgroup" colSpan={2} className="text-left font-bold" style={{ fontSize: '5.2cqw', lineHeight: 1.3, padding: '0.6cqw 3cqw' }}>
          {etiqueta}
        </th>
      </tr>
      <tr style={{ background: fondo }}>
        <td className="break-all font-mono font-medium text-crema" style={{ fontSize: '4.7cqw', lineHeight: 1.25, padding: '1cqw 0 1cqw 3cqw' }}>
          {valor}
        </td>
        <td style={{ width: '26cqw', padding: '1cqw 2cqw 1.6cqw' }}>
          <button
            type="button"
            onClick={copiar}
            aria-label={`${t('contacto.copiar')} ${valor}`}
            className="volumen volver block w-full cursor-pointer rounded-lg bg-enlace font-mono font-bold uppercase text-white"
            style={{ fontSize: '4.7cqw', lineHeight: 1.1, padding: '1.8cqw 1cqw' }}
          >
            {copiado ? t('contacto.copiado') : t('contacto.copiar')}
          </button>
        </td>
      </tr>
    </>
  )
}

// Cartel que se mueve: no se pulsa, senala al boton que tiene encima
function Cartel({ texto, junto = false }: { texto: string; junto?: boolean }) {
  return (
    <div className="cartel flex flex-col items-center" style={{ marginTop: junto ? '2cqw' : '3cqw' }}>
      <svg viewBox="0 0 80 44" aria-hidden="true" style={{ width: junto ? '16cqw' : '21cqw' }}>
        <path d="M40 2 76 32H54v14H26V32H4Z" fill="#ffb700" />
      </svg>
      <p
        className="whitespace-nowrap rounded-md text-center font-sans font-bold uppercase text-ink"
        style={{ background: '#ffb700', fontSize: '5.8cqw', lineHeight: 1.2, padding: '2.4cqw 3cqw' }}
      >
        {texto}
      </p>
    </div>
  )
}

// Datos de Telegram, boton que abre la conversacion y cartel que lo senala
function BloqueTelegram() {
  const { t } = useTranslation()

  return (
    <>
    <p
      className="rounded-xl border-2 border-crema bg-fondo text-center font-bold text-ink"
      style={{ fontSize: '5.2cqw', lineHeight: 1.3, padding: '1.8cqw 3cqw', marginTop: '2.6cqw' }}
    >
      {t('contacto.aviso')}
    </p>
    <div className="overflow-hidden rounded-xl border-2 border-crema" style={{ marginTop: '2.6cqw' }}>
      <table className="w-full border-collapse">
        <tbody>
          <DatoTelegram etiqueta={t('contacto.usuario')} valor={TELEGRAM} fondo="#fff3cf" />
          <DatoTelegram etiqueta={t('contacto.direccion')} valor={`t.me/${TELEGRAM.slice(1)}`} fondo="#dfe9fb" />
        </tbody>
      </table>
    </div>

    <a
      href={`https://t.me/${TELEGRAM.slice(1)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="volumen llamada flex items-center justify-center rounded-2xl bg-llamada font-mono font-bold uppercase text-white"
      style={{ gap: '3cqw', marginTop: '3.4cqw', padding: '3cqw 2cqw', fontSize: '6.4cqw', lineHeight: 1.2 }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="flex-none" style={{ width: '11cqw' }}>
        <path
          d="M21.5 3 2.5 10.5l6 2.5 2.5 7 3.5-5 5 3.5ZM8.5 13l8-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-center">{t('contacto.abrir')}</span>
    </a>

    <Cartel texto={t('contacto.cartel')} junto />
    </>
  )
}

// Pantalla de ubicacion: donde esta el local, con el mapa animado
function PantallaUbicacion({ alContactar }: { alContactar: () => void }) {
  const { t } = useTranslation()

  return (
    <Desplazable pie={<PieApuntarse alPulsar={alContactar} />}>
      <div style={{ padding: '4cqw 6cqw 3cqw' }}>
        <TituloFijo debajo="3cqw">{t('ubicacion.titulo')}</TituloFijo>
        <p className="text-ink" style={{ fontSize: '7.4cqw', lineHeight: 1.45 }}>
          {t('ubicacion.texto')}
        </p>
        <MapaUbicacion />
      </div>
    </Desplazable>
  )
}

// Los dos turnos que se pueden elegir. Solo informa: el turno se dice por Telegram
function EligeTurno() {
  const { t } = useTranslation()
  const mitad = 'flex flex-1 items-center justify-center font-bold'
  const caja = { fontSize: '6.2cqw', lineHeight: 1.2, gap: '2cqw', padding: '0.8cqw 0' }

  return (
    <div className="overflow-hidden rounded-xl border-2 border-crema">
      <p className="bg-logo text-center font-bold text-white" style={{ fontSize: '5.7cqw', lineHeight: 1.3, padding: '0.8cqw 2cqw' }}>
        {t('contacto.turno')}
      </p>
      <div className="flex">
        <span className={`${mitad} text-aviso-letra`} style={{ ...caja, background: 'linear-gradient(120deg, #fff0b0, #ffc53d)' }}>
          <svg viewBox="-20 -20 40 40" aria-hidden="true" className="flex-none" style={{ width: '8.5cqw' }}>
            <g className="sol-gira" stroke="#ff7a2f" strokeWidth="3.6" strokeLinecap="round">
              {Array.from({ length: 8 }, (_, i) => (
                <path key={i} d="M0-14V-18" transform={`rotate(${i * 45})`} />
              ))}
            </g>
            <circle r="9.5" fill="#ff9a1f" />
          </svg>
          {t('contacto.comida')}
        </span>
        <span className={`${mitad} text-white`} style={{ ...caja, background: 'linear-gradient(120deg, #7a28c9, #2b1f78)' }}>
          <svg viewBox="-20 -20 40 40" aria-hidden="true" className="flex-none" style={{ width: '8.5cqw' }}>
            <path d="M4-15A15 15 0 1 0 14 7 12.5 12.5 0 0 1 4-15Z" fill="#ffd21f" />
            <path className="estrella-luce" d="M12-15l1.5 3.5 3.5 1.5-3.5 1.5L12-5l-1.5-3.5L7-10l3.5-1.5Z" fill="#fff" />
          </svg>
          {t('contacto.cena')}
        </span>
      </div>
    </div>
  )
}

// Pantalla de la seccion de contacto: texto y la direccion como enlace
function PantallaContacto() {
  const { t } = useTranslation()

  return (
    <Desplazable>
      <div style={{ padding: '3cqw 6cqw 1cqw' }}>
        <TituloFijo debajo="2cqw">{t('contacto.titulo')}</TituloFijo>
        <Aviso />
        <EligeTurno />
        <BloqueTelegram />
      </div>
    </Desplazable>
  )
}

// Plan del evento, fase a fase. Los textos viven en los diccionarios
type Fase = { nombre: string; foto: string; texto: string }

function PlanEvento() {
  const { t } = useTranslation()
  const fases = t('eventos.plan.fases', { returnObjects: true }) as Fase[]

  return (
    <section style={{ marginTop: '6cqw' }}>
      <h3
        className="font-bold text-crema"
        style={{ fontSize: '7.4cqw', lineHeight: 1.3, marginBottom: '4cqw' }}
      >
        {t('eventos.plan.titulo')}
      </h3>
      <ol>
        {fases.map((fase, i) => {
          const color = BOTONES[i % BOTONES.length]
          const ultima = i === fases.length - 1
          return (
            <li key={fase.nombre} className="flex" style={{ gap: '3.5cqw' }}>
              <div className="flex flex-none flex-col items-center" aria-hidden="true">
                <span
                  className="flex items-center justify-center rounded-full font-bold text-white"
                  style={{ width: '9cqw', height: '9cqw', fontSize: '6.3cqw', background: color }}
                >
                  {i + 1}
                </span>
                {!ultima && <span className="w-[3px] flex-1 bg-line" />}
              </div>
              <div className="min-w-0" style={{ paddingBottom: ultima ? 0 : '5cqw' }}>
                <h4 className="font-bold text-ink" style={{ fontSize: '6.3cqw', lineHeight: 1.3 }}>
                  {fase.nombre}
                </h4>
                <div className="text-ink" style={{ fontSize: '5.8cqw', lineHeight: 1.45 }}>
                  <Lineas texto={fase.texto} />
                </div>
                <img
                  src={`/plan-${fase.foto}.webp`}
                  alt={fase.nombre}
                  width={720}
                  height={480}
                  loading="lazy"
                  className="aspect-[3/2] w-full rounded-xl object-cover"
                  style={{ marginTop: '2.5cqw' }}
                />
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

// El local, espacio a espacio: foto, nombre y descripcion
function NuestroLocal() {
  const { t } = useTranslation()
  const espacios = t('eventos.local.lista', { returnObjects: true }) as Fase[]

  return (
    <section style={{ marginTop: '8cqw' }}>
      <h3
        className="font-bold text-crema"
        style={{ fontSize: '7.4cqw', lineHeight: 1.3, marginBottom: '4cqw' }}
      >
        {t('eventos.local.titulo')}
      </h3>
      <ul className="flex flex-col" style={{ gap: '6cqw' }}>
        {espacios.map((espacio) => (
          <li key={espacio.nombre}>
            <img
              src={`/${espacio.foto}.webp`}
              alt={espacio.nombre}
              width={900}
              height={900}
              loading="lazy"
              className="aspect-[3/2] w-full rounded-xl object-cover"
            />
            <h4
              className="font-bold text-ink"
              style={{ fontSize: '6.3cqw', lineHeight: 1.3, marginTop: '2.5cqw' }}
            >
              {espacio.nombre}
            </h4>
            <div className="text-ink" style={{ fontSize: '5.8cqw', lineHeight: 1.45 }}>
              <Lineas texto={espacio.texto} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

// Pantalla de la seccion de eventos: el proximo evento con su fecha
// Tabla de turnos del evento: hay que avisar de antemano a cual se quiere asistir y
// preguntar antes si se quieren los dos
function Turnos() {
  const { t } = useTranslation()
  const cabecera = t('eventos.turnos.cabecera', { returnObjects: true }) as string[]
  const turnos = t('eventos.turnos.lista', { returnObjects: true }) as {
    nombre: string
    empieza: string
    termina: string
  }[]
  const fondos = ['#fff3cf', '#dfe9fb']
  const celda = { padding: '3cqw 0.3cqw' }

  return (
    <div style={{ marginTop: '4cqw' }}>
      <div className="overflow-hidden rounded-xl border-2 border-crema">
        <table className="w-full border-collapse text-center text-ink" style={{ fontSize: '6.6cqw', lineHeight: 1.25 }}>
          <thead>
            <tr className="bg-logo text-white" style={{ fontSize: '5.7cqw' }}>
              {cabecera.map((titulo) => (
                <th key={titulo} scope="col" className="font-bold" style={celda}>
                  {titulo}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {turnos.map((turno, i) => (
              <tr key={turno.nombre} className="border-t-2 border-crema" style={{ background: fondos[i % fondos.length] }}>
                <th scope="row" className="font-bold" style={celda}>
                  {turno.nombre}
                </th>
                <td className="border-l-2 border-crema" style={celda}>
                  {turno.empieza}
                </td>
                <td className="border-l-2 border-crema" style={celda}>
                  {turno.termina}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="font-bold text-ink" style={{ fontSize: '6.8cqw', lineHeight: 1.45, margin: '4cqw 0' }}>
        <Punto>{t('eventos.turnos.aviso')}</Punto>
      </ul>
      <Tarjeta titulo={t('eventos.turnos.dos.titulo')} texto={t('eventos.turnos.dos.texto')} fondo="bg-enlace text-white" />
    </div>
  )
}

// Tarjeta de color con un titulo y un texto, con las medidas del aviso
function Tarjeta({ titulo, texto, fondo }: { titulo: string; texto: string; fondo: string }) {
  return (
    <div
      className={`rounded-xl ${fondo}`}
      style={{ padding: '3cqw 4cqw', marginBottom: '4cqw', fontSize: '6.3cqw', lineHeight: 1.4 }}
    >
      <strong className="block uppercase">{titulo}</strong>
      <Lineas texto={texto} />
    </div>
  )
}

// Cartel de neon del evento: el titulo, la fecha y el precio se encienden y se
// apagan por turnos. Los colores y el parpadeo estan en index.css
function CartelNeon({ titulo, fecha, precio }: { titulo: string; fecha: string; precio: string }) {
  return (
    <div className="neon rounded-2xl text-center font-mono" style={{ padding: '5cqw 1.5cqw', marginBottom: '5cqw' }}>
      <h2 className="neon-rosa uppercase" style={{ fontSize: '7.6cqw', letterSpacing: '0.08em', lineHeight: 1.25 }}>
        {titulo}
      </h2>
      <p className="neon-azul whitespace-pre-line" style={{ fontSize: '6.7cqw', lineHeight: 1.35, marginTop: '3cqw' }}>
        {fecha}
      </p>
      <p className="neon-verde uppercase" style={{ fontSize: '7.6cqw', lineHeight: 1.25, marginTop: '3cqw' }}>
        {precio}
      </p>
    </div>
  )
}

// Segundo cartel de neon: hay que apuntarse cuanto antes a la lista. Cada parte de la
// frase es un tubo de un color
function CartelLista() {
  const { t } = useTranslation()
  return (
    <p className="neon neon-alterno rounded-2xl text-center font-mono uppercase" style={{ padding: '5cqw 1.5cqw', marginBottom: '5cqw' }}>
      <span className="neon-rosa block" style={{ fontSize: '7.4cqw', lineHeight: 1.25 }}>
        {t('eventos.lista.apuntate')}
      </span>{' '}
      <span className="neon-azul block" style={{ fontSize: '7.4cqw', lineHeight: 1.25, marginTop: '2cqw' }}>
        {t('eventos.lista.cual')}
      </span>{' '}
      <span className="neon-verde block" style={{ fontSize: '6.4cqw', lineHeight: 1.3, marginTop: '2cqw' }}>
        {t('eventos.lista.motivo')}
      </span>
    </p>
  )
}

function PantallaEventos({ alContactar }: { alContactar: () => void }) {
  const { t } = useTranslation()
  // El texto espera a que la imagen este descargada
  const [lista, setLista] = useState(false)

  return (
    <Desplazable pie={<PieApuntarse alPulsar={alContactar} />}>
      <TituloFijo suelto>{t('eventos.encabezado')}</TituloFijo>
      <ImagenConAro
        src="/baile.webp"
        animada="/baile-animado.webp"
        alt={t('eventos.titulo')}
        claseCaja="relative h-[24cqh] w-full shrink-0"
        alCargar={() => setLista(true)}
      />
      <div style={{ padding: '6cqw' }}>
        {lista && (
          <>
            <CartelNeon titulo={t('eventos.titulo')} fecha={t('eventos.fecha')} precio={t('eventos.precio')} />
            <CartelLista />
            <Aviso alContactar={alContactar} />
            <Tarjeta titulo={t('eventos.gratis.titulo')} texto={t('eventos.gratis.texto')} fondo="bg-enlace text-white" />
            <Tarjeta titulo={t('eventos.comida.titulo')} texto={t('eventos.comida.texto')} fondo="bg-cielo text-white" />
            <div className="text-ink" style={{ fontSize: '7.4cqw', lineHeight: 1.5 }}>
              <Lineas texto={t('eventos.texto')} />
            </div>
            <Turnos />
            <div
              className="rounded-xl text-center font-bold text-ink"
              style={{ background: '#ffb700', fontSize: '7cqw', lineHeight: 1.3, padding: '3cqw 4cqw 4cqw', marginTop: '5cqw' }}
            >
              <p>{t('eventos.origen')}</p>
              <p style={{ margin: '2cqw 0 3cqw' }}>{t('eventos.australia')}</p>
              <EscenaCanguro />
            </div>
            <PlanEvento />
            <NuestroLocal />
            <div
              className="font-bold text-ink"
              style={{ fontSize: '6.3cqw', lineHeight: 1.45, marginTop: '5cqw' }}
            >
              <Lineas texto={t('eventos.plan.nota')} />
            </div>
          </>
        )}
      </div>
    </Desplazable>
  )
}

// Pantalla de solteros: por que los eventos se centran en las personas sin pareja
function PantallaSolteros({ alContactar }: { alContactar: () => void }) {
  const { t } = useTranslation()

  return (
    <Desplazable pie={<PieApuntarse alPulsar={alContactar} />}>
      <div style={{ padding: '6cqw' }}>
        <TituloFijo>{t('solteros.titulo')}</TituloFijo>
        <EscenaSolteros />
        <Tarjeta titulo={t('solteros.quien.titulo')} texto={t('solteros.quien.texto')} fondo="bg-enlace text-white" />
        <Tarjeta titulo={t('solteros.porque.titulo')} texto={t('solteros.porque.texto')} fondo="bg-cielo text-white" />
        <Tarjeta titulo={t('solteros.pareja.titulo')} texto={t('solteros.pareja.texto')} fondo="bg-aviso text-aviso-letra" />
        <DatosSolteros />
        <p className="text-center font-bold text-crema" style={{ fontSize: '7.4cqw', lineHeight: 1.3, marginTop: '6cqw' }}>
          {t('solteros.cierre')}
        </p>
      </div>
    </Desplazable>
  )
}

// Cada actividad con su dibujo y el color de su explicacion, en el orden en que se ven
const ACTIVIDADES = [
  { clave: 'presentaciones', Escena: EscenaPresentaciones, fondo: 'bg-cielo text-white' },
  { clave: 'pista', Escena: EscenaPista, fondo: 'bg-enlace text-white' },
  { clave: 'sillas', Escena: EscenaSillas, fondo: 'bg-aviso text-aviso-letra' },
  { clave: 'cancion', Escena: EscenaCancion, fondo: 'bg-cielo text-white' },
  { clave: 'estatuas', Escena: EscenaEstatuas, fondo: 'bg-enlace text-white' },
  { clave: 'mimica', Escena: EscenaMimica, fondo: 'bg-aviso text-aviso-letra' }
]

// Pantalla de musica y actividades: de las dos se ocupa el equipo de relaciones publicas
function PantallaMusica({ alContactar }: { alContactar: () => void }) {
  const { t } = useTranslation()

  return (
    <Desplazable pie={<PieApuntarse alPulsar={alContactar} />}>
      <div style={{ padding: '6cqw' }}>
        <TituloFijo>{t('musica.titulo')}</TituloFijo>
        <EscenaMusica />
        <Tarjeta titulo={t('musica.musica.titulo')} texto={t('musica.musica.texto')} fondo="bg-enlace text-white" />
        <Tarjeta titulo={t('musica.actividades.titulo')} texto={t('musica.actividades.texto')} fondo="bg-cielo text-white" />
        {ACTIVIDADES.map(({ clave, Escena, fondo }) => (
          <section key={clave} style={{ marginTop: '6cqw' }}>
            <h3 className="font-bold text-crema" style={{ fontSize: '7.4cqw', lineHeight: 1.3, marginBottom: '2cqw' }}>
              {t(`musica.nombres.${clave}`)}
            </h3>
            <Escena />
            <div
              className={`rounded-xl ${fondo}`}
              style={{ padding: '3cqw 4cqw', marginTop: '3cqw', fontSize: '6.3cqw', lineHeight: 1.4 }}
            >
              <Lineas texto={t(`musica.explicacion.${clave}`)} />
            </div>
          </section>
        ))}
      </div>
    </Desplazable>
  )
}

function PantallaComida({ alContactar }: { alContactar: () => void }) {
  const { t } = useTranslation()

  return (
    <Desplazable pie={<PieApuntarse alPulsar={alContactar} />}>
      <div style={{ padding: '6cqw' }}>
        <TituloFijo>{t('comida.titulo')}</TituloFijo>
        <EscenaMesas />
        <EscenaBebidas />
        <Tarjeta titulo={t('comida.entre.titulo')} texto={t('comida.entre.texto')} fondo="bg-enlace text-white" />
        <EscenaBrindis />
        <Tarjeta titulo={t('comida.mesas.titulo')} texto={t('comida.mesas.texto')} fondo="bg-logo text-white" />
        <EscenaBarbacoa />
        <Tarjeta titulo={t('comida.barbacoa.titulo')} texto={t('comida.barbacoa.texto')} fondo="bg-cielo text-white" />
        <img
          src="/barbacoa.webp"
          alt={t('comida.foto')}
          width={900}
          height={900}
          loading="lazy"
          className="aspect-[3/2] w-full rounded-xl object-cover"
          style={{ marginBottom: '4cqw' }}
        />
        <EscenaCarbon />
        <Tarjeta titulo={t('comida.carbon.titulo')} texto={t('comida.carbon.texto')} fondo="bg-aviso text-aviso-letra" />
        <TablaMateriales
          apartado="comida.elementos"
          materiales={['pastillas', 'cerillas', 'pinzas', 'guantes', 'cepillo', 'bandejas', 'aluminio', 'cubo']}
        />
        <Tarjeta titulo={t('comida.seguridad.titulo')} texto={t('comida.seguridad.texto')} fondo="bg-enlace text-white" />
      </div>
    </Desplazable>
  )
}

// Pantalla de paridad y aforo: primero como se reparten las personas y despues cuantas caben
function PantallaAforo({ alContactar }: { alContactar: () => void }) {
  const { t } = useTranslation()

  return (
    <Desplazable pie={<PieApuntarse alPulsar={alContactar} />}>
      <div style={{ padding: '6cqw' }}>
        <TituloFijo>{t('aforo.titulo')}</TituloFijo>
        <EscenaAforo />
        <Tarjeta titulo={t('aforo.paridad.titulo')} texto={t('aforo.paridad.texto')} fondo="bg-enlace text-white" />
        <Tarjeta titulo={t('aforo.garantia.titulo')} texto={t('aforo.garantia.texto')} fondo="bg-cielo text-white" />
        <Tarjeta titulo={t('aforo.maximo.titulo')} texto={t('aforo.maximo.texto')} fondo="bg-aviso text-aviso-letra" />
      </div>
    </Desplazable>
  )
}

// Fotos de la piscina: se ven enteras, cada una con su proporcion
const FOTOS_VERANO = {
  dia: { src: '/foto-15.webp', ancho: 1200, alto: 798 },
  noche: { src: '/foto-05.webp', ancho: 1200, alto: 618 },
  rincon: { src: '/foto-14.webp', ancho: 1200, alto: 621 }
}

function FotoVerano({ src, ancho, alto, alt }: { src: string; ancho: number; alto: number; alt: string }) {
  return (
    <img
      src={src}
      alt={alt}
      width={ancho}
      height={alto}
      loading="lazy"
      className="block h-auto w-full rounded-xl"
      style={{ marginBottom: '4cqw' }}
    />
  )
}

// Titulo de estacion: el texto y, a su derecha, el simbolo del invierno, el del verano o
// los dos, algo menores y uno encima del otro
function TituloEstacion({ simbolos, children }: { simbolos: ReactNode[]; children: ReactNode }) {
  const lado = simbolos.length > 1 ? '1.35em' : '1.75em'
  return (
    <span className="flex items-center justify-between gap-[0.3em]">
      <span className="min-w-0">{children}</span>
      <span className="flex flex-none flex-col gap-[0.2em]">
        {simbolos.map((simbolo, i) => (
          <svg key={i} viewBox="-24 -24 48 48" aria-hidden="true" style={{ width: lado, height: lado }}>
            {simbolo}
          </svg>
        ))}
      </span>
    </span>
  )
}

const COPO = (
  <g className="sol-gira" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
    {[0, 60, 120, 180, 240, 300].map((giro) => (
      <path key={giro} d="M0 0V-21M-6 -19L0 -13L6 -19M-5 -11L0 -6L5 -11" transform={`rotate(${giro})`} />
    ))}
  </g>
)

const SOL = (
  <>
    <g className="sol-gira" fill="#ffb700">
      {Array.from({ length: 10 }, (_, i) => (
        <path key={i} d="M-3.4 -14.5L0 -23L3.4 -14.5Z" transform={`rotate(${i * 36})`} />
      ))}
    </g>
    <circle r="12.5" fill="#ffd21f" />
  </>
)

// Pantalla de invierno y verano, con la chimenea y la piscina: que ofrece el local en invierno y en verano
function PantallaChimenea({ alContactar }: { alContactar: () => void }) {
  const { t } = useTranslation()

  return (
    <Desplazable pie={<PieApuntarse alPulsar={alContactar} />}>
      <div style={{ padding: '6cqw' }}>
        <section>
          <TituloFijo>
            <TituloEstacion simbolos={[COPO, SOL]}>{t('chimenea.bomba.titulo')}</TituloEstacion>
          </TituloFijo>
          <EscenaBomba />
          <Tarjeta titulo={t('chimenea.bomba.apartado')} texto={t('chimenea.bomba.texto')} fondo="bg-enlace text-white" />
          {/* El aparato sale pequeno en la foto: lo senalan un circulo, una flecha y un cartel */}
          <div className="relative">
            <img
              src="/bomba.webp"
              alt={t('chimenea.bomba.foto')}
              width={900}
              height={600}
              loading="lazy"
              className="block aspect-[3/2] w-full rounded-xl object-cover"
            />
            <svg viewBox="0 0 900 600" aria-hidden="true" className="absolute inset-0 h-full w-full" strokeLinecap="round" strokeLinejoin="round" fill="none">
              {[
                { color: '#43203f', grosor: 26 },
                { color: '#ffb700', grosor: 15 }
              ].map(({ color, grosor }) => (
                <g key={color} stroke={color} strokeWidth={grosor}>
                  <ellipse cx="432" cy="171" rx="86" ry="63" />
                  <path className="flecha-senala" d="M432 432V282M386 328L432 282L478 328" />
                </g>
              ))}
            </svg>
            <p aria-hidden="true" className="cartel-foto rounded-lg border-2 border-aviso-letra bg-aviso text-center font-bold uppercase text-aviso-letra">
              {t('chimenea.bomba.cartel')}
            </p>
          </div>
        </section>
        <section style={{ marginTop: '7cqw' }}>
          <TituloFijo>
            <TituloEstacion simbolos={[COPO]}>{t('chimenea.invierno.titulo')}</TituloEstacion>
          </TituloFijo>
          <EscenaChimenea />
          <Tarjeta titulo={t('chimenea.invierno.salon.titulo')} texto={t('chimenea.invierno.salon.texto')} fondo="bg-enlace text-white" />
          <img
            src="/chimenea.webp"
            alt={t('chimenea.invierno.foto')}
            width={900}
            height={900}
            loading="lazy"
            className="aspect-square w-full rounded-xl object-cover"
            style={{ marginBottom: '4cqw' }}
          />
          <Tarjeta titulo={t('chimenea.invierno.calor.titulo')} texto={t('chimenea.invierno.calor.texto')} fondo="bg-aviso text-aviso-letra" />
          <Tarjeta titulo={t('chimenea.invierno.lena.titulo')} texto={t('chimenea.invierno.lena.texto')} fondo="bg-cielo text-white" />
          <MaterialesChimenea
            calidad={<Tarjeta titulo={t('chimenea.invierno.calidad.titulo')} texto={t('chimenea.invierno.calidad.texto')} fondo="bg-enlace text-white" />}
            cuidado={<Tarjeta titulo={t('chimenea.invierno.cuidado.titulo')} texto={t('chimenea.invierno.cuidado.texto')} fondo="bg-aviso text-aviso-letra" />}
          />
        </section>
        <section style={{ marginTop: '7cqw' }}>
          <TituloFijo>
            <TituloEstacion simbolos={[SOL]}>{t('chimenea.verano.titulo')}</TituloEstacion>
          </TituloFijo>
          <EscenaPiscina />
          <Tarjeta titulo={t('chimenea.verano.piscina.titulo')} texto={t('chimenea.verano.piscina.texto')} fondo="bg-cielo text-white" />
          <Tarjeta titulo={t('chimenea.verano.limpia.titulo')} texto={t('chimenea.verano.limpia.texto')} fondo="bg-aviso text-aviso-letra" />
          <FotoVerano {...FOTOS_VERANO.dia} alt={t('chimenea.verano.fotos.dia')} />
          <FotoVerano {...FOTOS_VERANO.noche} alt={t('chimenea.verano.fotos.noche')} />
          <Tarjeta titulo={t('chimenea.verano.alrededor.titulo')} texto={t('chimenea.verano.alrededor.texto')} fondo="bg-enlace text-white" />
          <FotoVerano {...FOTOS_VERANO.rincon} alt={t('chimenea.verano.fotos.rincon')} />
        </section>
      </div>
    </Desplazable>
  )
}

// Pantalla de transporte: como llegar en autobus y donde dejar el coche
function PantallaTransporte({ alContactar }: { alContactar: () => void }) {
  const { t } = useTranslation()

  return (
    <Desplazable pie={<PieApuntarse alPulsar={alContactar} />}>
      <div style={{ padding: '6cqw' }}>
        <section>
          <TituloFijo>{t('transporte.titulo')}</TituloFijo>
          <EscenaTransporte />
          <Tarjeta titulo={t('transporte.autobus.titulo')} texto={t('transporte.autobus.texto')} fondo="bg-enlace text-white" />
        </section>
        <section style={{ marginTop: '7cqw' }}>
          <TituloFijo>{t('transporte.aparcamiento')}</TituloFijo>
          <EscenaAparcamiento />
          <Tarjeta titulo={t('transporte.coche.titulo')} texto={t('transporte.coche.texto')} fondo="bg-cielo text-white" />
        </section>
      </div>
    </Desplazable>
  )
}

// Pantalla de normas: los textos y las listas viven en los diccionarios
// Primero lo que si, y al final lo que no
const GRUPOS_NORMAS = ['respeto', 'local', 'prohibido'] as const

function PantallaNormas({ alContactar }: { alContactar: () => void }) {
  const { t } = useTranslation()

  return (
    <Desplazable pie={<PieApuntarse alPulsar={alContactar} />}>
      <div style={{ padding: '6cqw' }}>
        <TituloFijo>{t('normas.titulo')}</TituloFijo>

        {GRUPOS_NORMAS.map((grupo, i) => {
          const lista = t(`normas.grupos.${grupo}.lista`, { returnObjects: true }) as string[]
          const prohibido = grupo === 'prohibido'
          return (
            <section key={grupo} style={{ marginTop: i ? '7cqw' : '1cqw' }}>
              <h3
                className="font-bold text-crema"
                style={{ fontSize: '7.4cqw', lineHeight: 1.3, marginBottom: '3cqw' }}
              >
                {t(`normas.grupos.${grupo}.titulo`)}
              </h3>
              <ul className="flex flex-col" style={{ gap: '2.6cqw' }}>
                {lista.map((norma) => (
                  <li
                    key={norma}
                    className="flex text-ink"
                    style={{ gap: '3cqw', fontSize: '6.3cqw', lineHeight: 1.45 }}
                  >
                    <svg
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                      className={prohibido ? 'flex-none text-accent' : 'flex-none text-enlace'}
                      style={{ width: '5cqw', height: '5cqw', marginTop: '1.1cqw' }}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d={prohibido ? 'M4 4l12 12M16 4L4 16' : 'M3 10.5l4.800 4.800L17 5'} />
                    </svg>
                    <span className="min-w-0">{norma}</span>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}

        <div
          className="rounded-xl bg-aviso text-aviso-letra"
          style={{ padding: '3cqw 4cqw', fontSize: '6.3cqw', lineHeight: 1.4, marginTop: '7cqw' }}
        >
          <strong className="block uppercase">{t('normas.expulsion.titulo')}</strong>
          <Lineas texto={t('normas.expulsion.texto')} />
        </div>

        <div
          className="font-bold text-ink"
          style={{ fontSize: '6.3cqw', lineHeight: 1.45, marginTop: '6cqw' }}
        >
          <Lineas texto={t('normas.cierre')} />
        </div>
      </div>
    </Desplazable>
  )
}

// Pantalla de fotos: miniaturas y, al pulsar una, la foto ampliada con
// navegacion ciclica
function PantallaFotos({ alContactar }: { alContactar: () => void }) {
  const { t } = useTranslation()
  const [abierta, setAbierta] = useState<number | null>(null)
  const total = FOTOS.length
  const ir = (paso: number) => setAbierta((n) => (n === null ? n : (n + paso + total) % total))
  const nombre = (n: number) => t('fotos.foto', { n: n + 1, total })

  if (abierta !== null) {
    return (
      <div
        className="flex h-full w-full flex-col rounded-2xl border-2 border-crema bg-surface"
        style={{ containerType: 'size' }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') ir(-1)
          if (e.key === 'ArrowRight') ir(1)
          if (e.key === 'Escape') setAbierta(null)
        }}
        tabIndex={0}
      >
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <ImagenConAro
            src={`/foto-${FOTOS[abierta]}.webp`}
            alt={nombre(abierta)}
            claseCaja="relative aspect-[4/3] w-full"
            claseImg="h-full w-full object-contain"
          />
          <p
            className="text-center font-mono uppercase text-accent"
            style={{ fontSize: '6.3cqw', letterSpacing: '0.08em', marginTop: '4cqw' }}
          >
            {nombre(abierta)}
          </p>
        </div>
        <PieApuntarse alPulsar={alContactar} />
        <div
          className="flex items-center justify-between border-t border-line/60"
          style={{ padding: '2.4cqw 5cqw 3.6cqw' }}
        >
          <BotonVolver alPulsar={() => setAbierta(null)} />
          <div className="flex items-center" style={{ gap: '4cqw' }}>
            <BotonFlecha paso={-1} alPulsar={ir} />
            <BotonFlecha paso={1} alPulsar={ir} />
          </div>
        </div>
      </div>
    )
  }

  return (
    <Desplazable pie={<PieApuntarse alPulsar={alContactar} />}>
      <div style={{ padding: '6cqw' }}>
        <TituloFijo>{t('fotos.titulo')}</TituloFijo>
        <div className="text-ink" style={{ fontSize: '7.4cqw', lineHeight: 1.5 }}>
          <Lineas texto={t('fotos.texto')} />
        </div>
        <div className="grid grid-cols-2" style={{ gap: '3cqw', marginTop: '6cqw' }}>
          {FOTOS.map((numero, n) => (
            <button
              key={numero}
              type="button"
              onClick={() => setAbierta(n)}
              className="cursor-pointer overflow-hidden rounded-lg border-2 border-line transition-colors hover:border-accent"
            >
              <img
                src={`/mini-${numero}.webp`}
                alt={nombre(n)}
                width={480}
                height={320}
                loading="lazy"
                className="aspect-[3/2] w-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </Desplazable>
  )
}

// Parrafos de un apartado de la pantalla de objetivo, con su titulo si lo lleva
function BloqueObjetivo({
  titulo,
  textos,
  dibujo,
  dibujos = []
}: {
  titulo?: string
  textos: string[]
  dibujo?: string
  // Un dibujo encima de cada parrafo, en el mismo orden
  dibujos?: string[]
}) {
  return (
    <section style={{ marginTop: '6cqw' }}>
      {titulo && (
        <h3
          className="font-bold text-crema"
          style={{ fontSize: '7.4cqw', lineHeight: 1.3, marginBottom: '3cqw' }}
        >
          {titulo}
        </h3>
      )}
      {dibujo && <DibujoObjetivo nombre={dibujo} />}
      <div className="flex flex-col" style={{ gap: '4cqw', marginTop: dibujo ? '4cqw' : 0 }}>
        {textos.map((texto, i) => (
          <div key={texto}>
            {dibujos[i] && <DibujoObjetivo nombre={dibujos[i]} />}
            <div
              className="text-ink"
              style={{ fontSize: '6.8cqw', lineHeight: 1.5, marginTop: dibujos[i] ? '3cqw' : 0 }}
            >
              <Lineas texto={texto} />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// Ilustracion de la pantalla de objetivo: public/objetivo-<nombre>.webp
function DibujoObjetivo({ nombre }: { nombre: string }) {
  const { t } = useTranslation()
  return <DibujoAnimado nombre={`objetivo-${nombre}`} alt={t(`objetivo.imagenes.${nombre}`)} margen="5cqw" />
}

// Pantalla de objetivo: el problema que mueve al grupo
function PantallaObjetivo({ alContactar }: { alContactar: () => void }) {
  const { t } = useTranslation()
  const lista = (clave: string) => t(`objetivo.${clave}`, { returnObjects: true }) as string[]

  return (
    <Desplazable pie={<PieApuntarse alPulsar={alContactar} />}>
      <div style={{ padding: '6cqw' }}>
        <TituloFijo debajo="3cqw">{t('objetivo.titulo')}</TituloFijo>
        <DibujoObjetivo nombre="sofa" />
        <div className="font-bold text-ink" style={{ fontSize: '7.4cqw', lineHeight: 1.35, marginTop: '4cqw' }}>
          <Lineas texto={t('objetivo.entrada')} />
        </div>
        <BloqueObjetivo textos={lista('sociedad')} />
        <BloqueObjetivo titulo={t('objetivo.puertas.titulo')} textos={lista('puertas.textos')} dibujos={['divorcio', 'viudez', 'solteria']} />
        <div
          className="rounded-xl bg-aviso font-bold text-aviso-letra"
          style={{ fontSize: '7.6cqw', lineHeight: 1.35, padding: '5cqw', marginTop: '7cqw' }}
        >
          <Lineas texto={t('objetivo.cita')} />
        </div>
        <BloqueObjetivo titulo={t('objetivo.granito.titulo')} textos={lista('granito.textos')} dibujo="mesa" dibujos={['', 'charla']} />
        <p
          className="rounded-xl text-center font-bold text-ink"
          style={{ background: '#ffb700', fontSize: '7.6cqw', lineHeight: 1.3, padding: '4cqw', marginTop: '7cqw' }}
        >
          {t('objetivo.cierre')}
        </p>
      </div>
    </Desplazable>
  )
}

// Pantalla de equipo: invita a formar parte de relaciones publicas
function PantallaEquipo({ alContactar }: { alContactar: () => void }) {
  const { t, i18n } = useTranslation()
  const bloques = t('equipo.bloques', { returnObjects: true }) as {
    dibujo: string
    titulo: string
    texto: string
    imagen: string
  }[]

  return (
    <Desplazable pie={<PieApuntarse alPulsar={alContactar} />}>
      <TituloFijo suelto>{t('equipo.titulo')}</TituloFijo>
      <ImagenConAro
        src="/equipo.webp"
        animada="/equipo-animado.webp"
        alt={t('equipo.imagen')}
        claseCaja="relative aspect-[4/3] w-full shrink-0"
      />
      <div style={{ padding: '5cqw 6cqw' }}>
        <div className="text-ink" style={{ fontSize: '7.4cqw', lineHeight: 1.5 }}>
          <Lineas texto={t('equipo.texto')} />
        </div>
        {bloques.map((b) => (
          <section key={b.dibujo} style={{ marginTop: '6cqw' }}>
            <DibujoAnimado nombre={`equipo-${b.dibujo}`} alt={b.imagen} />
            <h3
              className="font-bold text-crema"
              style={{ fontSize: '7.4cqw', lineHeight: 1.3, margin: '3cqw 0 2cqw' }}
            >
              {b.titulo}
            </h3>
            <div className="text-ink" style={{ fontSize: '6.8cqw', lineHeight: 1.5 }}>
              <Lineas texto={b.texto} />
            </div>
          </section>
        ))}
        <a
          {...enlaceA(rutaDe(i18n.language, CONTACTO), alContactar)}
          className="volumen volver block w-full cursor-pointer rounded-2xl bg-enlace text-center font-mono font-bold uppercase text-white"
          style={{ fontSize: '7.1cqw', lineHeight: 1.2, padding: '2.6cqw 1cqw', marginTop: '5cqw' }}
        >
          {`${t('equipo.boton')} >>`}
        </a>
        <Cartel texto={t('equipo.cartel')} />
      </div>
    </Desplazable>
  )
}

// Pantalla de en construccion de una pagina que aun no tiene direccion
function EnConstruccion({
  nombre,
  alVolver,
  alContactar
}: {
  nombre: string
  alVolver: () => void
  alContactar: () => void
}) {
  const { t } = useTranslation()

  return (
    <div
      className="flex h-full w-full flex-col overflow-hidden rounded-2xl border-2 border-crema bg-surface"
      style={{ containerType: 'size' }}
    >
      <div
        className="flex min-h-0 flex-1 flex-col items-center justify-center text-center"
        style={{ padding: '6cqw' }}
      >
        <svg viewBox="0 0 300 230" aria-hidden="true" style={{ width: '78cqw' }}>
          <defs>
            <pattern
              id="franjas"
              width="44"
              height="44"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(35)"
            >
              <rect width="44" height="44" fill="#ffb700" />
              <rect width="22" height="44" fill="var(--color-crema)" />
            </pattern>
          </defs>
          <ellipse cx="150" cy="216" rx="140" ry="11" fill="var(--color-line)" />
          <path d="M62 96v116M238 96v116" stroke="var(--color-ink)" strokeWidth="12" strokeLinecap="round" />
          <rect x="18" y="92" width="264" height="50" rx="10" fill="url(#franjas)" />
          <rect x="18" y="92" width="264" height="50" rx="10" fill="none" stroke="var(--color-ink)" strokeWidth="5" />
          <circle className="farol" cx="62" cy="70" r="17" fill="var(--color-accent)" />
          <circle className="farol" cx="238" cy="70" r="17" fill="var(--color-accent)" />
          <path d="M150 128l32 78h-64Z" fill="#ff7a2f" stroke="#fff" strokeWidth="6" strokeLinejoin="round" />
          <path d="M136 162h28l8 20h-44Z" fill="#fff" />
          <rect x="106" y="200" width="88" height="15" rx="6" fill="#ff7a2f" />
        </svg>
        <Titulo margen="7cqw 0 0">{t('redes.obras.titulo')}</Titulo>
        <p className="font-bold text-crema" style={{ fontSize: '6.7cqw', marginTop: '2cqw' }}>
          {nombre}
        </p>
        <p className="text-ink" style={{ fontSize: '7.4cqw', lineHeight: 1.5, marginTop: '3cqw' }}>
          {t('redes.obras.texto', { nombre })}
        </p>
      </div>
      <PieApuntarse alPulsar={alContactar} />
      <div className="border-t border-line/60" style={{ padding: '2.4cqw 5cqw 3.6cqw' }}>
        <BotonVolver alPulsar={alVolver} />
      </div>
    </div>
  )
}

// Pantalla de redes sociales: la lista de paginas donde se anuncian los eventos
function PantallaRedes({ alContactar }: { alContactar: () => void }) {
  const { t } = useTranslation()
  // El texto espera a que la imagen este descargada
  const [lista, setLista] = useState(false)

  // Pagina pulsada que todavia no tiene direccion
  const [enObras, setEnObras] = useState<Red | null>(null)
  // Se resuelve al pintar: si cambia el idioma, el nombre cambia con el
  const nombreDe = (red: Red) => (red.traducir ? t(red.nombre) : red.nombre)

  if (enObras !== null) {
    return <EnConstruccion nombre={nombreDe(enObras)} alVolver={() => setEnObras(null)} alContactar={alContactar} />
  }

  return (
    <Desplazable pie={<PieApuntarse alPulsar={alContactar} />}>
      <TituloFijo suelto>{t('redes.titulo')}</TituloFijo>
      <ImagenConAro
        src="/redes.webp"
        animada="/redes-animado.webp"
        alt={t('redes.titulo')}
        claseCaja="relative h-[14cqh] w-full shrink-0"
        alCargar={() => setLista(true)}
      />
      <div style={{ padding: '6cqw' }}>
        {lista && (
          <>
            <p className="text-ink" style={{ fontSize: '7.4cqw', lineHeight: 1.5 }}>
              {t('redes.texto')}
            </p>
            <ul className="flex flex-col" style={{ gap: '3.2cqw', marginTop: '4cqw' }}>
              {REDES.map((red) => {
                const nombre = nombreDe(red)
                const clase =
                  'volumen group block w-full cursor-pointer rounded-xl border-2 border-crema bg-fondo text-left transition-colors hover:bg-line'
                const contenido = (
                  <>
                    <span
                      className="block font-mono uppercase text-enlace transition-colors group-hover:text-accent"
                      style={{ fontSize: '6.3cqw', letterSpacing: '0.08em' }}
                    >
                      {conMarca(`${nombre} >>`)}
                    </span>
                    <span className="block break-all text-ink" style={{ fontSize: '5.3cqw' }}>
                      {red.url ? red.url.replace('https://', '') : t('redes.obras.titulo')}
                    </span>
                  </>
                )
                return (
                  <li key={red.nombre}>
                    {red.url ? (
                      <a
                        href={red.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={clase}
                        style={{ padding: '3cqw 4cqw' }}
                      >
                        {contenido}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setEnObras(red)}
                        className={clase}
                        style={{ padding: '3cqw 4cqw' }}
                      >
                        {contenido}
                      </button>
                    )}
                  </li>
                )
              })}
            </ul>
          </>
        )}
      </div>
    </Desplazable>
  )
}

export default function App() {
  const { t, i18n } = useTranslation()
  const language = i18n.resolvedLanguage ?? 'en'
  const [intro, setIntro] = useState<'dentro' | 'saliendo' | 'fuera'>(() =>
    tocaPresentacion() ? 'dentro' : 'fuera'
  )
  const logo = useAnimada('/logo-gramsa.webp', '/logo-animado.webp')
  const [seccion, setSeccion] = useState(RUTA_INICIAL?.indice ?? 0)
  const [subActiva, setSubActiva] = useState<number | null>(SUB_INICIAL)
  // El submenu se abre al entrar en la seccion y tambien al llegar por una ruta anidada
  const [enSubmenu, setEnSubmenu] = useState(
    RUTA_INICIAL ? abreSubmenu(RUTA_INICIAL.indice) : false
  )
  // Cambia con cada pulsacion del menu: la seccion se abre siempre desde su inicio
  const [visita, setVisita] = useState(0)
  const [pantallaCompleta, setPantallaCompleta] = useState(false)
  const menu = useRef<HTMLElement>(null)
  const [borde, setBorde] = useState({ izq: 0, der: 0, ancho: 0, zona: 0 })
  const [esEscritorio, setEsEscritorio] = useState(false)
  const zonaImagen = useRef<HTMLDivElement>(null)
  const pie = useRef<HTMLElement>(null)
  const logoIntro = useRef<HTMLImageElement>(null)
  const logoCabecera = useRef<HTMLImageElement>(null)
  const sloganIntro = useRef<HTMLParagraphElement>(null)
  const sloganCabecera = useRef<HTMLParagraphElement>(null)
  const [viaje, setViaje] = useState<string | undefined>(undefined)
  const [viajeSlogan, setViajeSlogan] = useState<string | undefined>(undefined)

  // La presentacion entra, se mantiene el tiempo de leer el eslogan, y se corta
  // sola o con cualquier clic o tecla
  useEffect(() => {
    if (intro !== 'dentro') return
    try {
      sessionStorage.setItem(INTRO_VISTA, '1')
    } catch {
      // Sin sessionStorage la presentacion sale en cada carga, que era lo de antes
    }

    const saltar = () => setIntro((actual) => (actual === 'dentro' ? 'saliendo' : actual))
    const aSalir = setTimeout(saltar, 8000)
    const sucesos = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const
    sucesos.forEach((suceso) => window.addEventListener(suceso, saltar, { passive: true }))

    return () => {
      clearTimeout(aSalir)
      sucesos.forEach((suceso) => window.removeEventListener(suceso, saltar))
    }
  }, [intro])

  // El vuelo del logo dura 900ms: al terminar se retira la presentacion entera
  useEffect(() => {
    if (intro !== 'saliendo') return
    const aFuera = setTimeout(() => setIntro('fuera'), 1100)
    return () => clearTimeout(aFuera)
  }, [intro])

  // El destino se mide en pantalla, asi encaja con la cabecera en cualquier tamano
  useEffect(() => {
    if (intro !== 'saliendo') return
    const recorrido = (a?: DOMRect, b?: DOMRect) =>
      a && b ? `translate(${b.left - a.left}px, ${b.top - a.top}px) scale(${b.width / a.width})` : undefined

    setViaje(recorrido(logoIntro.current?.getBoundingClientRect(), logoCabecera.current?.getBoundingClientRect()))
    setViajeSlogan(
      recorrido(sloganIntro.current?.getBoundingClientRect(), sloganCabecera.current?.getBoundingClientRect())
    )
  }, [intro])

  // En escritorio todo se agrupa en un escenario del ancho de menu mas imagen
  useEffect(() => {
    const consulta = window.matchMedia('(min-width: 640px) and (min-aspect-ratio: 6/5)')
    const mirar = () => setEsEscritorio(consulta.matches)
    mirar()
    consulta.addEventListener('change', mirar)
    return () => consulta.removeEventListener('change', mirar)
  }, [])

  // Los bordes del grupo salen de la imagen, que no se mueve de su sitio
  useEffect(() => {
    const n = menu.current
    const z = zonaImagen.current
    if (!n || !z) return
    const medir = () => {
      const r = z.getBoundingClientRect()
      setBorde({
        izq: Math.round(r.left - n.offsetWidth),
        der: Math.round(r.right),
        ancho: n.offsetWidth,
        zona: Math.floor(r.left)
      })
    }
    const observador = new ResizeObserver(medir)
    observador.observe(z)
    observador.observe(n)
    medir()
    window.addEventListener('resize', medir)
    return () => {
      observador.disconnect()
      window.removeEventListener('resize', medir)
    }
  }, [])

  useEffect(() => {
    const alCambiar = () => setPantallaCompleta(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', alCambiar)
    return () => document.removeEventListener('fullscreenchange', alCambiar)
  }, [])

  const mostrar = (indice: number, sub: number | null = null) => {
    setSeccion(indice)
    setSubActiva(sub)
  }

  // Pulsar en el menu anade una entrada al historial: el boton atras funciona
  const elegirSeccion = (indice: number) => {
    setVisita((n) => n + 1)
    // Las secciones con submenu abren ya su primera subruta, para no dejar el hueco vacio
    const sub = abreSubmenu(indice) ? 0 : null
    mostrar(indice, sub)
    setEnSubmenu(abreSubmenu(indice))
    window.history.pushState(null, '', rutaDe(language, indice, sub))
  }

  const elegirSub = (sub: number) => {
    mostrar(seccion, sub)
    window.history.pushState(null, '', rutaDe(language, seccion, sub))
  }

  // Salto a contacto desde la portada y desde la pantalla de eventos
  const irAContacto = () => elegirSeccion(CONTACTO)

  // VOLVER cierra el submenu y baja al primer punto de la lista: la seccion con
  // submenu es solo un enlace, no debe quedarse marcada ni dejar el hueco vacio
  const salirDelSubmenu = () => {
    setEnSubmenu(false)
    mostrar(0)
    window.history.pushState(null, '', rutaDe(language, 0))
  }

  // Atras y adelante del navegador
  useEffect(() => {
    const alNavegar = () => {
      const ruta = leerRuta(window.location.pathname)
      if (!ruta) return
      mostrar(ruta.indice, abreSubmenu(ruta.indice) ? (ruta.sub ?? 0) : ruta.sub)
      setEnSubmenu(abreSubmenu(ruta.indice))
      if (ruta.idioma !== language) void i18n.changeLanguage(ruta.idioma)
    }
    window.addEventListener('popstate', alNavegar)
    return () => window.removeEventListener('popstate', alNavegar)
  })

  // En movil el menu ocupa todo el ancho libre hasta la caja y su letra crece con
  // el: la palabra mas larga de una linea tiene ocho letras (4,8 em)
  const anchoMenu = borde.zona - MARGEN_MENU - 3
  // En una tableta en vertical el menu es muy ancho y la letra crece con el
  const letraMenu = Math.max(Math.min(17, (anchoMenu - 3) / 4.8), Math.min(28, anchoMenu / 13))
  // Lo que mide un boton por dentro, en letras de su propio tamano
  const hueco = borde.zona > 0 ? (anchoMenu - 3) / letraMenu : 4.8
  const estiloMenu = pantallaCompleta
    ? undefined
    : esEscritorio
      ? { left: borde.izq }
      : borde.zona > 0
        ? { left: MARGEN_MENU, width: anchoMenu, fontSize: letraMenu }
        : undefined

  // En movil el logo va centrado sobre los botones, y el eslogan empieza donde el acaba
  const izqLogo = borde.zona > 0 ? Math.max(-AIRE_LOGO, MARGEN_MENU + (anchoMenu - ANCHO_LOGO) / 2) : 0
  // y su letra sale del hueco que queda hasta las banderas: en mayusculas, la linea mas
  // larga mide 8,3 em y asi siempre cabe en dos lineas
  const izqEslogan = izqLogo + ANCHO_LOGO - AIRE_LOGO
  const estiloEslogan = pantallaCompleta
    ? undefined
    : esEscritorio
      ? { left: borde.izq }
      : ({ left: izqEslogan, '--izq': `${izqEslogan}px` } as CSSProperties)

  const tabla = subsDe(seccion)
  // Sin subruta elegida: las secciones con escena la muestran, las de submenu no
  // tienen nada propio que ensenar
  const conEscena = subActiva === null && tabla !== null && !abreSubmenu(seccion)
  const sinMedia = subActiva === null && tabla !== null && abreSubmenu(seccion)

  const rutaSub = subActiva !== null && tabla ? tabla.en[subActiva] : null
  // Eventos no tiene subrutas: es una sola pantalla
  const enEventos = SLUGS.en[seccion] === 'events' && subActiva === null
  // Solteros tampoco tiene subrutas
  const enSolteros = SLUGS.en[seccion] === 'singles' && subActiva === null
  // Aforo tampoco tiene subrutas
  const enComida = SLUGS.en[seccion] === 'food-and-drink' && subActiva === null
  const enMusica = SLUGS.en[seccion] === 'music-and-activities' && subActiva === null
  const enAforo = SLUGS.en[seccion] === 'capacity' && subActiva === null
  const enChimenea = SLUGS.en[seccion] === 'winter-and-summer' && subActiva === null
  // Transporte tampoco tiene subrutas
  const enTransporte = SLUGS.en[seccion] === 'transport' && subActiva === null
  // Normas tampoco tiene subrutas
  const enNormas = SLUGS.en[seccion] === 'rules' && subActiva === null
  // Fotos tampoco tiene subrutas
  const enFotos = SLUGS.en[seccion] === 'photos-and-videos' && subActiva === null
  // Redes sociales tampoco tiene subrutas
  const enRedes = SLUGS.en[seccion] === 'social-media' && subActiva === null
  // Objetivo tampoco tiene subrutas
  const enObjetivo = SLUGS.en[seccion] === 'our-aim' && subActiva === null
  // Equipo tampoco tiene subrutas
  const enEquipo = SLUGS.en[seccion] === 'team' && subActiva === null
  // Contacto tampoco tiene subrutas: es una sola pantalla
  const enUbicacion = SLUGS.en[seccion] === 'location' && subActiva === null
  const enContacto = SLUGS.en[seccion] === 'contact' && subActiva === null

  const nombreActual =
    subActiva === null || !tabla
      ? t(`secciones.v${seccion}`)
      : t(`subs.${tabla.en[subActiva]}`)

  // Entradas del submenu de la seccion activa, con VOLVER delante
  const menuSubs = tabla
    ? [
        { clave: 'subs.volver', sub: null as number | null },
        ...tabla.en.map((slug, i) => ({ clave: `subs.${slug}`, sub: i as number | null }))
      ]
    : []

  // El idioma y la seccion activa deben reflejarse en el documento y en la
  // direccion. Tambien cubre la entrada por la raiz, que no tiene camino valido
  useEffect(() => {
    const camino = rutaDe(language, seccion, subActiva)
    if (window.location.pathname !== camino) {
      window.history.replaceState(null, '', camino)
    }

    const title = `${nombreActual} | ${t('hero.title')}`
    const description = t('meta.description')
    const url = `${DOMINIO}${camino}`

    document.documentElement.lang = language
    document.title = title
    setMeta('meta[name="description"]', description)
    setMeta('meta[property="og:title"]', title)
    setMeta('meta[property="og:description"]', description)
    setMeta('meta[property="og:url"]', url)
    setMeta('meta[property="og:locale"]', OG_LOCALES[language] ?? 'en_US')

    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (canonical) canonical.href = url
  }, [language, seccion, subActiva, nombreActual, t])

  return (
    <div className="relative min-h-dvh overflow-hidden">

      <nav
        ref={menu}
        aria-label={t('menu.label')}
        style={estiloMenu}
        className={[
          'menu-lateral absolute bottom-[70px] left-0 top-[66px] z-10 flex w-[70px] flex-col max-[401px]:bottom-[83px] pc:bottom-[60px] pc:top-[329px] pc:w-[279px] pc:pl-3 pc:pr-1',
          pantallaCompleta ? 'hidden' : ''
        ].join(' ')}
      >
        {enSubmenu
          ? menuSubs.map((entrada, i) => {
              const activo = entrada.sub !== null && entrada.sub === subActiva
              return (
                <a
                  key={entrada.clave}
                  {...(entrada.sub === null
                    ? enlaceA(rutaDe(language, 0), salirDelSubmenu)
                    : enlaceA(rutaDe(language, seccion, entrada.sub), () => elegirSub(entrada.sub as number)))}
                  aria-current={activo ? 'true' : undefined}
                  className={claseBoton(activo)}
                >
                  <span className={i === 0 ? undefined : 'min-w-0 hyphens-manual'}>
                    {entrada.sub === null ? `<< ${t(entrada.clave)}` : t(entrada.clave)}
                  </span>
                </a>
              )
            })
          : SLUGS.en.map((_, i) => (
              <a
                key={i}
                {...enlaceA(rutaDe(language, i, abreSubmenu(i) ? 0 : null), () => elegirSeccion(i))}
                aria-current={i === seccion ? 'true' : undefined}
                className={claseBoton(i === seccion)}
              >
                <span
                  className={[
                    'min-w-0 hyphens-manual',
                    // En el ordenador, las de diecinueve letras o mas van sin aire extra para caber en una linea
                    t(`secciones.v${i}`).length > 18 ? 'pc:whitespace-nowrap pc:tracking-normal' : ''
                  ].join(' ')}
                  style={esEscritorio ? undefined : letraQueCabe(t(`secciones.v${i}`), hueco)}
                >
                  {abreSubmenu(i) ? `${t(`secciones.v${i}`)} >>` : CON_NEXO.includes(i) ? sinNexo(t(`secciones.v${i}`)) : t(`secciones.v${i}`)}
                </span>
              </a>
            ))}
        <div aria-hidden="true" className="globos pointer-events-none relative mt-2 min-h-0 flex-1 pc:hidden">
          <Globos cuantos={4} />
        </div>
      </nav>

      <div
        ref={zonaImagen}
        className={
          pantallaCompleta
            ? 'fixed inset-0 z-40 bg-fondo'
            : 'absolute bottom-[74px] left-[70px] right-0 top-[58px] my-auto ml-auto mr-1 aspect-[720/1606] h-[min(calc(100dvh-132px),calc((100vw-74px)*2.2306))] max-[401px]:bottom-[87px] max-[401px]:h-[min(calc(100dvh-145px),calc((100vw-74px)*2.2306))] pc:bottom-0 pc:left-[220px] pc:top-0 pc:mx-auto pc:my-0 pc:h-dvh'
        }
      >
        {conEscena && tabla && (
          <EscenaIntroduccion
            titulo={t(`secciones.v${seccion}`)}
            etiquetas={[
              ...tabla.en.map((slug) => t(`subs.${slug}`)),
              t('objetivo.boton'),
              t('eventos.boton'),
              t('eventos.enlace')
            ]}
            enlaces={[
              ...tabla.en.map((_, i) => rutaDe(language, seccion, i)),
              ...[OBJETIVO, EVENTOS, CONTACTO].map((i) => rutaDe(language, i))
            ]}
            aviso={{
              titulo: t('aviso.portada'),
              edad: t('aviso.edad'),
              texto: t('aviso.texto'),
              plazo: t('aviso.plazo')
            }}
            alPulsar={(i) => {
              if (i < tabla.en.length) elegirSub(i)
              else if (i === tabla.en.length) elegirSeccion(OBJETIVO)
              else if (i === tabla.en.length + 1) elegirSeccion(EVENTOS)
              else irAContacto()
            }}
            alContactar={irAContacto}
          />
        )}

        {!conEscena && !sinMedia && enEventos && (
          <PantallaEventos alContactar={irAContacto} />
        )}

        {!conEscena && !sinMedia && enSolteros && <PantallaSolteros alContactar={irAContacto} />}

        {!conEscena && !sinMedia && enComida && <PantallaComida alContactar={irAContacto} />}
        {!conEscena && !sinMedia && enMusica && <PantallaMusica alContactar={irAContacto} />}
        {!conEscena && !sinMedia && enAforo && <PantallaAforo alContactar={irAContacto} />}
        {!conEscena && !sinMedia && enChimenea && <PantallaChimenea alContactar={irAContacto} />}

        {!conEscena && !sinMedia && enTransporte && <PantallaTransporte alContactar={irAContacto} />}

        {!conEscena && !sinMedia && enObjetivo && <PantallaObjetivo alContactar={irAContacto} />}

        {!conEscena && !sinMedia && enEquipo && <PantallaEquipo alContactar={irAContacto} />}

        {!conEscena && !sinMedia && enNormas && <PantallaNormas alContactar={irAContacto} />}

        {!conEscena && !sinMedia && enFotos && <PantallaFotos key={visita} alContactar={irAContacto} />}

        {!conEscena && !sinMedia && enRedes && <PantallaRedes key={visita} alContactar={irAContacto} />}

        {!conEscena && !sinMedia && enUbicacion && <PantallaUbicacion alContactar={irAContacto} />}

        {!conEscena && !sinMedia && enContacto && (
          <PantallaContacto />
        )}

        {!conEscena && !sinMedia && rutaSub && PANELES[rutaSub] && (
          <PantallaPaneles
            key={rutaSub}
            ruta={rutaSub}
            paneles={PANELES[rutaSub]}
            alContactar={irAContacto}
          />
        )}
      </div>

      <a
        {...enlaceA(rutaDe(language, 0), () => elegirSeccion(0))}
        aria-label={`${t('hero.title')}: ${t('secciones.v0')}`}
        style={pantallaCompleta ? undefined : { left: esEscritorio ? borde.izq : izqLogo }}
        className={[
          'logo-lateral absolute left-0 top-0 z-10 w-[78px] cursor-pointer pc:ml-[12px] pc:w-[263px]',
          SIN_BANDERA,
          intro === 'fuera' ? 'opacity-100' : 'opacity-0'
        ].join(' ')}
      >
        <img
          ref={logoCabecera}
          src={logo}
          alt=""
          width={800}
          height={800}
          className="block w-full"
        />
      </a>

      <p
        ref={sloganCabecera}
        style={estiloEslogan}
        className={[
          'slogan-lateral absolute left-[72px] right-[100px] top-[4px] z-10 mx-auto max-w-[8.55em] text-balance text-center font-display text-[length:min(27px,calc((100vw_-_var(--izq,74px)_-_112px)/8.4))] font-extrabold uppercase leading-[1.02] tracking-[-0.01em] text-crema',
          'pc:left-0 pc:ml-[12px] pc:right-auto pc:top-[226px] pc:w-[263px] pc:max-w-none pc:whitespace-pre pc:text-[18px] pc:leading-[28px]',
          intro === 'fuera' ? 'opacity-100' : 'opacity-0'
        ].join(' ')}
      >
        {t('hero.slogan')}
      </p>

      {/* El nombre completo, donde hay sitio: en el ordenador y en la tableta en vertical */}
      <p
        style={estiloEslogan}
        className={[
          'siglas-lateral absolute right-[100px] z-10 hidden text-center font-display font-bold leading-[1.15]',
          'pc:right-auto pc:ml-[12px] pc:block pc:w-[263px]',
          intro === 'fuera' ? 'opacity-100' : 'opacity-0'
        ].join(' ')}
      >
        <Siglas />
      </p>

      {intro !== 'fuera' && (
        <>
          <div
            aria-hidden="true"
            className={[
              'fixed inset-0 z-40 bg-fondo transition-opacity duration-[900ms]',
              intro === 'saliendo' ? 'opacity-0' : 'opacity-100'
            ].join(' ')}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center px-6"
          >
            {/* --caja es el ancho del archivo del logo. El dibujo ocupa el 86 %: asi se ve tan
                grande como en tajo.page y ap3c.app (todo el ancho en movil, 480px en ordenador) */}
            <div className="relative flex w-full flex-col items-center [--caja:min(calc((100vw_-_48px)*1.163),calc((100dvh_-_180px)*1.1))] pc:w-auto pc:[--caja:min(558px,calc((100dvh_-_140px)*1.1))]">
            {/* El marco ocupa la misma caja que el logo: crece y vuela con el */}
            <div
              style={intro === 'saliendo' ? { transform: viaje } : undefined}
              className={[
                'absolute left-[calc(50%_-_var(--caja)/2)] top-0 aspect-square w-[var(--caja)]',
                intro === 'dentro'
                  ? 'intro-logo origin-center'
                  : 'marco-sale origin-top-left transition-transform duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)]'
              ].join(' ')}
            >
              <div className="marco absolute inset-x-[calc(7%_-_24px)] -bottom-[39px] -top-7 bg-fondo pc:-inset-x-[130px] pc:-bottom-[90px] pc:-top-14" />
            </div>
            <img
              ref={logoIntro}
              src={logo}
              alt=""
              width={800}
              height={800}
              style={intro === 'saliendo' ? { transform: viaje } : undefined}
              className={[
                'relative w-[var(--caja)] max-w-none',
                SIN_BANDERA,
                intro === 'dentro'
                  ? 'intro-logo origin-center'
                  : 'origin-top-left transition-transform duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)]'
              ].join(' ')}
            />
            <p
              ref={sloganIntro}
              style={intro === 'saliendo' ? { transform: viajeSlogan } : undefined}
              className={[
                'slogan-intro relative -mt-[calc(var(--caja)*0.15)] w-[8.55em] origin-top-left text-balance text-center font-display text-[length:min(42px,calc((100vw_-_48px)/8.55))] font-extrabold uppercase leading-[1.02] tracking-[-0.01em] text-crema pc:-mt-[calc(var(--caja)*0.1375)] pc:w-[14.61em] pc:whitespace-pre pc:text-[length:min(48px,calc((100vw_-_48px)/14.61))] pc:leading-[1.556]',
                intro === 'dentro'
                  ? 'intro-slogan'
                  : 'transition-transform duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)]'
              ].join(' ')}
            >
              {t('hero.slogan')}
            </p>
            {/* De donde sale el nombre */}
            <p
              className={[
                'relative mt-2 max-w-[13em] text-balance text-center font-display text-[length:min(27px,calc((100vw_-_48px)/13.2))] font-bold leading-[1.15] pc:mt-0 pc:max-w-none pc:whitespace-nowrap pc:text-[length:min(36px,calc((100vw_-_48px)/20))]',
                intro === 'dentro' ? 'intro-siglas' : 'opacity-0 transition-opacity duration-300'
              ].join(' ')}
            >
              <Siglas />
            </p>
            </div>
          </div>
        </>
      )}

      {/* En el ordenador los globos llenan el hueco que queda entre los idiomas y el pie */}
      {esEscritorio && !pantallaCompleta && borde.der > 0 && (
        <div
          aria-hidden="true"
          className="globos-lado pointer-events-none absolute bottom-[118px] top-[108px] z-10"
          style={{ left: borde.der + SEPARACION, right: 12, maxWidth: borde.ancho }}
        >
          <PanelFiesta />
        </div>
      )}

      <header style={esEscritorio && !pantallaCompleta ? { left: borde.der } : undefined} className="absolute right-1 top-[5px] z-20 rounded-lg bg-fondo pc:right-auto pc:top-4">
        <LanguageSwitcher caminoEn={(idioma) => rutaDe(idioma, seccion, subActiva)} />
      </header>

      <footer
        ref={pie}
        style={
          esEscritorio && !pantallaCompleta
            ? { left: borde.der + SEPARACION, maxWidth: `calc(100vw - ${borde.der + SEPARACION + 4}px)` }
            : undefined
        } className="absolute bottom-1 left-1 right-1 z-20 flex flex-col items-center gap-y-0.5 rounded-lg font-mono text-[length:min(15px,calc((100vw_-_10px)/21.7))] leading-[1.2] tracking-[0.02em] text-muted pc:bottom-2 pc:left-2 pc:right-auto pc:items-start pc:text-left pc:text-[0.82rem] pc:leading-normal pc:tracking-[0.06em]">
        <span className="order-3 text-center pc:max-w-[279px] text-[length:min(0.68rem,2.9vw)] leading-[1.2] tracking-normal text-[#086b61] pc:text-left pc:text-[0.82rem]">{t('footer.aviso')}</span>
        <span className="order-2 flex items-center whitespace-nowrap text-[#1259c4] pc:flex-wrap pc:gap-x-1.5">
          {`©${new Date().getFullYear()}`}
          <span className="ml-1.5 pc:ml-0 pc:whitespace-normal">{t('footer.rights')}</span></span><span className="order-1 flex items-center gap-1.5 whitespace-nowrap"><strong className="text-black">By</strong><a href="https://iamjosepunto.dev" target="_blank" rel="noopener noreferrer" className="font-bold text-logo underline underline-offset-2 transition-colors hover:text-accent">IamJosePunto.dev</a>
        </span>
      </footer>
    </div>
  )
}


