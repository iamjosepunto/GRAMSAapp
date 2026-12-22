// UBICACION: src/App.tsx
import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import MapaUbicacion from './components/MapaUbicacion'
import LanguageSwitcher from './components/LanguageSwitcher'
import i18next from './i18n'
import { SLUGS, leerRuta, rutaDe, subsDe } from './rutas'

// Paneles de las subrutas que se leen como carrusel. La imagen es null
// mientras el archivo no exista: asi no se piden recursos que dan 404
// entera: la imagen se ve completa, sin recortar los bordes
type Panel = { clave: string; imagen: string | null; entera?: boolean }

const PANELES: Record<string, Panel[]> = {
  'what-it-is': [
    { clave: 'p1', imagen: '/logo-gramsa.webp', entera: true },
    { clave: 'p2', imagen: '/para-quien.webp' },
    { clave: 'p3', imagen: '/particular.webp' }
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

// Galeria: cada foto es public/foto-NN.webp con su miniatura public/mini-NN.webp
const FOTOS = Array.from({ length: 16 }, (_, i) => String(i + 1).padStart(2, '0'))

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

// Separacion del menu con el borde izquierdo de la pantalla, en movil
const MARGEN_MENU = 5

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

function claseBoton(activo: boolean) {
  return [
    'volumen flex cursor-pointer items-center justify-center rounded-lg px-0 py-0 text-center font-mono text-[1em] font-bold uppercase leading-[1.15] tracking-normal',
    // Cada entrada conserva el alto de una fila de doce y el resto de la
    // columna queda vacio. El canto del volumen ocupa los 6px de debajo, dentro
    // de esa misma fila: asi el menu mide lo mismo y el canto queda a la vista
    'mb-[6px] flex-none basis-[calc(100%/12-6px)]',
    'sm:justify-start sm:px-3 sm:py-[5px] sm:text-left sm:text-[1.2rem] sm:tracking-[0.08em]',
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
  const { t } = useTranslation()
  return (
    <div className="flex-none border-t border-line/60" style={{ padding: '3.4cqw 5cqw 4.4cqw' }}>
      <button
        type="button"
        onClick={alPulsar}
        className="volumen llamada block w-full cursor-pointer rounded-2xl bg-accent text-center font-mono font-bold uppercase text-white"
        style={{ fontSize: '6.6cqw', letterSpacing: 0, lineHeight: 1.2, padding: '2.6cqw 1cqw' }}
      >
        {`${t('eventos.enlace')} >>`}
      </button>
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
          className="sin-barra flex h-full min-w-0 flex-1 flex-col overflow-y-auto"
        >
          {children}
        </div>
        <div
          ref={carril}
          aria-hidden="true"
          className={[
            'relative h-full flex-none cursor-pointer touch-none bg-line/50',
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
          <div
            className="tirador absolute inset-x-[4px] flex flex-col items-center justify-between overflow-hidden rounded-2xl bg-crema py-2 text-white"
            style={{ height: barra.alto, transform: `translateY(${barra.arriba}px)` }}
          >
            <Flecha trazo="M5 15l7-7 7 7" />
            <span className="flex w-3/5 flex-col gap-[5px]">
              {[0, 1, 2].map((n) => (
                <span key={n} className="marca block h-[4px] w-full rounded-full" />
              ))}
            </span>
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
const BOTONES_PORTADA = ['var(--color-cielo)', '#3f8a00', 'var(--color-enlace)', 'var(--color-logo)']
const BOTONES = ['var(--color-cielo)', 'var(--color-enlace)', 'var(--color-logo)']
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

// Globos que flotan bajo el menu. Los de soloAncho aparecen en el ordenador, donde
// ese hueco es mas ancho
const GLOBOS = [
  { color: '#ff4f8b', izq: '3%', arriba: '3%', retraso: '0s' },
  { color: '#4aa8ff', izq: '46%', arriba: '13%', retraso: '-1.3s' },
  { color: '#ffb700', izq: '5%', arriba: '49%', retraso: '-2.1s' },
  { color: '#19b5a5', izq: '46%', arriba: '60%', retraso: '-0.7s' },
  { color: '#7a28c9', izq: '26%', arriba: '30%', retraso: '-1.8s', soloAncho: true },
  { color: '#ff7a2f', izq: '75%', arriba: '28%', retraso: '-2.6s', soloAncho: true }
]

// Escena de INTRODUCCION: todo dibujado en codigo salvo el logo, que se trae
// del archivo. Las zonas de abajo llevan cada una a su propia subruta
function EscenaIntroduccion({
  titulo,
  etiquetas,
  aviso,
  alPulsar
}: {
  titulo: string
  aviso: { titulo: string; edad: string; texto: string }
  etiquetas: string[]
  alPulsar: (sub: number) => void
}) {
  const ALTO = 136
  const HUECO = 18
  const CANTO = 16
  const LOGO_Y = 70
  const LOGO_LADO = 720
  // El dibujo del logo acaba 80 unidades antes que su caja: la primera zona
  // aprovecha la mitad de ese aire
  const PRIMERA = LOGO_Y + LOGO_LADO - 40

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

      <image x="0" y={LOGO_Y} width={LOGO_LADO} height={LOGO_LADO} href="/logo-gramsa.webp" />

      {etiquetas.map((texto, i) => (
        <g
          key={texto}
          role="button"
          tabIndex={0}
          aria-label={texto}
          onClick={() => alPulsar(i)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              alPulsar(i)
            }
          }}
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
        </g>
      ))}

      <foreignObject x="30" y={PRIMERA + etiquetas.length * (ALTO + HUECO)} width="660" height="230">
        <div className="flex h-full w-full flex-col justify-center rounded-[34px] bg-accent px-7 font-sans text-[36px] leading-[1.22] text-white">
          <strong className="block uppercase">{aviso.titulo}</strong>
          <span>
            <strong>{aviso.edad}</strong> {aviso.texto}
          </span>
        </div>
      </foreignObject>
    </svg>
  )
}

// Aviso de evento privado: solo se entra estando en la lista
function Aviso() {
  const { t } = useTranslation()
  return (
    <div
      className="rounded-xl bg-accent text-white"
      style={{ padding: '3cqw 4cqw', marginBottom: '4cqw', fontSize: '5.7cqw', lineHeight: 1.4 }}
    >
      <strong className="block uppercase">{t('aviso.titulo')}</strong>
      <strong>{t('aviso.edad')}</strong> {t('aviso.texto')}
    </div>
  )
}

// Carrusel de una subruta: una imagen, su texto y navegacion ciclica. Las
// medidas van en cqw para que todo escale con el ancho de la caja
function Carrusel({
  ruta,
  paneles,
  alVolver,
  alContactar
}: {
  ruta: string
  paneles: Panel[]
  alVolver: (() => void) | null
  alContactar: () => void
}) {
  const { t } = useTranslation()
  const [i, setI] = useState(0)
  const total = paneles.length
  const ir = (paso: number) => setI((n) => (n + paso + total) % total)
  const panel = paneles[i]
  const base = `paneles.${ruta}.${panel.clave}`
  // El texto no aparece hasta que esta su imagen: al cambiar de panel cambia el
  // src y vuelve a esperar
  const [listaSrc, setListaSrc] = useState<string | null>(null)
  const textoVisible = !panel.imagen || listaSrc === panel.imagen

  return (
    <div
      className="relative flex h-full w-full flex-col rounded-2xl border-2 border-crema bg-surface"
      style={{ containerType: 'size' }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') ir(-1)
        if (e.key === 'ArrowRight') ir(1)
      }}
      tabIndex={0}
    >
      <div style={{ padding: '5cqw 5cqw 0' }}>
        {panel.imagen ? (
          <ImagenConAro
            src={panel.imagen}
            alt={t(`${base}.titulo`)}
            claseCaja={[
              'relative aspect-[4/3] w-full overflow-hidden rounded-xl',
              panel.entera ? 'bg-fondo' : ''
            ].join(' ')}
            claseImg={panel.entera ? 'h-full w-full object-contain p-[2cqw]' : undefined}
            alCargar={setListaSrc}
          />
        ) : (
          <div
            className="flex aspect-square w-full items-center justify-center border border-dashed border-line text-muted"
            style={{ fontSize: '3.4cqw', letterSpacing: '0.1em' }}
          >
            {panel.clave.toUpperCase()}
          </div>
        )}
      </div>

      <div className="flex-1 overflow-hidden" style={{ padding: '5cqw 5cqw 1cqw' }}>
        {textoVisible && (
          <>
            <h2
              className="font-mono uppercase text-accent"
              style={{ fontSize: '7.6cqw', letterSpacing: '0.08em', marginBottom: '2.5cqw' }}
            >
              {conMarca(t(`${base}.titulo`))}
            </h2>
            <p className="text-ink" style={{ fontSize: '6.8cqw', lineHeight: 1.5 }}>
              {t(`${base}.texto`)}
            </p>
          </>
        )}
      </div>

      <PieApuntarse alPulsar={alContactar} />

      <div
        className="flex items-center justify-between border-t border-line/60"
        style={{ padding: '2.4cqw 5cqw 3.6cqw' }}
      >
        {alVolver && (
          <BotonVolver alPulsar={alVolver} />
        )}

        <div className="ml-auto flex items-center" style={{ gap: '3cqw' }}>
          <BotonFlecha paso={-1} alPulsar={ir} />

          <div className="flex" style={{ gap: '2.2cqw' }}>
            {paneles.map((p, n) => (
              <button
                key={p.clave}
                type="button"
                onClick={() => setI(n)}
                aria-label={`${n + 1}`}
                aria-current={n === i ? 'true' : undefined}
                className={[
                  'cursor-pointer rounded-full transition-colors',
                  n === i ? 'bg-accent' : 'bg-line hover:bg-crema/60'
                ].join(' ')}
                style={{ width: '3.6cqw', height: '3.6cqw' }}
              />
            ))}
          </div>

          <BotonFlecha paso={1} alPulsar={ir} />
        </div>
      </div>
    </div>
  )
}

// Imagen con aro de carga: el aro gira hasta que el navegador termina de
// descargarla y entonces se retira. Sin esto, el hueco queda en negro
function ImagenConAro({
  src,
  alt,
  claseCaja,
  claseImg = 'h-full w-full object-cover',
  alCargar
}: {
  src: string
  alt: string
  claseCaja: string
  claseImg?: string
  alCargar?: (src: string) => void
}) {
  // Se guarda QUE imagen termino de cargar, no un simple si o no: al pasar de
  // panel cambia el src y el aro vuelve solo, sin desmontar el componente
  const [cargadaSrc, setCargadaSrc] = useState<string | null>(null)
  const cargada = cargadaSrc === src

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
        src={src}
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

// Un dato de Telegram con su boton de copiar al lado
function DatoTelegram({ etiqueta, valor }: { etiqueta: string; valor: string }) {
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
    <div style={{ marginTop: '4cqw' }}>
      <p className="font-bold text-ink" style={{ fontSize: '5.2cqw', lineHeight: 1.3 }}>
        {etiqueta}
      </p>
      <div className="flex items-center justify-between" style={{ gap: '2.5cqw', marginTop: '1cqw' }}>
        <span
          className="min-w-0 break-all font-mono font-medium text-crema"
          style={{ fontSize: '4.7cqw', lineHeight: 1.25 }}
        >
          {valor}
        </span>
        <button
          type="button"
          onClick={copiar}
          aria-label={`${t('contacto.copiar')} ${valor}`}
          className="volumen volver flex-none cursor-pointer rounded-lg bg-enlace font-mono font-bold uppercase text-white"
          style={{ fontSize: '4.7cqw', lineHeight: 1.1, padding: '2cqw 2.6cqw', minWidth: '22cqw' }}
        >
          {copiado ? t('contacto.copiado') : t('contacto.copiar')}
        </button>
      </div>
    </div>
  )
}

// Cartel que se mueve: no se pulsa, senala al boton que tiene encima
function Cartel({ texto }: { texto: string }) {
  return (
    <div className="cartel flex flex-col items-center" style={{ marginTop: '4cqw' }}>
      <svg viewBox="0 0 80 44" aria-hidden="true" style={{ width: '21cqw' }}>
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
      style={{ fontSize: '5.2cqw', lineHeight: 1.3, padding: '2.6cqw 3cqw', marginTop: '4cqw' }}
    >
      {t('contacto.aviso')}
    </p>
    <DatoTelegram etiqueta={t('contacto.usuario')} valor={TELEGRAM} />
    <DatoTelegram etiqueta={t('contacto.direccion')} valor={`t.me/${TELEGRAM.slice(1)}`} />

    <a
      href={`https://t.me/${TELEGRAM.slice(1)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="volumen llamada flex items-center justify-center rounded-2xl bg-accent font-mono font-bold uppercase text-white"
      style={{ gap: '3cqw', marginTop: '7cqw', padding: '3cqw 2cqw', fontSize: '6.4cqw', lineHeight: 1.2 }}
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

    <Cartel texto={t('contacto.cartel')} />
    </>
  )
}

// Pantalla de ubicacion: donde esta el local, con el mapa animado
function PantallaUbicacion({ alContactar }: { alContactar: () => void }) {
  const { t } = useTranslation()

  return (
    <Desplazable pie={<PieApuntarse alPulsar={alContactar} />}>
      <div style={{ padding: '4cqw 6cqw 3cqw' }}>
        <h2
          className="font-mono uppercase text-accent"
          style={{ fontSize: '7.6cqw', letterSpacing: '0.08em', marginBottom: '3cqw' }}
        >
          {t('ubicacion.titulo')}
        </h2>
        <p className="text-ink" style={{ fontSize: '6.8cqw', lineHeight: 1.45 }}>
          {t('ubicacion.texto')}
        </p>
        <MapaUbicacion />
      </div>
    </Desplazable>
  )
}

// Pantalla de la seccion de contacto: texto y la direccion como enlace
function PantallaContacto() {
  const { t } = useTranslation()

  return (
    <Desplazable>
      <div style={{ padding: '4cqw 6cqw 3cqw' }}>
        <h2
          className="font-mono uppercase text-accent"
          style={{ fontSize: '7.6cqw', letterSpacing: '0.08em', marginBottom: '3cqw' }}
        >
          {t('contacto.titulo')}
        </h2>
        <Aviso />
        <p className="text-ink" style={{ fontSize: '6.8cqw', lineHeight: 1.5 }}>
          {t('contacto.texto')}
        </p>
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
        style={{ fontSize: '6.8cqw', lineHeight: 1.3, marginBottom: '4cqw' }}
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
                  style={{ width: '9cqw', height: '9cqw', fontSize: '5.7cqw', background: color }}
                >
                  {i + 1}
                </span>
                {!ultima && <span className="w-[3px] flex-1 bg-line" />}
              </div>
              <div className="min-w-0" style={{ paddingBottom: ultima ? 0 : '5cqw' }}>
                <h4 className="font-bold text-ink" style={{ fontSize: '5.7cqw', lineHeight: 1.3 }}>
                  {fase.nombre}
                </h4>
                <p className="text-ink" style={{ fontSize: '5.2cqw', lineHeight: 1.45 }}>
                  {fase.texto}
                </p>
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
        style={{ fontSize: '6.8cqw', lineHeight: 1.3, marginBottom: '4cqw' }}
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
              style={{ fontSize: '5.7cqw', lineHeight: 1.3, marginTop: '2.5cqw' }}
            >
              {espacio.nombre}
            </h4>
            <p className="text-ink" style={{ fontSize: '5.2cqw', lineHeight: 1.45 }}>
              {espacio.texto}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}

// Pantalla de la seccion de eventos: el proximo evento con su fecha
// Tabla de turnos del evento: hay que avisar de antemano a cual se quiere asistir
function Turnos() {
  const { t } = useTranslation()
  const cabecera = t('eventos.turnos.cabecera', { returnObjects: true }) as string[]
  const turnos = t('eventos.turnos.lista', { returnObjects: true }) as {
    nombre: string
    empieza: string
    termina: string
  }[]
  const fondos = ['#fff3cf', '#efe3ff']
  const celda = { padding: '3cqw 1cqw' }

  return (
    <div style={{ marginTop: '4cqw' }}>
      <div className="overflow-hidden rounded-xl border-2 border-crema">
        <table className="w-full border-collapse text-center text-ink" style={{ fontSize: '6cqw', lineHeight: 1.25 }}>
          <thead>
            <tr className="bg-logo text-white" style={{ fontSize: '5.4cqw' }}>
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
      <p
        className="font-bold text-ink"
        style={{ fontSize: '6.2cqw', lineHeight: 1.45, marginTop: '4cqw' }}
      >
        {t('eventos.turnos.aviso')}
      </p>
    </div>
  )
}

function PantallaEventos({ alContactar }: { alContactar: () => void }) {
  const { t } = useTranslation()
  // El texto espera a que la imagen este descargada
  const [lista, setLista] = useState(false)

  return (
    <Desplazable pie={<PieApuntarse alPulsar={alContactar} />}>
      <ImagenConAro
        src="/baile.webp"
        alt={t('eventos.titulo')}
        claseCaja="relative mt-[5cqw] h-[24cqh] w-full shrink-0"
        alCargar={() => setLista(true)}
      />
      <div style={{ padding: '6cqw' }}>
        {lista && (
          <>
            <h2
              className="font-mono uppercase text-accent"
              style={{ fontSize: '7.6cqw', letterSpacing: '0.08em', marginBottom: '4cqw' }}
            >
              {t('eventos.titulo')}
            </h2>
            <p
              className="font-mono text-crema"
              style={{ fontSize: '6.7cqw', lineHeight: 1.35, marginBottom: '4cqw' }}
            >
              {t('eventos.fecha')}
            </p>
            <Aviso />
            <p className="text-ink" style={{ fontSize: '6.8cqw', lineHeight: 1.5 }}>
              {t('eventos.texto')}
            </p>
            <Turnos />
            <p
              className="rounded-xl text-center font-bold text-ink"
              style={{ background: '#ffb700', fontSize: '6.4cqw', lineHeight: 1.3, padding: '3cqw 4cqw', marginTop: '5cqw' }}
            >
              {t('eventos.origen')}
            </p>
            <PlanEvento />
            <NuestroLocal />
            <p
              className="font-bold text-ink"
              style={{ fontSize: '5.7cqw', lineHeight: 1.45, marginTop: '5cqw' }}
            >
              {t('eventos.plan.nota')}
            </p>
          </>
        )}
      </div>
    </Desplazable>
  )
}

// Pantalla de normas: los textos y las listas viven en los diccionarios
const GRUPOS_NORMAS = ['prohibido', 'respeto', 'local'] as const

function PantallaNormas({ alContactar }: { alContactar: () => void }) {
  const { t } = useTranslation()

  return (
    <Desplazable pie={<PieApuntarse alPulsar={alContactar} />}>
      <div style={{ padding: '6cqw' }}>
        <h2
          className="font-mono uppercase text-accent"
          style={{ fontSize: '7.6cqw', letterSpacing: '0.08em', lineHeight: 1.25, marginBottom: '4cqw' }}
        >
          {t('normas.titulo')}
        </h2>

        <div
          className="rounded-xl bg-accent text-white"
          style={{ padding: '3cqw 4cqw', fontSize: '5.7cqw', lineHeight: 1.4 }}
        >
          <strong className="block uppercase">{t('normas.expulsion.titulo')}</strong>
          {t('normas.expulsion.texto')}
        </div>

        {GRUPOS_NORMAS.map((grupo) => {
          const lista = t(`normas.grupos.${grupo}.lista`, { returnObjects: true }) as string[]
          const prohibido = grupo === 'prohibido'
          return (
            <section key={grupo} style={{ marginTop: '7cqw' }}>
              <h3
                className="font-bold text-crema"
                style={{ fontSize: '6.8cqw', lineHeight: 1.3, marginBottom: '3cqw' }}
              >
                {t(`normas.grupos.${grupo}.titulo`)}
              </h3>
              <ul className="flex flex-col" style={{ gap: '2.6cqw' }}>
                {lista.map((norma) => (
                  <li
                    key={norma}
                    className="flex text-ink"
                    style={{ gap: '3cqw', fontSize: '5.7cqw', lineHeight: 1.45 }}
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

        <p
          className="font-bold text-ink"
          style={{ fontSize: '5.7cqw', lineHeight: 1.45, marginTop: '7cqw' }}
        >
          {t('normas.cierre')}
        </p>
      </div>
    </Desplazable>
  )
}

// Pantalla de fotos y videos: miniaturas y, al pulsar una, la foto ampliada con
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
            style={{ fontSize: '5.7cqw', letterSpacing: '0.08em', marginTop: '4cqw' }}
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
        <h2
          className="font-mono uppercase text-accent"
          style={{ fontSize: '7.6cqw', letterSpacing: '0.08em', marginBottom: '4cqw' }}
        >
          {t('fotos.titulo')}
        </h2>
        <p className="text-ink" style={{ fontSize: '6.8cqw', lineHeight: 1.5 }}>
          {t('fotos.texto')}
        </p>
        <h2
          className="font-mono uppercase text-accent"
          style={{ fontSize: '7.6cqw', letterSpacing: '0.08em', marginTop: '6cqw', marginBottom: '4cqw' }}
        >
          {t('fotos.fotos')}
        </h2>
        <div className="grid grid-cols-2" style={{ gap: '3cqw' }}>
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

        <h2
          className="font-mono uppercase text-accent"
          style={{ fontSize: '7.6cqw', letterSpacing: '0.08em', marginTop: '9cqw', marginBottom: '4cqw' }}
        >
          {t('fotos.videos')}
        </h2>
        <div
          className="flex flex-col items-center rounded-xl border-2 border-dashed border-crema bg-fondo text-center"
          style={{ gap: '3cqw', padding: '6cqw 4cqw' }}
        >
          <svg viewBox="0 0 64 48" aria-hidden="true" className="text-crema" style={{ width: '20cqw' }}>
            <rect x="3" y="3" width="58" height="42" rx="9" fill="none" stroke="currentColor" strokeWidth="5" />
            <path d="M26 15v18l16-9Z" fill="currentColor" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
          </svg>
          <p className="font-bold uppercase text-ink" style={{ fontSize: '5.7cqw', lineHeight: 1.35 }}>
            {t('fotos.sinVideos')}
          </p>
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
          style={{ fontSize: '6.8cqw', lineHeight: 1.3, marginBottom: '3cqw' }}
        >
          {titulo}
        </h3>
      )}
      {dibujo && <DibujoObjetivo nombre={dibujo} />}
      <div className="flex flex-col" style={{ gap: '4cqw', marginTop: dibujo ? '4cqw' : 0 }}>
        {textos.map((texto, i) => (
          <div key={texto}>
            {dibujos[i] && <DibujoObjetivo nombre={dibujos[i]} />}
            <p
              className="text-ink"
              style={{ fontSize: '6.2cqw', lineHeight: 1.5, marginTop: dibujos[i] ? '3cqw' : 0 }}
            >
              {texto}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

// Ilustracion de la pantalla de objetivo: public/objetivo-<nombre>.webp
function DibujoObjetivo({ nombre }: { nombre: string }) {
  const { t } = useTranslation()
  return (
    <img
      src={`/objetivo-${nombre}.webp`}
      alt={t(`objetivo.imagenes.${nombre}`)}
      width={1200}
      height={800}
      className="aspect-[3/2] w-full rounded-xl object-cover"
      style={{ marginTop: '5cqw' }}
    />
  )
}

// Pantalla de objetivo: el problema que mueve al grupo
function PantallaObjetivo({ alContactar }: { alContactar: () => void }) {
  const { t } = useTranslation()
  const lista = (clave: string) => t(`objetivo.${clave}`, { returnObjects: true }) as string[]

  return (
    <Desplazable pie={<PieApuntarse alPulsar={alContactar} />}>
      <div style={{ padding: '6cqw' }}>
        <h2
          className="font-mono uppercase text-accent"
          style={{ fontSize: '7.6cqw', letterSpacing: '0.04em', lineHeight: 1.25, marginBottom: '5cqw' }}
        >
          {t('objetivo.titulo')}
        </h2>
        <p className="font-bold text-ink" style={{ fontSize: '7.4cqw', lineHeight: 1.35 }}>
          {t('objetivo.entrada')}
        </p>
        <DibujoObjetivo nombre="sofa" />
        <BloqueObjetivo textos={lista('sociedad')} />
        <BloqueObjetivo titulo={t('objetivo.puertas.titulo')} textos={lista('puertas.textos')} dibujos={['divorcio', 'viudez', 'solteria']} />
        <p
          className="rounded-xl bg-accent font-bold text-white"
          style={{ fontSize: '7cqw', lineHeight: 1.35, padding: '5cqw', marginTop: '7cqw' }}
        >
          {t('objetivo.cita')}
        </p>
        <BloqueObjetivo titulo={t('objetivo.granito.titulo')} textos={lista('granito.textos')} dibujo="mesa" dibujos={['', 'charla']} />
        <p
          className="rounded-xl text-center font-bold text-ink"
          style={{ background: '#ffb700', fontSize: '7cqw', lineHeight: 1.3, padding: '4cqw', marginTop: '7cqw' }}
        >
          {t('objetivo.cierre')}
        </p>
      </div>
    </Desplazable>
  )
}

// Pantalla de equipo: invita a formar parte de relaciones publicas
function PantallaEquipo({ alContactar }: { alContactar: () => void }) {
  const { t } = useTranslation()
  const bloques = t('equipo.bloques', { returnObjects: true }) as {
    dibujo: string
    titulo: string
    texto: string
    imagen: string
  }[]

  return (
    <Desplazable pie={<PieApuntarse alPulsar={alContactar} />}>
      <ImagenConAro
        src="/equipo.webp"
        alt={t('equipo.imagen')}
        claseCaja="relative aspect-[4/3] w-full shrink-0"
      />
      <div style={{ padding: '5cqw 6cqw' }}>
        <h2
          className="font-mono uppercase text-accent"
          style={{ fontSize: '7.6cqw', letterSpacing: '0.04em', lineHeight: 1.25, marginBottom: '3cqw' }}
        >
          {t('equipo.titulo')}
        </h2>
        <p className="text-ink" style={{ fontSize: '6.8cqw', lineHeight: 1.5 }}>
          {t('equipo.texto')}
        </p>
        {bloques.map((b) => (
          <section key={b.dibujo} style={{ marginTop: '6cqw' }}>
            <img
              src={`/equipo-${b.dibujo}.webp`}
              alt={b.imagen}
              width={1200}
              height={800}
              className="aspect-[3/2] w-full rounded-xl object-cover"
            />
            <h3
              className="font-bold text-crema"
              style={{ fontSize: '6.8cqw', lineHeight: 1.3, margin: '3cqw 0 2cqw' }}
            >
              {b.titulo}
            </h3>
            <p className="text-ink" style={{ fontSize: '6.2cqw', lineHeight: 1.5 }}>
              {b.texto}
            </p>
          </section>
        ))}
        <button
          type="button"
          onClick={alContactar}
          className="volumen volver block w-full cursor-pointer rounded-2xl bg-enlace text-center font-mono font-bold uppercase text-white"
          style={{ fontSize: '6.6cqw', lineHeight: 1.2, padding: '2.6cqw 1cqw', marginTop: '5cqw' }}
        >
          {`${t('equipo.boton')} >>`}
        </button>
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
        <h2
          className="font-mono uppercase text-accent"
          style={{ fontSize: '7.6cqw', letterSpacing: '0.04em', lineHeight: 1.25, marginTop: '7cqw' }}
        >
          {t('redes.obras.titulo')}
        </h2>
        <p className="font-bold text-crema" style={{ fontSize: '6.7cqw', marginTop: '2cqw' }}>
          {nombre}
        </p>
        <p className="text-ink" style={{ fontSize: '6.8cqw', lineHeight: 1.5, marginTop: '3cqw' }}>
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
      <ImagenConAro
        src="/redes.webp"
        alt={t('redes.titulo')}
        claseCaja="relative mt-[5cqw] h-[14cqh] w-full shrink-0"
        alCargar={() => setLista(true)}
      />
      <div style={{ padding: '6cqw' }}>
        {lista && (
          <>
            <h2
              className="font-mono uppercase text-accent"
              style={{ fontSize: '7.6cqw', letterSpacing: '0.08em', marginBottom: '4cqw' }}
            >
              {t('redes.titulo')}
            </h2>
            <p className="text-ink" style={{ fontSize: '6.8cqw', lineHeight: 1.5 }}>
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
                      style={{ fontSize: '5.7cqw', letterSpacing: '0.08em' }}
                    >
                      {conMarca(`${nombre} >>`)}
                    </span>
                    <span className="block break-all text-ink" style={{ fontSize: '4.7cqw' }}>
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
    const consulta = window.matchMedia('(min-width: 640px)')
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

  // Las subrutas a las que solo se llega desde la escena no tienen entrada en el
  // menu izquierdo: el boton del carrusel es su unica salida de vuelta
  const volverAEscena = () => {
    mostrar(seccion, null)
    window.history.pushState(null, '', rutaDe(language, seccion, null))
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
  const estiloMenu = pantallaCompleta
    ? undefined
    : esEscritorio
      ? { left: borde.izq }
      : borde.zona > 0
        ? { left: MARGEN_MENU, width: anchoMenu, fontSize: Math.min(17, (anchoMenu - 3) / 4.8) }
        : undefined

  const tabla = subsDe(seccion)
  // Sin subruta elegida: las secciones con escena la muestran, las de submenu no
  // tienen nada propio que ensenar
  const conEscena = subActiva === null && tabla !== null && !abreSubmenu(seccion)
  const sinMedia = subActiva === null && tabla !== null && abreSubmenu(seccion)

  const rutaSub = subActiva !== null && tabla ? tabla.en[subActiva] : null
  // Eventos no tiene subrutas: es una sola pantalla
  const enEventos = SLUGS.en[seccion] === 'events' && subActiva === null
  // Normas tampoco tiene subrutas
  const enNormas = SLUGS.en[seccion] === 'rules' && subActiva === null
  // Fotos y videos tampoco tiene subrutas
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
          'absolute bottom-[70px] left-0 top-[66px] z-10 flex w-[70px] flex-col sm:bottom-[60px] sm:top-[329px] sm:w-[279px] sm:pl-3 sm:pr-1',
          pantallaCompleta ? 'hidden' : ''
        ].join(' ')}
      >
        {enSubmenu
          ? menuSubs.map((entrada, i) => {
              const activo = entrada.sub !== null && entrada.sub === subActiva
              return (
                <button
                  key={entrada.clave}
                  type="button"
                  onClick={() => (entrada.sub === null ? salirDelSubmenu() : elegirSub(entrada.sub))}
                  aria-current={activo ? 'true' : undefined}
                  className={claseBoton(activo)}
                >
                  <span className={i === 0 ? undefined : 'min-w-0 hyphens-manual'}>
                    {entrada.sub === null ? `<< ${t(entrada.clave)}` : t(entrada.clave)}
                  </span>
                </button>
              )
            })
          : SLUGS.en.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => elegirSeccion(i)}
                aria-current={i === seccion ? 'true' : undefined}
                className={claseBoton(i === seccion)}
              >
                <span
                  className={[
                    'min-w-0 hyphens-manual',
                    // Una palabra de nueve letras cabe apretando el espaciado, sin tocar la letra
                    /\S{9}/.test(t(`secciones.v${i}`)) ? '-tracking-[0.07em] sm:tracking-[0.08em]' : ''
                  ].join(' ')}
                >
                  {abreSubmenu(i) ? `${t(`secciones.v${i}`)} >>` : t(`secciones.v${i}`)}
                </span>
              </button>
            ))}
        <div aria-hidden="true" className="pointer-events-none relative mt-2 min-h-0 flex-1 overflow-hidden">
          {GLOBOS.map((globo) => (
            <svg
              key={globo.color + globo.izq}
              viewBox="0 0 60 132"
              className={['globo absolute h-[36%]', globo.soloAncho ? 'hidden sm:block' : ''].join(' ')}
              style={{ left: globo.izq, top: globo.arriba, animationDelay: globo.retraso }}
            >
              <path d="M30 74 q-9 14 0 28 t0 28" fill="none" stroke="var(--color-muted)" strokeWidth="2" />
              <path d="M30 66l-7 11h14Z" fill={globo.color} />
              <ellipse cx="30" cy="36" rx="26" ry="33" fill={globo.color} />
              <ellipse cx="21" cy="23" rx="6" ry="10" fill="#fff" opacity="0.55" transform="rotate(20 21 23)" />
            </svg>
          ))}
        </div>
      </nav>

      <div
        ref={zonaImagen}
        className={
          pantallaCompleta
            ? 'fixed inset-0 z-40 bg-fondo'
            : 'absolute bottom-[74px] left-[70px] right-0 top-[58px] my-auto ml-auto mr-1 aspect-[720/1606] h-[min(calc(100dvh-132px),calc((100vw-74px)*2.2306))] sm:bottom-0 sm:left-[220px] sm:top-0 sm:mx-auto sm:my-0 sm:h-dvh'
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
            aviso={{ titulo: t('aviso.portada'), edad: t('aviso.edad'), texto: t('aviso.texto') }}
            alPulsar={(i) => {
              if (i < tabla.en.length) elegirSub(i)
              else if (i === tabla.en.length) elegirSeccion(OBJETIVO)
              else if (i === tabla.en.length + 1) elegirSeccion(EVENTOS)
              else irAContacto()
            }}
          />
        )}

        {!conEscena && !sinMedia && enEventos && (
          <PantallaEventos alContactar={irAContacto} />
        )}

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
          <Carrusel
            key={rutaSub}
            ruta={rutaSub}
            paneles={PANELES[rutaSub]}
            alVolver={abreSubmenu(seccion) ? null : volverAEscena}
            alContactar={irAContacto}
          />
        )}
      </div>

      <button
        type="button"
        onClick={() => elegirSeccion(0)}
        aria-label={`${t('hero.title')}: ${t('secciones.v0')}`}
        style={esEscritorio && !pantallaCompleta ? { left: borde.izq } : undefined}
        className={[
          'absolute left-0 top-0 z-10 w-[68px] cursor-pointer sm:ml-[14px] sm:w-[263px]',
          intro === 'fuera' ? 'opacity-100' : 'opacity-0'
        ].join(' ')}
      >
        <img
          ref={logoCabecera}
          src="/logo-gramsa.webp"
          alt=""
          width={800}
          height={800}
          className="block w-full"
        />
      </button>

      <p
        ref={sloganCabecera}
        style={esEscritorio && !pantallaCompleta ? { left: borde.izq } : undefined}
        className={[
          'absolute left-[72px] right-[110px] top-[24px] z-10 whitespace-pre text-center font-mono text-[length:min(1.15rem,calc((100vw_-_186px)/14.2))] font-bold uppercase leading-snug tracking-normal text-crema',
          'sm:left-0 sm:ml-[14px] sm:right-auto sm:top-[236px] sm:w-[263px] sm:text-[1.18rem] sm:tracking-[0em]',
          intro === 'fuera' ? 'opacity-100' : 'opacity-0'
        ].join(' ')}
      >
        {t('hero.slogan')}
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
            <div className="relative flex w-full flex-col items-center sm:w-auto">
            {/* El marco ocupa la misma caja que el logo: crece y vuela con el */}
            <div
              style={intro === 'saliendo' ? { transform: viaje } : undefined}
              className={[
                'absolute inset-x-0 top-0 aspect-square',
                intro === 'dentro'
                  ? 'intro-logo origin-center'
                  : 'marco-sale origin-top-left transition-transform duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)]'
              ].join(' ')}
            >
              <div className="marco absolute -inset-x-6 -bottom-[34px] -top-7 bg-fondo sm:-inset-x-20 sm:-bottom-[74px] sm:-top-14" />
            </div>
            <img
              ref={logoIntro}
              src="/logo-gramsa.webp"
              alt=""
              width={800}
              height={800}
              style={intro === 'saliendo' ? { transform: viaje } : undefined}
              className={[
                'relative w-full max-w-none sm:w-[480px]',
                intro === 'dentro'
                  ? 'intro-logo origin-center'
                  : 'origin-top-left transition-transform duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)]'
              ].join(' ')}
            />
            <p
              ref={sloganIntro}
              style={intro === 'saliendo' ? { transform: viajeSlogan } : undefined}
              className={[
                'relative -mt-9 origin-top-left whitespace-pre-line text-center font-mono text-base font-bold uppercase leading-relaxed tracking-[0.2em] text-crema sm:text-2xl',
                intro === 'dentro'
                  ? 'intro-slogan'
                  : 'transition-transform duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)]'
              ].join(' ')}
            >
              {t('hero.slogan')}
            </p>
            </div>
          </div>
        </>
      )}

      <header style={esEscritorio && !pantallaCompleta ? { left: borde.der } : undefined} className="absolute right-1 top-[21px] z-20 rounded-lg bg-fondo sm:right-auto sm:top-4">
        <LanguageSwitcher />
      </header>

      <footer
        ref={pie}
        style={
          esEscritorio && !pantallaCompleta
            ? { left: borde.der + SEPARACION, maxWidth: borde.ancho }
            : undefined
        } className="absolute bottom-1 left-1 right-1 z-20 flex flex-col items-center gap-y-0.5 rounded-lg bg-fondo font-mono text-[0.78rem] tracking-[0.06em] text-muted sm:bottom-2 sm:left-2 sm:right-auto sm:items-start sm:text-left sm:text-[0.82rem]">
        <span className="order-3 text-center text-[length:min(0.68rem,2.9vw)] leading-[1.2] tracking-normal text-ink sm:text-left sm:text-[0.82rem]">{t('footer.aviso')}</span>
        <span className="order-2 flex items-center whitespace-nowrap">
          {`©${new Date().getFullYear()}`}
          <span className="ml-1.5 text-[0.68rem] sm:text-[0.82rem]">{t('footer.rights')}</span></span><span className="order-1 flex items-center gap-1.5 whitespace-nowrap">By<a href="https://iamjosepunto.github.io" target="_blank" rel="noopener noreferrer" className="text-crema transition-colors hover:text-accent">IamJosePunto.GitHub.io</a>
        </span>
      </footer>
    </div>
  )
}


