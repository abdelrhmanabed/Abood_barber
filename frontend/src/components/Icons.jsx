const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function ScissorsIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" {...stroke} {...props}>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M8.6 7.8 20 19M8.6 16.2 20 5" />
    </svg>
  )
}

export function RazorIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" {...stroke} {...props}>
      <path d="M3 21 14 10M12 8l4.5-4.5a2.1 2.1 0 0 1 3 3L15 11l-3-3Z" />
      <path d="m14 10 1 1" />
    </svg>
  )
}

export function BrushIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" {...stroke} {...props}>
      <path d="M9 3h6v5a3 3 0 0 1-6 0V3Z" />
      <path d="M10.5 11v4a1.5 1.5 0 0 0 3 0v-4" />
      <path d="M12 16.5V21" />
    </svg>
  )
}

export function BeardIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" {...stroke} {...props}>
      <path d="M7 3v6a5 5 0 0 0 10 0V3" />
      <path d="M7 9c0 6 2 12 5 12s5-6 5-12" />
      <path d="M10 14h4" />
    </svg>
  )
}

export function KidIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" {...stroke} {...props}>
      <circle cx="12" cy="9" r="5" />
      <path d="M7 9c2-1 4-3 5-5 1 2 3 4 5 5" />
      <path d="M5 21c1.5-3 4-4 7-4s5.5 1 7 4" />
    </svg>
  )
}

export function HeadIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" {...stroke} {...props}>
      <path d="M6 11a6 6 0 0 1 12 0c0 2.5-1 3.5-1 5h-2.5M6.5 14H5.2c-.6 0-.9-.7-.5-1.1L6 11.5" />
      <path d="M9 21v-3.5A6 6 0 0 1 6 12" />
    </svg>
  )
}

export function ColorIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" {...stroke} {...props}>
      <path d="M12 3s6 7 6 12a6 6 0 0 1-12 0c0-5 6-12 6-12Z" />
      <path d="M9 15a3 3 0 0 0 3 3" />
    </svg>
  )
}

export function CrownIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" {...stroke} {...props}>
      <path d="M4 8l4 4 4-7 4 7 4-4v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8Z" />
      <path d="M8 17h8" />
    </svg>
  )
}

export function BarberPole(props) {
  return (
    <svg viewBox="0 0 40 90" width="40" height="90" aria-hidden="true" {...props}>
      <defs>
        <clipPath id="poleClip">
          <rect x="12" y="14" width="16" height="62" rx="8" />
        </clipPath>
      </defs>
      <rect x="8" y="4" width="24" height="8" rx="3" fill="#c9a227" />
      <rect x="8" y="78" width="24" height="8" rx="3" fill="#c9a227" />
      <rect x="12" y="14" width="16" height="62" rx="8" fill="#f5f0e6" />
      <g clipPath="url(#poleClip)">
        <g className="pole-stripes">
          <g>
            {Array.from({ length: 14 }).map((_, i) => (
              <rect
                key={i}
                x="4"
                y={i * 14 - 28}
                width="34"
                height="7"
                fill={i % 2 ? '#1f2a44' : '#a03333'}
                transform={`rotate(-24 20 ${i * 14 - 24})`}
              />
            ))}
          </g>
        </g>
      </g>
      <rect x="12" y="14" width="16" height="62" rx="8" fill="none" stroke="#c9a227" strokeWidth="2" />
    </svg>
  )
}

export const SERVICE_ICONS = {
  scissors: ScissorsIcon,
  razor: RazorIcon,
  brush: BrushIcon,
  beard: BeardIcon,
  kid: KidIcon,
  head: HeadIcon,
  color: ColorIcon,
  crown: CrownIcon,
}

export function ServiceIcon({ name, ...props }) {
  const Icon = SERVICE_ICONS[name] || ScissorsIcon
  return <Icon {...props} />
}
