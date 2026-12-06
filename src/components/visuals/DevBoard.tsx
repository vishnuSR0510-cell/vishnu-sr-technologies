/** ESP32 / Arduino-inspired microcontroller development board. */
export function DevBoard({ className, id = "db" }: { className?: string; id?: string }) {
  const pins = Array.from({ length: 15 });
  return (
    <svg viewBox="0 0 300 150" className={className} role="img" aria-labelledby={`${id}-title`}>
      <title id={`${id}-title`}>ESP32-style microcontroller development board with Wi-Fi module and header pins</title>
      <defs>
        <linearGradient id={`${id}-pcb`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#262f37" />
          <stop offset="1" stopColor="#141a1f" />
        </linearGradient>
        <linearGradient id={`${id}-shield`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e2e8f0" />
          <stop offset="0.5" stopColor="#94a3b8" />
          <stop offset="1" stopColor="#cbd5e1" />
        </linearGradient>
        <linearGradient id={`${id}-pin`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e2e8f0" />
          <stop offset="1" stopColor="#7c8a9b" />
        </linearGradient>
        <radialGradient id={`${id}-led`}>
          <stop offset="0" stopColor="#f8fafc" />
          <stop offset="0.4" stopColor="#cbd5e1" />
          <stop offset="1" stopColor="#94a3b8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* PCB */}
      <rect x="4" y="8" width="292" height="134" rx="10" fill="#000" fillOpacity="0.35" transform="translate(4 6)" />
      <rect x="4" y="4" width="292" height="134" rx="10" fill={`url(#${id}-pcb)`} stroke="#94a3b8" strokeOpacity="0.35" />
      {[14, 286].map((cx) => [16, 126].map((cy) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r="5" fill="#0d1215" stroke="#94a3b8" strokeOpacity="0.6" strokeWidth="1.5" />
        </g>
      )))}

      {/* Traces */}
      <g stroke="#94a3b8" strokeOpacity="0.28" strokeWidth="1.2" fill="none">
        <path d="M60 30 V48 H96" />
        <path d="M74 30 V40 H110 V56" />
        <path d="M200 30 V44 H176" />
        <path d="M216 30 V52 H190 V60" />
        <path d="M60 112 V96 H100" />
        <path d="M230 112 V92 H196" />
        <path d="M244 112 V100 H262 V72" />
        <path d="M40 70 H70" />
      </g>

      {/* Header pin rows */}
      {pins.map((_, i) => (
        <g key={`t${i}`}>
          <rect x={46 + i * 14} y="14" width="10" height="10" rx="1.5" fill="#0d1215" />
          <rect x={48.5 + i * 14} y="16.5" width="5" height="5" rx="1" fill={`url(#${id}-pin)`} />
          <rect x={46 + i * 14} y="118" width="10" height="10" rx="1.5" fill="#0d1215" />
          <rect x={48.5 + i * 14} y="120.5" width="5" height="5" rx="1" fill={`url(#${id}-pin)`} />
        </g>
      ))}

      {/* Wi-Fi module with metal shield and PCB antenna */}
      <rect x="112" y="38" width="94" height="66" rx="4" fill="#0f1418" stroke="#2b343c" />
      <path d="M118 44 h12 v8 h8 v-8 h8 v8 h8 v-8 h8 v8 h8 v-8 h8 v8 h8 v-8 h8" stroke="#94a3b8" strokeOpacity="0.7" strokeWidth="1.6" fill="none" />
      <rect x="118" y="58" width="82" height="42" rx="3" fill={`url(#${id}-shield)`} />
      <rect x="118" y="58" width="82" height="42" rx="3" fill="none" stroke="#fff" strokeOpacity="0.5" />
      <text x="159" y="77" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="9" fontWeight="700" fill="#171d22">
        MCU-32
      </text>
      <text x="159" y="89" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="6.5" fill="#334155">
        Wi-Fi · BLE
      </text>

      {/* USB connector */}
      <rect x="0" y="56" width="24" height="30" rx="3" fill={`url(#${id}-shield)`} />
      <rect x="4" y="63" width="14" height="16" rx="2" fill="#1b2126" />

      {/* Buttons */}
      {[
        [38, 40, "EN"],
        [38, 92, "BOOT"],
      ].map(([x, y, label]) => (
        <g key={label as string}>
          <rect x={x as number} y={y as number} width="18" height="14" rx="2" fill="#cbd5e1" />
          <circle cx={(x as number) + 9} cy={(y as number) + 7} r="4" fill="#1b2126" />
          <text x={(x as number) + 9} y={(y as number) - 3} textAnchor="middle" fontSize="5.5" fontFamily="ui-monospace, monospace" fill="#94a3b8">
            {label}
          </text>
        </g>
      ))}

      {/* Regulator + SMD parts */}
      <rect x="226" y="52" width="26" height="20" rx="2" fill="#0d1215" stroke="#4a5560" />
      <rect x="230" y="72" width="4" height="6" fill={`url(#${id}-pin)`} />
      <rect x="237" y="72" width="4" height="6" fill={`url(#${id}-pin)`} />
      <rect x="244" y="72" width="4" height="6" fill={`url(#${id}-pin)`} />
      {[[226, 86], [240, 86], [254, 86], [226, 96]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="10" height="5" rx="1" fill="#7c8a9b" />
          <rect x={x + 2.5} y={y} width="5" height="5" fill="#1b2126" />
        </g>
      ))}
      <rect x="68" y="76" width="22" height="16" rx="2" fill="#0d1215" stroke="#4a5560" />

      {/* Status LED */}
      <circle cx="268" cy="44" r="11" fill={`url(#${id}-led)`} opacity="0.7" />
      <rect x="264" y="41" width="8" height="6" rx="1.5" fill="#e2e8f0" />
      <text x="268" y="62" textAnchor="middle" fontSize="5.5" fontFamily="ui-monospace, monospace" fill="#94a3b8">
        PWR
      </text>
    </svg>
  );
}
