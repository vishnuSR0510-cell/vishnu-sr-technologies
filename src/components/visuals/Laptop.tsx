/** Laptop with a software/IoT dashboard on screen — vector, crisp at any size. */
export function Laptop({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 330" className={className} role="img" aria-labelledby="laptop-title">
      <title id="laptop-title">Laptop showing a modern software dashboard with device analytics</title>
      <defs>
        <linearGradient id="lp-lid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a444d" />
          <stop offset="1" stopColor="#1c2328" />
        </linearGradient>
        <linearGradient id="lp-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#141b20" />
          <stop offset="1" stopColor="#0d1215" />
        </linearGradient>
        <linearGradient id="lp-base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5b6873" />
          <stop offset="0.35" stopColor="#3a444d" />
          <stop offset="1" stopColor="#1b2126" />
        </linearGradient>
        <linearGradient id="lp-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#94a3b8" stopOpacity="0.45" />
          <stop offset="1" stopColor="#94a3b8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="lp-glare" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.07" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Lid */}
      <rect x="44" y="2" width="432" height="290" rx="16" fill="url(#lp-lid)" />
      <rect x="44.5" y="2.5" width="431" height="289" rx="15.5" fill="none" stroke="#94a3b8" strokeOpacity="0.25" />
      <circle cx="260" cy="11" r="2" fill="#0b0f12" />
      <rect x="56" y="18" width="408" height="262" rx="6" fill="url(#lp-screen)" />

      {/* Sidebar */}
      <rect x="56" y="18" width="70" height="262" rx="6" fill="#171d22" />
      <path d="M72 34 l7 12 l7-12" stroke="#94a3b8" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {[66, 86, 106, 126, 146].map((y, i) => (
        <g key={y}>
          <rect x="66" y={y} width="50" height="12" rx="4" fill={i === 0 ? "#94a3b8" : "#232b32"} fillOpacity={i === 0 ? 0.22 : 1} />
          <rect x="71" y={y + 4} width="6" height="4" rx="1.5" fill={i === 0 ? "#cbd5e1" : "#4a5560"} />
          <rect x="81" y={y + 4.5} width={i === 0 ? 28 : 22} height="3" rx="1.5" fill={i === 0 ? "#e2e8f0" : "#4a5560"} />
        </g>
      ))}
      <rect x="66" y="248" width="50" height="20" rx="6" fill="#232b32" />
      <circle cx="76" cy="258" r="5" fill="#64748b" />
      <rect x="85" y="255" width="24" height="3" rx="1.5" fill="#64748b" />

      {/* Top bar */}
      <rect x="138" y="30" width="96" height="6" rx="3" fill="#e2e8f0" fillOpacity="0.85" />
      <rect x="138" y="42" width="64" height="4" rx="2" fill="#64748b" />
      <rect x="368" y="30" width="84" height="18" rx="6" fill="#94a3b8" />
      <rect x="380" y="37" width="50" height="4" rx="2" fill="#171d22" />

      {/* KPI tiles */}
      {[138, 244, 350].map((x, i) => (
        <g key={x}>
          <rect x={x} y="58" width="98" height="46" rx="7" fill="#192026" stroke="#2b343c" />
          <rect x={x + 10} y="68" width="38" height="3.5" rx="1.75" fill="#64748b" />
          <rect x={x + 10} y="79" width={[46, 34, 52][i]} height="8" rx="3" fill="#e2e8f0" />
          <path
            d={`M${x + 62} ${96} l8 -6 l7 3 l9 -10 l6 4`}
            stroke="#94a3b8"
            strokeWidth="1.6"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}

      {/* Main chart */}
      <rect x="138" y="114" width="204" height="110" rx="8" fill="#192026" stroke="#2b343c" />
      <rect x="148" y="124" width="60" height="4" rx="2" fill="#cbd5e1" />
      {[150, 168, 186, 204].map((y) => (
        <line key={y} x1="148" x2="332" y1={y} y2={y} stroke="#2b343c" strokeDasharray="2 4" />
      ))}
      <path d="M148 200 C166 192 172 172 190 176 S214 196 232 180 S258 150 276 156 S304 172 332 140 L332 214 L148 214 Z" fill="url(#lp-area)" />
      <path d="M148 200 C166 192 172 172 190 176 S214 196 232 180 S258 150 276 156 S304 172 332 140" stroke="#cbd5e1" strokeWidth="2" fill="none" />
      <circle cx="276" cy="156" r="3.5" fill="#0d1215" stroke="#e2e8f0" strokeWidth="2" />

      {/* Device list */}
      <rect x="350" y="114" width="98" height="110" rx="8" fill="#192026" stroke="#2b343c" />
      <rect x="360" y="124" width="44" height="4" rx="2" fill="#cbd5e1" />
      {[140, 160, 180, 200].map((y, i) => (
        <g key={y}>
          <rect x="360" y={y} width="12" height="12" rx="3" fill="#232b32" />
          <rect x="378" y={y + 2} width="34" height="3" rx="1.5" fill="#94a3b8" />
          <rect x="378" y={y + 8} width="22" height="2.5" rx="1.25" fill="#4a5560" />
          <circle cx="436" cy={y + 6} r="3" fill={i === 2 ? "#4a5560" : "#94a3b8"} />
        </g>
      ))}

      {/* Bars */}
      <rect x="138" y="232" width="310" height="38" rx="8" fill="#192026" stroke="#2b343c" />
      {Array.from({ length: 22 }).map((_, i) => {
        const h = [10, 16, 12, 20, 14, 22, 18, 24, 12, 16, 20, 26, 18, 14, 22, 16, 24, 20, 12, 18, 22, 14][i];
        return <rect key={i} x={150 + i * 13.3} y={262 - h} width="7" height={h} rx="2" fill="#94a3b8" fillOpacity={i % 5 === 3 ? 0.9 : 0.35} />;
      })}

      <rect x="56" y="18" width="408" height="262" rx="6" fill="url(#lp-glare)" />

      {/* Base */}
      <path d="M8 292 H512 L504 310 Q500 318 488 318 H32 Q20 318 16 310 Z" fill="url(#lp-base)" />
      <path d="M8 292 H512" stroke="#94a3b8" strokeOpacity="0.5" />
      <path d="M220 292 H300 Q298 299 290 299 H230 Q222 299 220 292 Z" fill="#1b2126" />
      <ellipse cx="260" cy="324" rx="230" ry="5" fill="#000" fillOpacity="0.45" />
    </svg>
  );
}
