import { useState } from 'react'
import { getTodayAffirmation } from '@/lib/affirmations'
import { PixelButton } from '@/components/ui/PixelButton'

interface Props {
  onComplete: () => void
}

export function Affirmation({ onComplete }: Props) {
  const affirmation = getTodayAffirmation()
  const [accepted, setAccepted] = useState(false)

  if (accepted) {
    return (
      <div className="flex flex-col items-center gap-4 py-6">
        <div className="text-4xl">🌟</div>
        <p className="font-pixel text-xs text-pixel-sky text-center">마음에 새겼어요!</p>
        <p className="font-body text-sm text-pixel-muted text-center">꽥! 오늘 하루도 잘 할 수 있어요!</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-6 py-4">
      {/* 확언 카드 */}
      <div className="w-full bg-pixel-card border-2 border-pixel-yellow p-5 text-center">
        <p className="font-body text-[10px] text-pixel-muted mb-3 tracking-wider">오늘의 확언</p>
        <p className="font-pixel text-xs text-pixel-yellow leading-relaxed">{affirmation}</p>
      </div>

      {/* 오리 */}
      <div className="text-4xl">🦆</div>
      <p className="font-body text-sm text-pixel-muted text-center leading-relaxed">
        이 문장을 마음속으로 한 번 반복해보세요.<br />꽥꽥!
      </p>

      <PixelButton
        variant="primary"
        size="md"
        onClick={() => {
          setAccepted(true)
          setTimeout(onComplete, 1200)
        }}
      >
        마음에 새겼어요 ✨
      </PixelButton>
    </div>
  )
}
