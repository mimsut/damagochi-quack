import { useEffect } from 'react'

interface Props {
  message: string
  visible: boolean
  onClose: () => void
}

export function DuckSpeechBubble({ message, visible, onClose }: Props) {
  useEffect(() => {
    if (!visible) return
    const t = setTimeout(onClose, 4000)
    return () => clearTimeout(t)
  }, [visible, message, onClose])

  if (!visible) return null

  return (
    <div
      className="relative mx-4 mb-2 animate-[bubble-in_0.25s_ease-out]"
      onClick={onClose}
    >
      {/* 말풍선 본체 */}
      <div
        className="bg-pixel-panel border-2 border-pixel-sky px-4 py-3 font-body text-sm text-pixel-text leading-relaxed cursor-pointer"
      >
        {message}
      </div>
      {/* 말풍선 꼬리 (아래 중앙) */}
      <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-0 h-0"
        style={{
          borderLeft: '8px solid transparent',
          borderRight: '8px solid transparent',
          borderTop: '10px solid #53d8fb',
        }}
      />
      {/* 꼬리 내부 색 */}
      <div className="absolute bottom-[-7px] left-1/2 -translate-x-1/2 w-0 h-0"
        style={{
          borderLeft: '6px solid transparent',
          borderRight: '6px solid transparent',
          borderTop: '8px solid #16213e',
        }}
      />
    </div>
  )
}
