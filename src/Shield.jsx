// La même silhouette est projetée sur plusieurs plans pour dessiner les biseaux.
const outline =
  'M0 -176 Q56 -130 136 -126 L136 -26 Q136 101 0 176 Q-136 101 -136 -26 L-136 -126 Q-56 -130 0 -176Z'
const keyhole = 'M-13 2A35 35 0 1 1 13 2L23 62Q23 68 17 68H-17Q-23 68 -23 62Z'
const routes = [
  'M-15 340H110L184 266H291L344 213H520L582 151H720',
  'M-20 354H116L190 280H320L396 204H527L564 167H740',
  'M80 365H126L197 294H367L447 214H550L587 177H740',
  'M-30 176H104L168 240H370L448 318H539L581 360H765',
  'M0 162H110L174 226H380L458 304H546L588 346H730',
  'M8 148H116L180 212H386L464 290H553L595 332H710',
]
function Circuit() {
  return (
    <>
      <g mask="url(#vignette)">
        <rect width="720" height="510" fill="url(#lattice)" />
        {[131, 181, 216, 243, 259].map((r, i) => (
          <circle
            key={r}
            cx="359"
            cy="248"
            r={r}
            fill="none"
            stroke="#4c99d6"
            strokeOpacity={i === 3 ? 0.48 : 0.23}
            strokeDasharray={i === 3 ? '1 7' : i === 4 ? '4 22' : ''}
            strokeWidth={i === 3 ? 6 : 1}
          />
        ))}
        {routes.map((d, i) => (
          <g key={i} fill="none" color={i < 3 ? '#5cfbdf' : '#ffb263'}>
            <path d={d} stroke="currentColor" opacity={i % 3 === 1 ? 0.6 : 0.24} strokeWidth="1.2" />
            <path
              className="pulse"
              d={d}
              stroke="currentColor"
              pathLength="1000"
              strokeDasharray="49 951"
              strokeWidth="2"
              style={{ animationDelay: -i * 0.97 + 's' }}
            />
          </g>
        ))}
        {Array.from({ length: 94 }, (_, i) => (
          <circle
            key={i}
            cx={35 + ((i * 83) % 668)}
            cy={12 + ((i * i * 19) % 462)}
            r={i % 3 === 0 ? 1.65 : 1}
            fill="#83ddff"
            opacity={0.19 + (i % 4) * 0.12}
          />
        ))}
      </g>
      {[
        [110, 340],
        [582, 151],
        [546, 304],
        [110, 162],
      ].map(([x, y], i) => (
        <g key={x + y} transform={'translate(' + x + ' ' + y + ')'} fill={i < 2 ? '#59f6e1' : '#ffae66'}>
          <circle r="10" opacity=".14" />
          <circle r="4" />
          <circle r="1.8" fill="white" />
        </g>
      ))}
    </>
  )
}
function Crystal() {
  return (
    <g transform="translate(334 243) matrix(.91 .13 -.015 1 0 0)" strokeLinejoin="round">
      <path d={outline} transform="translate(46 -17)" fill="#0a2954" stroke="#4487ff" strokeWidth="2" />
      {Array.from({ length: 24 }, (_, i) => (
        <path
          key={i}
          transform={'translate(' + (46 - i * 2) + ' ' + (-17 + i * 0.74) + ')'}
          d={outline}
          fill="none"
          stroke="url(#sides)"
          strokeWidth="3.4"
          opacity={i % 5 === 0 ? 0.99 : 0.64}
        />
      ))}
      <path d={outline} fill="url(#bevel)" stroke="url(#shine)" strokeWidth="3" />
      <path
        d={outline}
        transform="scale(.95)"
        fill="url(#faceGlass)"
        stroke="#091c3e"
        strokeWidth="1.5"
      />
      <path
        d={outline}
        transform="scale(.89)"
        fill="none"
        stroke="#63f3ff"
        strokeWidth="1.2"
        opacity=".6"
      />
      <path
        d={outline}
        transform="scale(.846)"
        fill="none"
        stroke="#69f2ef"
        strokeDasharray="1 6"
        strokeWidth="2.4"
        opacity=".65"
      />
      <g clipPath="url(#silhouette)">
        <path d="M0 -190V188L-143 105V-138Z" fill="url(#reflection)" />
        <path d="M-146 75L133 -165L151 -82L-117 151Z" fill="#a9f9ff" opacity=".045" />
        <path d="M-141 8L78 -180H-141Z" fill="#d5feff" opacity=".055" />
        <rect x="-150" y="-180" width="300" height="360" fill="url(#speckle)" opacity=".42" />
      </g>
      <g transform="translate(0 -12)">
        <path d={keyhole} fill="#09fcd4" filter="url(#bloom)" />
        <path d={keyhole} fill="#092442" stroke="#32bdbd" transform="translate(6 -1)" strokeWidth="2" />
        <path d={keyhole} fill="url(#key)" stroke="#cafffa" strokeWidth="2" />
      </g>
      <path
        d="M-125 -122Q-56 -130 0 -176Q56 -130 133 -126"
        fill="none"
        stroke="#dbffff"
        strokeWidth="1.6"
      />
      <path d="M-129 18Q-115 105 0 174" fill="none" stroke="#69fff8" strokeWidth="2" />
    </g>
  )
}
export default function Shield() {
  return (
    <svg
      className="shield"
      viewBox="0 0 720 500"
      role="img"
      aria-label="Bouclier de sécurité traversé par deux flux, SSH sur TCP 22 et Telnet sur TCP 23"
    >
      <defs>
        {[
          ['bevel', '#c9ffff', '#1ebbcf', '#033e83', '#3ff9fa'],
          ['faceGlass', '#2677a6', '#094061', '#092048', '#1869a4'],
          ['sides', '#4a8cff', '#1c4bb0', '#2771dd', '#153b8c', '#55bfff', '#1346a3', '#42c3ff'],
          ['shine', '#75f4ff', '#69fffc', '#3787ff', '#4ef7e7'],
          ['key', '#f4ffff', '#8fffee', '#38fad8'],
          ['reflection', '#39dacf66', '#36c1ff11', '#1365d22b'],
        ].map(([id, ...colors]) => (
          <linearGradient key={id} id={id} x1="0" y1="0" x2={id === 'sides' ? '.05' : '.65'} y2="1">
            {colors.map((c, i) => (
              <stop key={i} offset={i / (colors.length - 1)} stopColor={c} />
            ))}
          </linearGradient>
        ))}
        <pattern id="lattice" width="42" height="42" patternUnits="userSpaceOnUse">
          <path d="M0 42V0H42" fill="none" stroke="#467eb1" strokeOpacity=".29" />
          <path stroke="#73dcff" opacity=".32" d="M0 0v3M0 0h3" />
        </pattern>
        <pattern id="speckle" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r=".56" fill="#5ee9ff" />
        </pattern>
        <clipPath id="silhouette">
          <path d={outline} transform="scale(.95)" />
        </clipPath>
        <radialGradient id="maskFade">
          <stop offset=".54" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="vignette">
          <ellipse cx="360" cy="248" rx="368" ry="270" fill="url(#maskFade)" />
        </mask>
        <filter id="bloom" x="-100%" y="-600%" width="300%" height="1300%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>
      <Circuit />
      <ellipse cx="366" cy="446" rx="88" ry="5" fill="#1688ff" opacity=".65" filter="url(#bloom)" />
      <g className="buoy">
        <Crystal />
      </g>
      <g fontFamily="JetBrains Mono Variable" fontWeight="600" fontSize="16">
        <text x="570" y="130" fill="#71ffe3">
          SSH<tspan fill="#9fb9d6"> / 22</tspan>
        </text>
        <text x="40" y="140" fill="#ffb472">
          TELNET<tspan fill="#9fb9d6"> / 23</tspan>
        </text>
      </g>
    </svg>
  )
}
