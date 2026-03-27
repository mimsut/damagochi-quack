import { useEffect, ReactNode } from 'react'

interface Props {
  open: boolean
  onClose: () => void
  title?: string
  children: ReactNode
}

export function PixelModal({ open, onClose, title, children }: Props) {
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
      onClick={onClose}
    >
      <div
        className="bg-pixel-panel w-[320px] max-h-[90vh] overflow-y-auto shadow-pixel flex flex-col"
        onClick={(e) => e.stopPropagation()}
        style={{ boxShadow: 'var(--shadow-pixel)' }}
      >
        {title && (
          <div className="flex items-center justify-between px-4 py-3 border-b border-pixel-border">
            <span className="font-pixel text-sm text-pixel-sky">{title}</span>
            <button
              onClick={onClose}
              className="text-pixel-muted hover:text-pixel-text font-pixel text-xs px-2"
            >
              ✕
            </button>
          </div>
        )}
        <div className="p-4">{children}</div>
      </div>
    </div>
  )
}
