// UBICACION: src/components/EscenaCanguro.tsx
import { useTranslation } from 'react-i18next'

const PELO = '#ff8a3d'
const PELO_OSCURO = '#e8651a'
const CLARO = '#ffe3c4'
const TINTA = '#43203f'

function Arbusto({ x, escala }: { x: number; escala: number }) {
  return (
    <g transform={`translate(${x} 164) scale(${escala})`} fill="#1f9d55">
      <circle cx="-16" cy="-9" r="13" />
      <circle cx="16" cy="-9" r="13" />
      <circle cx="0" cy="-17" r="17" fill="#2fbf6b" />
    </g>
  )
}

// Lo que pasa por detras mientras el canguro avanza. Se pinta dos veces seguidas
// para que la vuelta no se note
function Paisaje({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <Arbusto x={36} escala={1} />
      <Arbusto x={330} escala={0.75} />
      <path d="M140 166V104" stroke="#7a8296" strokeWidth="6" strokeLinecap="round" />
      <path d="M88 84H180L198 101L180 118H88Z" fill="#0f4fb5" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
      <text x="137" y="107.5" textAnchor="middle" fontSize="18" fontWeight="700" fill="#fff">
        La Sagra
      </text>
    </g>
  )
}

// Un canguro que viene desde Australia: salta sin parar, con la maleta en la mano y su
// cria asomada a la bolsa
export default function EscenaCanguro() {
  const { t } = useTranslation()

  return (
    <svg viewBox="0 0 400 210" role="img" aria-label={t('eventos.canguro')} className="block h-auto w-full rounded-lg">
      <rect width="400" height="210" fill="#9fdcff" />
      <circle cx="346" cy="40" r="22" fill="#ffd21f" />
      <g fill="#fff">
        <path d="M40 52a13 13 0 0 1 24-7a16 16 0 0 1 29 5a10 10 0 0 1 0 20H48a10 10 0 0 1-8-18Z" />
        <path d="M250 34a9 9 0 0 1 17-5a11 11 0 0 1 20 4a7 7 0 0 1 0 14H256a7 7 0 0 1-6-13Z" />
      </g>
      <rect y="160" width="400" height="50" fill="#8edb72" />
      <g className="canguro-suelo">
        <Paisaje x={0} />
        <Paisaje x={400} />
      </g>
      <ellipse className="canguro-sombra" cx="200" cy="192" rx="52" ry="7" fill={TINTA} opacity="0.28" />

      <g className="canguro-salto">
        <g transform="translate(200 190)">
          {/* Cola */}
          <path className="canguro-cola" d="M-24 -44C-50 -34 -58 -8 -92 -8" fill="none" stroke={PELO} strokeWidth="15" strokeLinecap="round" />
          {/* Pata del fondo */}
          <path d="M2 -30L-6 -8H34" fill="none" stroke={PELO_OSCURO} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
          {/* Cuerpo, cuello y barriga */}
          <path d="M-36 -42C-38 -74 -8 -86 6 -112C12 -124 32 -122 32 -106C34 -84 34 -66 26 -44C18 -18 -32 -14 -36 -42Z" fill={PELO} />
          <path d="M14 -92C28 -88 30 -66 24 -48C18 -30 -2 -30 0 -48C2 -62 10 -72 14 -92Z" fill={CLARO} />
          {/* Cria en la bolsa */}
          <g className="canguro-cria">
            <ellipse cx="11" cy="-77" rx="4" ry="9" fill={PELO_OSCURO} transform="rotate(-14 11 -77)" />
            <ellipse cx="22" cy="-77" rx="4" ry="9" fill={PELO_OSCURO} transform="rotate(12 22 -77)" />
            <circle cx="17" cy="-62" r="11" fill={PELO_OSCURO} />
            <ellipse cx="22" cy="-58" rx="7" ry="5" fill={CLARO} />
            <circle cx="17" cy="-65" r="1.9" fill={TINTA} />
            <circle cx="26" cy="-60" r="1.9" fill={TINTA} />
          </g>
          <path d="M-1 -54C8 -49 20 -49 29 -55C28 -34 18 -24 8 -26C-2 -28 -4 -40 -1 -54Z" fill="#ffc68f" stroke={PELO_OSCURO} strokeWidth="2" strokeLinejoin="round" />
          {/* Pata de delante */}
          <path d="M-16 -22L-20 -5H24" fill="none" stroke={PELO} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="-15" cy="-36" rx="21" ry="23" fill={PELO} />
          <path d="M-2 -52C8 -42 6 -24 -4 -17" fill="none" stroke={PELO_OSCURO} strokeWidth="2.4" strokeLinecap="round" />
          {/* Cabeza */}
          <ellipse cx="13" cy="-146" rx="7" ry="19" fill={PELO} transform="rotate(-16 13 -146)" />
          <ellipse cx="13" cy="-144" rx="3.4" ry="13" fill="#ff9ec4" transform="rotate(-16 13 -144)" />
          <ellipse cx="31" cy="-147" rx="7" ry="19" fill={PELO} transform="rotate(10 31 -147)" />
          <ellipse cx="31" cy="-145" rx="3.4" ry="13" fill="#ff9ec4" transform="rotate(10 31 -145)" />
          <ellipse cx="25" cy="-119" rx="20" ry="17" fill={PELO} />
          <ellipse cx="42" cy="-112" rx="15" ry="11" fill={CLARO} />
          <ellipse cx="54" cy="-116" rx="4.5" ry="3.8" fill={TINTA} />
          <path d="M36 -107C41 -102 48 -103 52 -108" fill="none" stroke={TINTA} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="28" cy="-122" r="3.6" fill={TINTA} />
          <circle cx="29.2" cy="-123.3" r="1.2" fill="#fff" />
          {/* Brazo con la maleta */}
          <g className="canguro-maleta">
            <path d="M54 -74V-80H66V-74" fill="none" stroke={TINTA} strokeWidth="3" strokeLinejoin="round" />
            <rect x="42" y="-74" width="36" height="27" rx="4" fill="#d6156a" />
            <path d="M50 -74V-47M70 -74V-47" stroke="#ffd21f" strokeWidth="3" />
          </g>
          <path d="M20 -92C30 -84 44 -80 59 -80" fill="none" stroke={PELO_OSCURO} strokeWidth="9" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  )
}
