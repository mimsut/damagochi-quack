interface Props {
  value: number  // 0-100
  color?: 'red' | 'orange' | 'sky' | 'green'
  label?: string
  showValue?: boolean
  danger?: boolean
}

const COLORS = {
  red:    'bg-pixel-red',
  orange: 'bg-pixel-orange',
  sky:    'bg-pixel-sky',
  green:  'bg-pixel-green',
}

export function PixelProgressBar({
  value,
  color = 'sky',
  label,
  showValue = false,
  danger = false,
}: Props) {
  const clamped = Math.max(0, Math.min(100, value))

  return (
    <div className="w-full">
      {(label || showValue) && (
        <div className="flex justify-between items-center mb-1">
          {label && (
            <span className={`font-pixel text-xs ${danger ? 'text-pixel-red' : 'text-pixel-muted'}`}>
              {label}
            </span>
          )}
          {showValue && (
            <span className="font-pixel text-xs text-pixel-muted">{Math.round(clamped)}</span>
          )}
        </div>
      )}
      <div className="w-full h-3 bg-pixel-card" style={{ boxShadow: 'var(--shadow-pixel-inset)' }}>
        <div
          className={[
            'h-full transition-none',
            COLORS[color],
            danger ? 'animate-[danger-blink_1s_ease-in-out_infinite]' : '',
          ].join(' ')}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  )
}
