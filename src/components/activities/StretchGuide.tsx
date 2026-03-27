import { useState } from 'react'
import { PixelButton } from '@/components/ui/PixelButton'

interface Props {
  onComplete: () => void
}

const STRETCHES = [
  { emoji: '🙆', name: '목 스트레칭', desc: '천천히 좌우로 목을 기울여요. 각 5초씩.' },
  { emoji: '🤸', name: '어깨 돌리기', desc: '어깨를 앞뒤로 크게 10번 돌려요.' },
  { emoji: '🙋', name: '팔 뻗기', desc: '두 팔을 위로 쭉 뻗고 5초 유지해요.' },
  { emoji: '🧘', name: '허리 풀기', desc: '의자에 앉아 몸통을 좌우로 비틀어요.' },
  { emoji: '🦵', name: '다리 올리기', desc: '한 다리씩 무릎을 가슴까지 당겨요.' },
]

export function StretchGuide({ onComplete }: Props) {
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)

  if (done) {
    return (
      <div className="flex flex-col items-center gap-5 py-6">
        <div className="text-5xl">💪</div>
        <p className="font-pixel text-xs text-pixel-sky text-center">스트레칭 완료!</p>
        <p className="font-body text-sm text-pixel-muted text-center">몸이 가벼워졌죠? 꽥꽥! 🦆</p>
        <PixelButton variant="primary" size="md" onClick={onComplete}>
          개운해요! ✨
        </PixelButton>
      </div>
    )
  }

  const current = STRETCHES[step]

  return (
    <div className="flex flex-col gap-5">
      {/* 진행 표시 */}
      <div className="flex gap-1.5 justify-center">
        {STRETCHES.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 border border-pixel-border transition-all ${
              i < step ? 'bg-pixel-green' : i === step ? 'bg-pixel-sky' : 'bg-pixel-card'
            }`}
          />
        ))}
      </div>

      {/* 현재 동작 */}
      <div className="flex flex-col items-center gap-4 py-4">
        <div className="text-6xl">{current.emoji}</div>
        <div className="text-center">
          <p className="font-pixel text-xs text-pixel-sky mb-2">{current.name}</p>
          <p className="font-body text-sm text-pixel-text leading-relaxed">{current.desc}</p>
        </div>
        <p className="font-body text-[10px] text-pixel-muted">{step + 1} / {STRETCHES.length}</p>
      </div>

      {/* 버튼 */}
      <div className="flex gap-2">
        {step > 0 && (
          <PixelButton variant="ghost" size="md" onClick={() => setStep((s) => s - 1)}>
            이전
          </PixelButton>
        )}
        <PixelButton
          variant="primary"
          size="md"
          className="flex-1"
          onClick={() => {
            if (step < STRETCHES.length - 1) setStep((s) => s + 1)
            else setDone(true)
          }}
        >
          {step < STRETCHES.length - 1 ? '다음 동작 →' : '완료! 💪'}
        </PixelButton>
      </div>
    </div>
  )
}
