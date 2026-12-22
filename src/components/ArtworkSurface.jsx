export function ArtworkSurface({ item, className = '', showTitle = false, size = 'card' }) {
  const { palette = {}, motif = 'planet', title, subtitle, backdropUrl } = item

  const bgStyle = {
    background: `radial-gradient(circle at 75% 32%, ${palette.glow || 'rgba(99,102,241,0.3)'}, transparent 55%), linear-gradient(135deg, ${palette.from || '#0f172a'} 0%, ${palette.via || '#1e1b4b'} 52%, ${palette.to || '#090d16'} 100%)`,
  }

  return (
    <div className={`relative overflow-hidden ${className}`} style={bgStyle}>
      {backdropUrl && (
        <img
          src={backdropUrl}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      )}

      {!backdropUrl && (
        <svg
          viewBox="0 0 640 360"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full opacity-90 pointer-events-none"
          aria-hidden="true"
        >
          {motif === 'planet' && (
            <>
              <circle cx="485" cy="145" r="95" fill={palette.accent || '#2dd4bf'} opacity="0.22" />
              <circle cx="485" cy="145" r="68" fill={palette.from || '#061826'} opacity="0.72" />
              <ellipse
                cx="485"
                cy="152"
                rx="140"
                ry="24"
                fill="none"
                stroke={palette.accent || '#2dd4bf'}
                strokeWidth="3"
                opacity="0.55"
                transform="rotate(-14 485 152)"
              />
              <circle cx="140" cy="70" r="2" fill="#fff" opacity="0.7" />
              <circle cx="240" cy="48" r="1.5" fill="#fff" opacity="0.5" />
              <circle cx="330" cy="96" r="2" fill="#fff" opacity="0.6" />
              <path d="M0 300 Q180 255 340 292 T640 265 L640 360 L0 360 Z" fill="#000" opacity="0.45" />
            </>
          )}

          {motif === 'city' && (
            <>
              <rect x="330" y="95" width="44" height="265" fill="#000" opacity="0.55" />
              <rect x="385" y="55" width="58" height="305" fill="#000" opacity="0.65" />
              <rect x="455" y="120" width="50" height="240" fill="#000" opacity="0.5" />
              <rect x="515" y="75" width="66" height="285" fill="#000" opacity="0.62" />
              <rect x="398" y="80" width="6" height="12" fill={palette.accent} opacity="0.8" />
              <rect x="415" y="102" width="6" height="12" fill={palette.accent} opacity="0.55" />
              <rect x="530" y="105" width="8" height="16" fill="#fbbf24" opacity="0.65" />
              <rect x="550" y="138" width="8" height="16" fill={palette.accent} opacity="0.75" />
              <line x1="0" y1="305" x2="640" y2="305" stroke={palette.accent} strokeWidth="2" opacity="0.35" />
              <path d="M120 0 L40 360 M280 0 L200 360 M460 0 L380 360 M600 0 L520 360" stroke="#fff" strokeWidth="1" opacity="0.12" />
            </>
          )}

          {motif === 'peaks' && (
            <>
              <polygon points="220,360 390,95 560,360" fill="#000" opacity="0.45" />
              <polygon points="340,360 510,125 660,360" fill="#000" opacity="0.6" />
              <polygon points="80,360 230,175 380,360" fill="#000" opacity="0.35" />
              <circle cx="485" cy="92" r="46" fill={palette.accent} opacity="0.35" />
              <circle cx="320" cy="180" r="3.5" fill="#fef08a" opacity="0.8" />
              <circle cx="425" cy="205" r="3" fill="#fef08a" opacity="0.65" />
              <circle cx="280" cy="215" r="2.5" fill="#fef08a" opacity="0.75" />
            </>
          )}

          {motif === 'grid' && (
            <>
              <path
                d="M0 240 L640 240 M0 280 L640 280 M0 320 L640 320 M160 180 L40 360 M280 180 L210 360 M400 180 L440 360 M520 180 L620 360"
                stroke={palette.accent}
                strokeWidth="1.5"
                opacity="0.35"
              />
              <circle cx="470" cy="128" r="78" fill="none" stroke={palette.accent} strokeWidth="2.5" opacity="0.4" strokeDasharray="10 8" />
              <circle cx="470" cy="128" r="46" fill={palette.accent} opacity="0.2" />
            </>
          )}

          {motif === 'tunnel' && (
            <>
              <circle cx="430" cy="175" r="160" fill="none" stroke={palette.accent} strokeWidth="2" opacity="0.25" />
              <circle cx="430" cy="175" r="110" fill="none" stroke={palette.accent} strokeWidth="2.5" opacity="0.4" />
              <circle cx="430" cy="175" r="64" fill="none" stroke={palette.accent} strokeWidth="3" opacity="0.55" />
              <circle cx="430" cy="175" r="24" fill={palette.accent} opacity="0.45" />
              <path d="M0 320 L430 175 L640 290" stroke="#fff" strokeWidth="1.5" opacity="0.18" fill="none" />
            </>
          )}

          {(motif === 'waves' || motif === 'warm') && (
            <>
              <circle cx="495" cy="130" r="88" fill={palette.accent} opacity="0.25" />
              <path d="M0 245 Q150 185 320 245 T640 225 L640 360 L0 360 Z" fill={palette.accent} opacity="0.14" />
              <path d="M0 285 Q180 235 360 285 T640 270 L640 360 L0 360 Z" fill="#000" opacity="0.5" />
            </>
          )}
        </svg>
      )}

      {/* Atmospheric vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none" />

      {showTitle && (
        <div
          className={`absolute inset-x-0 bottom-0 flex flex-col justify-end pointer-events-none ${
            size === 'card' ? 'p-3.5' : 'p-6'
          }`}
        >
          {item.isOriginal && (
            <span className="inline-flex items-center gap-1 text-[10px] font-extrabold tracking-[0.2em] uppercase text-white/85 mb-0.5">
              <span className="text-[#e50914] font-black text-xs leading-none">S</span>
              {subtitle || 'Original'}
            </span>
          )}
          <h4
            className={`font-display tracking-wider text-white drop-shadow-md leading-none ${
              size === 'card' ? 'text-xl sm:text-2xl' : 'text-3xl sm:text-4xl'
            }`}
          >
            {title}
          </h4>
        </div>
      )}
    </div>
  )
}
