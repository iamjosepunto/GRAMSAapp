// UBICACION: src/components/DatosSolteros.tsx
import { useTranslation } from 'react-i18next'

const CORAZON = 'M0 12C-16 1-13-11-6-11-2-11 0-8 0-5 0-8 2-11 6-11 13-11 16 1 0 12Z'

// Cifras y documentos de los que salen. Los textos viven en los diccionarios
// - CIS, estudio 3501, preguntas de pareja y P12R: 1.209 de 3.856 personas no tienen
//   pareja (31,4 %) y, de ellas, se declara heterosexual el 79,5 %
// - Barometro de la soledad no deseada 2024: paginas 72 y 96
const SIN_PAREJA = 3
const HETEROSEXUALES = 8
const BARRAS = [
  { clave: 'sinPareja', valor: 29, color: '#d6156a' },
  { clave: 'solas', valor: 34.5, color: '#7a28c9' }
]
const FUENTES = [
  { clave: 'cis', url: 'https://www.cis.es/documents/d/cis/es3501pareja_a' },
  { clave: 'barometro', url: 'https://www.soledades.es/sites/default/files/contenidos/Informe_Barometro%20soledad-v2.pdf' }
]

const LETRA = { fontSize: '5.7cqw', lineHeight: 1.4 }
const NOTA = { fontSize: '4.8cqw', lineHeight: 1.4 }

// Diez corazones, con tantos encendidos como personas de cada diez
function DeCadaDiez({ cuantos, color, titulo, nota }: { cuantos: number; color: string; titulo: string; nota: string }) {
  return (
    <div className="rounded-xl border-2 border-crema bg-surface text-ink" style={{ padding: '3cqw 4cqw', marginTop: '4cqw' }}>
      <svg viewBox="0 0 300 30" aria-hidden="true" className="block w-full">
        {Array.from({ length: 10 }, (_, i) => (
          <g key={i} transform={`translate(${15 + i * 30} 15)`}>
            <path className={i < cuantos ? 'latido' : undefined} style={{ animationDelay: `${i * 0.12}s` }} d={CORAZON} fill={i < cuantos ? color : '#d9d3e0'} />
          </g>
        ))}
      </svg>
      <p className="font-bold" style={{ ...LETRA, marginTop: '1.5cqw' }}>
        {titulo}
      </p>
      <p className="text-muted" style={NOTA}>
        {nota}
      </p>
    </div>
  )
}

// Los datos que explican por que los eventos se centran en las personas sin pareja
export default function DatosSolteros() {
  const { t, i18n } = useTranslation()
  const cifra = new Intl.NumberFormat(i18n.resolvedLanguage ?? 'es', { minimumFractionDigits: 1 })

  return (
    <section style={{ marginTop: '7cqw' }}>
      <h3 className="font-bold text-crema" style={{ fontSize: '6.8cqw', lineHeight: 1.3 }}>
        {t('solteros.datos.titulo')}
      </h3>
      <DeCadaDiez cuantos={SIN_PAREJA} color="#d6156a" titulo={t('solteros.datos.sinPareja.titulo')} nota={t('solteros.datos.sinPareja.nota')} />
      <DeCadaDiez cuantos={HETEROSEXUALES} color="#d6156a" titulo={t('solteros.datos.hetero.titulo')} nota={t('solteros.datos.hetero.nota')} />

      <div className="rounded-xl border-2 border-crema bg-surface text-ink" style={{ padding: '3cqw 4cqw', marginTop: '4cqw' }}>
        <p className="font-bold" style={LETRA}>
          {t('solteros.datos.soledad.titulo')}
        </p>
        <ul>
          {BARRAS.map(({ clave, valor, color }) => (
            <li key={clave} style={{ marginTop: '2.5cqw' }}>
              <span className="flex items-baseline justify-between" style={{ ...NOTA, gap: '2cqw' }}>
                <span>{t(`solteros.datos.soledad.${clave}`)}</span>
                <strong className="whitespace-nowrap" style={{ fontSize: '5.7cqw' }}>
                  {`${cifra.format(valor)}%`}
                </strong>
              </span>
              {/* La barra entera equivale al 40 % */}
              <span aria-hidden="true" className="block overflow-hidden rounded-full bg-fondo" style={{ height: '3.4cqw' }}>
                <span className="crece block h-full rounded-full" style={{ width: `${(valor / 40) * 100}%`, background: color }} />
              </span>
            </li>
          ))}
        </ul>
        <p className="text-muted" style={{ ...NOTA, marginTop: '2.5cqw' }}>
          {t('solteros.datos.soledad.nota')}
        </p>
      </div>

      <h4 className="font-bold text-ink" style={{ ...LETRA, marginTop: '5cqw' }}>
        {t('solteros.datos.fuentes.titulo')}
      </h4>
      <ol className="flex flex-col" style={{ ...NOTA, gap: '2cqw', marginTop: '1.5cqw' }}>
        {FUENTES.map(({ clave, url }, i) => (
          <li key={clave} className="flex gap-[0.45em]">
            <span>{`[${i + 1}]`}</span>
            <a href={url} target="_blank" rel="noopener noreferrer" className="min-w-0 text-[#1b2a5e] underline underline-offset-2 hover:text-accent">
              {t(`solteros.datos.fuentes.${clave}`)}
            </a>
          </li>
        ))}
      </ol>
    </section>
  )
}
