import { useEffect } from 'react'

interface Props {
  message: string
  visible: boolean
  onClose: () => void
  type?: 'info' | 'success' | 'error'
}

const TYPE_STYLES = {
  info:    'bg-pixel-card border-pixel-sky text-pixel-sky',
  success: 'bg-pixel-card border-pixel-green text-pixel-green',
  error:   'bg-pixel-card border-pixel-red text-pixel-red',
}

export function Toast({ message, visible, onClose, type = 'info' }: Props) {
  useEffect(() => {
    if (!visible) return
    const t = setTimeout(onClose, 3000)
    return () => clearTimeout(t)
  }, [visible, onClose])

  if (!visible) return null

  return (
    <div
      className={[
        'absolute top-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2 border-2 font-pixel text-xs',
        'animate-[toast-in_0.2s_ease-out]',
        TYPE_STYLES[type],
      ].join(' ')}
    >
      {message}
    </div>
  )
}
