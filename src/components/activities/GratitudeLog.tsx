import { useState } from 'react'
import { PixelButton } from '@/components/ui/PixelButton'

interface Props {
  onComplete: () => void
}

const PROMPTS = [
  '오늘 잘한 일이 있다면?',
  '오늘 감사한 사람이나 순간은?',
  '작은 성취라도 적어보세요',
]

export function GratitudeLog({ onComplete }: Props) {
  const [items, setItems] = useState(['', '', ''])
  const [done, setDone] = useState(false)

  const update = (i: number, v: string) => {
    setItems((prev) => prev.map((it, idx) => (idx === i ? v : it)))
  }

  const handleSave = () => {
    setDone(true)
    setTimeout(onComplete, 1000)
  }

  const hasAny = items.some((it) => it.trim().length > 0)

  if (done) {
    return (
      <div className="flex flex-col items-center gap-4 py-6">
        <div className="text-4xl">💛</div>
        <p className="font-pixel text-xs text-pixel-sky text-center">감사해요!</p>
        <p className="font-body text-sm text-pixel-muted text-center">꽥! 감사함을 기억하면 하루가 달라져요.</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="font-body text-sm text-pixel-text leading-relaxed">
        오늘 하루에서 감사하거나 좋았던 것들을 찾아봐요. 아주 작은 것도 괜찮아요! 🌱
      </p>

      {items.map((item, i) => (
        <div key={i}>
          <p className="font-pixel text-[10px] text-pixel-muted mb-1">
            {i + 1}. {PROMPTS[i]}
          </p>
          <input
            type="text"
            value={item}
            onChange={(e) => update(i, e.target.value.slice(0, 100))}
            placeholder="여기에 적어보세요..."
            className="w-full bg-pixel-card border border-pixel-border px-3 py-2 font-body text-sm text-pixel-text outline-none focus:border-pixel-sky placeholder:text-pixel-muted"
          />
        </div>
      ))}

      <PixelButton
        variant="primary"
        size="md"
        onClick={handleSave}
        disabled={!hasAny}
      >
        저장하기 💛
      </PixelButton>
    </div>
  )
}
