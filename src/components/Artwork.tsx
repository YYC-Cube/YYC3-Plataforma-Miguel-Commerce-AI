export default function Artwork() {
  return <svg aria-hidden="true" viewBox="0 0 520 244" fill="none" className="pointer-events-none absolute inset-y-0 right-0 h-full w-auto max-w-[55%] max-sm:hidden">
    <defs>
      <radialGradient id="aura"><stop stopColor="#1355f4" stopOpacity=".46"/><stop offset="1" stopColor="#0d2760" stopOpacity="0"/></radialGradient>
      <linearGradient id="tile" x1="238" y1="73" x2="352" y2="179" gradientUnits="userSpaceOnUse"><stop stopColor="#226cfa"/><stop offset=".46" stopColor="#1346bc"/><stop offset="1" stopColor="#081d59"/></linearGradient>
      <linearGradient id="edge" x1="240" y1="70" x2="355" y2="201" gradientUnits="userSpaceOnUse"><stop stopColor="#9acbff"/><stop offset=".48" stopColor="#388aff"/><stop offset="1" stopColor="#4493ff" stopOpacity=".25"/></linearGradient>
      <linearGradient id="orbit" x1="91" y1="197" x2="455" y2="54" gradientUnits="userSpaceOnUse"><stop stopColor="#3a80ff" stopOpacity=".05"/><stop offset=".5" stopColor="#509fff" stopOpacity=".8"/><stop offset="1" stopColor="#1556da" stopOpacity=".05"/></linearGradient>
      <pattern id="hero-grid" width="27" height="27" patternUnits="userSpaceOnUse"><path d="M0 27V0H27" stroke="#5486e4" strokeOpacity=".24"/></pattern>
      <radialGradient id="mask-fade"><stop stopColor="white"/><stop offset="1" stopColor="black"/></radialGradient>
      <mask id="grid-fade"><ellipse cx="315" cy="127" rx="265" ry="150" fill="url(#mask-fade)"/></mask>
      <filter id="neon" x="-70%" y="-70%" width="240%" height="240%"><feGaussianBlur stdDeviation="4" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <ellipse cx="308" cy="124" rx="234" ry="128" fill="url(#aura)"/>
    <rect width="520" height="244" fill="url(#hero-grid)" mask="url(#grid-fade)"/>
    <ellipse cx="301" cy="125" rx="190" ry="61" transform="rotate(-14 301 125)" stroke="url(#orbit)"/>
    <ellipse cx="301" cy="125" rx="218" ry="78" transform="rotate(-14 301 125)" stroke="url(#orbit)" opacity=".55" strokeDasharray="4 5"/>
    <ellipse cx="302" cy="125" rx="153" ry="49" transform="rotate(19 302 125)" stroke="url(#orbit)" opacity=".65"/>
    <g transform="rotate(-12 299 121)">
      <rect x="245" y="68" width="126" height="126" rx="29" fill="#071c50" stroke="#285bc1"/>
      <rect x="237" y="58" width="126" height="126" rx="28" fill="url(#tile)" stroke="url(#edge)" strokeWidth="1.6"/>
      <rect x="244" y="65" width="112" height="112" rx="22" stroke="#8fbfff" strokeOpacity=".26"/>
      <g stroke="#bfe1ff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" filter="url(#neon)">
        <path d="M275 108h50l5 39a5 5 0 0 1-5 6h-50a5 5 0 0 1-5-6l5-39Z"/>
        <path d="M288 111v-11a12 12 0 0 1 24 0v11m-23 24 7 7 15-15"/>
      </g>
    </g>
    <g fill="#76b8ff" filter="url(#neon)"><circle cx="128" cy="149" r="3"/><circle cx="420" cy="154" r="3"/><circle cx="390" cy="56" r="3"/><circle cx="189" cy="187" r="2"/><circle cx="451" cy="94" r="2"/></g>
    <g stroke="#75aeff" opacity=".65"><path d="M174 68h13m-6.5-6.5v13m267 112h14m-7-7v14M215 39h8m-4-4v8"/></g>
    <rect x="406" y="79" width="31" height="31" rx="8" transform="rotate(12 421 94)" fill="#122d6b" stroke="#427ae0"/>
    <path d="m414 99 5-6 4 3 6-8m-4 0h4v4" stroke="#90c5ff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    <rect x="170" y="160" width="30" height="30" rx="8" transform="rotate(-12 185 175)" fill="#112c68" stroke="#427ae0"/>
    <path d="M178 179v-5m6 5v-9m6 9v-13" stroke="#90c5ff" strokeWidth="1.6" strokeLinecap="round"/>
  </svg>
}
