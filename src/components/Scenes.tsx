// Векторные иллюстрации-заглушки. Чтобы использовать реальные фото, укажите image в data/services.ts
// и в Gallery.tsx — иллюстрация заменится на <img>.
export function Car({ hood = false }: { hood?: boolean }) {
  return (
    <g>
      <ellipse cx="300" cy="262" rx="230" ry="12" fill="#000" opacity=".35" />
      <path d="M70 230 q0-48 40-56 l70-14 q30-44 78-46 h80 q44 2 70 40 l30 14 q36 6 36 38 v24 H70z" fill="#2B3647" />
      <path d="M200 120h70q34 2 56 34H176q8-28 24-34z" fill="#101827" opacity=".85" />
      {hood && <path d="M80 190 L150 120 L168 132 L108 196z" fill="#374357" stroke="#FF6B00" strokeWidth="2" />}
      <circle cx="140" cy="236" r="30" fill="#0B1220" /><circle cx="140" cy="236" r="14" fill="#6B7280" />
      <circle cx="420" cy="236" r="30" fill="#0B1220" /><circle cx="420" cy="236" r="14" fill="#6B7280" />
      <rect x="472" y="204" width="26" height="12" rx="6" fill="#FFD9B8" />
    </g>
  )
}

export function Cables({ spark = true }: { spark?: boolean }) {
  return (
    <g fill="none" strokeLinecap="round" strokeWidth="5">
      <path d="M118 188 C 80 230, 40 250, 20 300" stroke="#EF4444" />
      <path d="M132 192 C 100 236, 70 262, 48 304" stroke="#9CA3AF" />
      {spark && <g stroke="#FF6B00" strokeWidth="3"><path d="M118 180l-6-12M118 180l8-10M118 180l-14 2" /></g>}
    </g>
  )
}

export function Scene({ variant, className = '', preserveAspectRatio = 'xMidYMid slice' }: {
  variant: 'hero' | 'hood' | 'jump' | 'device' | 'master' | 'ev' | 'fuel' | 'wheel'
  className?: string
  preserveAspectRatio?: string
}) {
  return (
    <svg viewBox="0 0 560 320" className={className} role="img" aria-hidden="true" preserveAspectRatio={preserveAspectRatio}>
      <defs>
        <linearGradient id={`bg-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1F2937" /><stop offset="1" stopColor="#101827" />
        </linearGradient>
        <radialGradient id={`glow-${variant}`} cx=".25" cy=".6" r=".5">
          <stop offset="0" stopColor="#FF6B00" stopOpacity=".45" /><stop offset="1" stopColor="#FF6B00" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="560" height="320" fill={`url(#bg-${variant})`} />
      <rect width="560" height="320" fill={`url(#glow-${variant})`} />
      {(variant === 'hero' || variant === 'jump' || variant === 'hood') && (<><Car hood={variant !== 'jump'} /><Cables spark={variant !== 'hood'} /></>)}
      {variant === 'device' && (
        <g>
          <rect x="170" y="90" width="220" height="150" rx="22" fill="#FF6B00" />
          <rect x="190" y="112" width="180" height="46" rx="10" fill="#101827" />
          <path d="M290 118l-20 20h14l-6 14 22-22h-14z" fill="#FF6B00" />
          <circle cx="215" cy="200" r="14" fill="#101827" /><circle cx="345" cy="200" r="14" fill="#101827" />
          <path d="M215 200C150 240 120 270 90 300M345 200C410 240 440 270 470 300" stroke="#9CA3AF" strokeWidth="6" fill="none" strokeLinecap="round" />
        </g>
      )}
      {variant === 'ev' && (
        <g><g transform="translate(40 20) scale(.85)"><Car /></g>
          <path d="M440 120v70q0 16-16 16h-8" stroke="#9CA3AF" strokeWidth="6" fill="none" strokeLinecap="round" />
          <rect x="430" y="70" width="40" height="64" rx="8" fill="#FF6B00" /><path d="M452 82l-10 20h8l-4 18 14-24h-8z" fill="#101827" /></g>
      )}
      {variant === 'fuel' && (
        <g><rect x="200" y="80" width="150" height="170" rx="18" fill="#FF6B00" /><rect x="230" y="62" width="50" height="26" rx="6" fill="#E05F00" />
          <rect x="230" y="120" width="90" height="50" rx="8" fill="#101827" /><path d="M275 130l-14 18h10l-4 16 16-22h-10z" fill="#FF6B00" />
          <ellipse cx="275" cy="262" rx="110" ry="10" fill="#000" opacity=".35" /></g>
      )}
      {variant === 'wheel' && (
        <g>
          <circle cx="280" cy="170" r="104" fill="#0B1220" stroke="#374357" strokeWidth="18" />
          <circle cx="280" cy="170" r="62" fill="#9CA3AF" />
          <circle cx="280" cy="170" r="22" fill="#FF6B00" />
          <path d="M280 112v36m0 44v36m-58-58h36m44 0h36m-99-41 25 25m32 32 25 25m0-82-25 25m-32 32-25 25" stroke="#101827" strokeWidth="12" strokeLinecap="round" />
        </g>
      )}
      {variant === 'master' && (
        <g transform="translate(-40 0) scale(.9)"><Car hood /><g transform="translate(70 60)">
          <circle cx="470" cy="96" r="22" fill="#FFD9B8" /><path d="M440 230v-80q0-30 30-30t30 30v80z" fill="#FF6B00" />
          <rect x="448" y="230" width="22" height="46" fill="#0B1220" /><rect x="474" y="230" width="22" height="46" fill="#0B1220" />
        </g></g>
      )}
    </svg>
  )
}
