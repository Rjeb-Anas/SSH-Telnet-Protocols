import { LockKeyhole, LockKeyholeOpen } from 'lucide-react'

function Surface() {
  return (
    <defs>
      {[
        ['edge', '#5277a7', '#132744'],
        ['glass', '#183a64', '#091b35'],
        ['lid', '#ecf6ff', '#8faad0'],
        ['steel', '#b7cce9', '#6389bc'],
        ['side', '#264571', '#0f213b'],
        ['face', '#3e6393', '#1b3559'],
      ].map(([id, a, b]) => (
        <linearGradient key={id} id={id} x2="0.9" y2="1">
          <stop stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      ))}
      <filter id="fog" x="-50%" width="200%" y="-100%" height="300%">
        <feGaussianBlur stdDeviation="9" />
      </filter>
      <pattern id="floor" width="72" height="38" patternUnits="userSpaceOnUse">
        <path d="M0 19L36 0L72 19L36 38Z" fill="none" stroke="#2b4c6c" strokeWidth=".85" />
      </pattern>
      <radialGradient id="fade">
        <stop offset=".55" stopColor="white" />
        <stop offset="1" stopColor="white" stopOpacity="0" />
      </radialGradient>
      <mask id="plane">
        <ellipse cx="360" cy="288" rx="400" ry="196" fill="url(#fade)" />
      </mask>
    </defs>
  )
}
function Laptop() {
  return (
    <g transform="translate(19 197)">
      <path
        d="M0 102L131 167L249 111L109 50Z"
        fill="#020a15"
        opacity=".36"
        filter="url(#fog)"
        transform="translate(0 12)"
      />
      <path
        d="M2 97L128 159L242 105V113Q242 117 236 120L139 168Q131 172 123 168L7 111Q2 108 2 104Z"
        fill="url(#steel)"
        stroke="#577cad"
      />
      <path d="M2 97L110 44L242 105L136 159Q131 162 124 159L6 102Z" fill="url(#lid)" stroke="#789ac9" />
      <path d="M41 92L110 59L219 109L151 143Z" fill="#5377a0" />
      <g transform="matrix(1 .465 -1 .49 111 60)">
        {Array.from({ length: 5 }, (_, i) =>
          Array.from({ length: 10 }, (_, j) => (
            <rect
              key={i + '-' + j}
              x={j * 10.6}
              y={i * 12.8}
              width="9"
              height="10.6"
              rx="1.3"
              fill="#173459"
              stroke="#b5cdee"
              strokeWidth=".55"
            />
          )),
        )}
      </g>
      <path d="M48 115L69 105L107 123L86 134Z" stroke="#7393b6" fill="#c6d9ee" />
      <path d="M150 158l13 -6m8 -4l6 -3" stroke="#203e60" strokeWidth="3" strokeLinecap="round" />
      <g transform="matrix(1 -.50 .145 1 0 0)">
        <rect x="-3" y="-15" width="114" height="116" rx="6" fill="#7f9cc0" stroke="#527096" />
        <rect y="-13" width="114" height="115" rx="5" fill="#162e4d" stroke="#0c2443" />
        <rect x="5" y="-6" width="104" height="100" rx="2" fill="url(#glass)" />
        <circle cx="56" cy="-10" r="1.3" fill="#6d8bb0" />
        <path
          d="M17 18l11 9-11 10m16 1h14"
          stroke="#55f3d2"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
        {[61, 73, 48, 65, 34].map((n, i) => (
          <path
            key={n}
            d={'M17 ' + (53 + i * 7) + 'h' + n}
            stroke={i % 2 ? '#4693f2' : '#abcfff'}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        ))}
      </g>
    </g>
  )
}
function Server() {
  return (
    <g transform="translate(506 159)">
      <path d="M-10 143L92 197L212 139L118 77Z" fill="#2e5793" opacity=".32" filter="url(#fog)" />
      {[105, 53, 1].map((offset, i) => (
        <g key={i} transform={'translate(0 ' + offset + ')'}>
          <path d="M0 0L106 -53L197 -9L91 45Z" fill="url(#lid)" stroke="#849fc6" />
          <path d="M0 0L91 45V90L0 45Z" fill="url(#face)" stroke="#173458" />
          <path d="M91 45L197 -9V36L91 90Z" fill="url(#side)" stroke="#112a4b" />
          <g transform="matrix(1 .492 0 1 0 0)">
            <rect x="6" y="6" width="79" height="33" rx="3" fill="#0e233f" stroke="#6285b1" />
            {[13, 19, 25, 31, 37, 43].map((x) => (
              <path
                key={x}
                d={'M' + x + ' 14v17'}
                stroke="#446283"
                strokeWidth="2.7"
                strokeLinecap="round"
              />
            ))}
            <circle cx="73" cy="17" r="3.5" fill="#40f5c7" />
            <circle cx="62" cy="17" r="3.5" fill="#65adff" />
            <path d="M60 29h15" stroke="#86aede" strokeWidth="2" strokeLinecap="round" />
          </g>
          <path d="M96 46L193 -3" stroke="#53759d" />
          <path d="M147 40l40 -20m-40 14l40 -20" stroke="#081d37" strokeWidth="3" />
        </g>
      ))}
      <path d="M29 0l77 -39 63 30-78 40Z" fill="none" stroke="#eff7ff" />
      {[0, 8, 16, 24, 32].map((n) => (
        <path
          key={n}
          d={'M' + (67 + n) + ' ' + (-2 + n / 2) + 'l29 -15'}
          stroke="#6b90bf"
          strokeWidth="3"
          strokeLinecap="round"
        />
      ))}
    </g>
  )
}
function Link({ secure }) {
  const color = secure ? '#56eed7' : '#ffb272'
  const d = secure
    ? 'M144 192 L235 146 Q247 140 261 140 H438 Q451 140 464 146 L507 168'
    : 'M235 315 L279 337 Q292 343 304 343 H427 Q440 343 452 337 L510 308'
  const y = secure ? 140 : 343,
    Icon = secure ? LockKeyhole : LockKeyholeOpen
  return (
    <g>
      <path d={d} fill="none" stroke={color} strokeWidth="11" opacity=".1" />
      <path d={d} fill="none" stroke={color} strokeWidth="2.6" strokeDasharray={secure ? '' : '7 5'} />
      {[0, 1].map((i) => (
        <g key={i}>
          <circle r="10" fill={color} opacity=".19" />
          <circle r="5.3" fill={color} stroke="white" strokeWidth="2" />
          <animateMotion path={d} dur="4s" repeatCount="indefinite" begin={i ? '-2s' : '0s'} />
        </g>
      ))}
      <g transform={'translate(357 ' + y + ')'}>
        <circle r="31" fill="#0d2234" stroke={color} strokeOpacity=".2" strokeWidth="2" />
        <circle r="25" fill={color} />
        <Icon x="-13" y="-13" width="26" height="26" color="#062039" strokeWidth="2.3" />
        <text y={secure ? -52 : 66} textAnchor="middle" fill={color} fontSize="19" fontWeight="800">
          {secure ? 'SSH' : 'Telnet'}
          <tspan fontSize="17" fontWeight="700">
            {secure ? '  ·  TCP 22' : '  ·  TCP 23'}
          </tspan>
        </text>
      </g>
    </g>
  )
}
export default function Diagram() {
  return (
    <svg
      className="diagram"
      viewBox="0 0 720 463"
      role="img"
      aria-label="Deux connexions entre le poste client et le serveur. SSH sur TCP 22, Telnet sur TCP 23."
    >
      <Surface />
      <rect width="720" height="463" fill="url(#floor)" mask="url(#plane)" />
      <Link secure />
      <Link />
      <Laptop />
      <Server />
      <g textAnchor="middle" fontSize="17" fontWeight="800" fill="#c8d9f1">
        <text x="140" y="404">
          Client
        </text>
        <text x="601" y="393">
          Serveur
        </text>
      </g>
    </svg>
  )
}
