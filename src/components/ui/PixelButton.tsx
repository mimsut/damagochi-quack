import { ButtonHTMLAttributes } from 'react'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

const VARIANTS = {
  primary:   'bg-pixel-sky text-pixel-bg shadow-[3px_3px_0_#0a8aaa] hover:bg-[#3fc5e8]',
  secondary: 'bg-pixel-card text-pixel-text shadow-[3px_3px_0_#07214a] hover:bg-[#0f4070]',
  danger:    'bg-pixel-red text-white shadow-[3px_3px_0_#a0152f] hover:bg-[#c73048]',
  ghost:     'bg-transparent text-pixel-muted border border-pixel-border hover:bg-pixel-card',
}

const SIZES = {
  sm: 'px-3 py-1 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
}

export function PixelButton({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: Props) {
  return (
    <button
      className={[
        'pixel-btn font-pixel cursor-pointer transition-none select-none',
        'active:translate-x-[3px] active:translate-y-[3px] active:shadow-none',
        VARIANTS[variant],
        SIZES[size],
        'disabled:opacity-40 disabled:cursor-not-allowed disabled:active:translate-x-0 disabled:active:translate-y-0',
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </button>
  )
}
