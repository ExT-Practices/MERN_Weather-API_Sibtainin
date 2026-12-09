// Lightweight inline SVG weather icons (no external icon library needed).

const Sun = () => (
  <g className="wi-sun">
    <circle cx="32" cy="32" r="11" fill="#FFC83D" />
    <g stroke="#FFC83D" strokeWidth="3.5" strokeLinecap="round">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <line key={deg} x1="32" y1="9" x2="32" y2="14" transform={`rotate(${deg} 32 32)`} />
      ))}
    </g>
  </g>
)

const Moon = () => (
  <path d="M40 14a18 18 0 1 0 10 30A16 16 0 0 1 40 14z" fill="#E8EDF7" />
)

const Cloud = ({ fill = '#F2F5FA', x = 0, y = 0 }) => (
  <path
    transform={`translate(${x} ${y})`}
    d="M20 50h26a10 10 0 0 0 0-20 14 14 0 0 0-27-3 11 11 0 0 0 1 23z"
    fill={fill}
  />
)

const Drops = ({ count = 3 }) => (
  <g stroke="#5AB3FF" strokeWidth="3" strokeLinecap="round">
    {Array.from({ length: count }).map((_, i) => (
      <line key={i} x1={22 + i * 9} y1="54" x2={19 + i * 9} y2="61" />
    ))}
  </g>
)

const Flakes = () => (
  <g fill="#FFFFFF">
    {[22, 32, 42].map((x) => (
      <circle key={x} cx={x} cy="58" r="2.4" />
    ))}
  </g>
)

const Bolt = () => <path d="M34 48l-6 9h6l-3 7 9-11h-6l3-5z" fill="#FFC83D" />

const FogLines = () => (
  <g stroke="#DDE3EE" strokeWidth="3" strokeLinecap="round">
    <line x1="14" y1="52" x2="50" y2="52" />
    <line x1="18" y1="59" x2="46" y2="59" />
  </g>
)

export default function WeatherIcon({ type = 'clear', isDay = true, size = 64 }) {
  const Celestial = isDay ? Sun : Moon

  const content = {
    clear: <Celestial />,
    partly: (
      <>
        <defs>
          <radialGradient id="weather-sun" cx="33%" cy="28%" r="73%">
            <stop offset="0" stopColor="#fff0a1" />
            <stop offset=".47" stopColor="#ffce36" />
            <stop offset="1" stopColor="#ff9d0a" />
          </radialGradient>
          <radialGradient id="weather-cloud" cx="34%" cy="20%" r="82%">
            <stop offset="0" stopColor="#fff9f1" />
            <stop offset=".47" stopColor="#dce5f2" />
            <stop offset="1" stopColor="#7499c1" />
          </radialGradient>
        </defs>
        <g transform="translate(20 25) rotate(5)" stroke="#ffdc78" strokeWidth="2" strokeLinecap="round">
          <path d="M0-14v-4 M-9-10l-3-4 M-13-3l-4-1 M-13 6l-4 2 M9-10l3-4" />
          <circle r="10.5" fill="url(#weather-sun)" strokeWidth=".4" />
        </g>
        <g fill="url(#weather-cloud)">
          <ellipse cx="16" cy="45" rx="12" ry="5.8" />
          <ellipse cx="22" cy="40" rx="12" ry="9" />
          <ellipse cx="33" cy="36" rx="14" ry="13" />
          <ellipse cx="47" cy="43" rx="12" ry="8.8" />
          <ellipse cx="34" cy="45" rx="16" ry="8" />
          <ellipse cx="43" cy="45" rx="8" ry="7" />
        </g>
      </>
    ),
    cloudy: (
      <>
        <Cloud fill="#C9D3E3" x={-6} y={-6} />
        <Cloud />
      </>
    ),
    fog: (
      <>
        <Cloud y={-6} />
        <FogLines />
      </>
    ),
    drizzle: (
      <>
        <Cloud y={-6} />
        <Drops count={2} />
      </>
    ),
    rain: (
      <>
        <Cloud fill="#C9D3E3" y={-6} />
        <Drops count={3} />
      </>
    ),
    snow: (
      <>
        <Cloud y={-6} />
        <Flakes />
      </>
    ),
    storm: (
      <>
        <Cloud fill="#AEB9CC" y={-8} />
        <Bolt />
      </>
    ),
  }

  return (
    <svg
      className={`weather-icon weather-icon--${type}`}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label={type}
    >
      {content[type] ?? content.cloudy}
    </svg>
  )
}
