import { useState, useEffect, useRef } from 'react'
import { PixelButton } from '@/components/ui/PixelButton'

interface Props {
  onComplete: () => void
}

const GUIDES = [
  '눈을 감고 호흡에 집중해보세요.',
  '생각이 떠오르면 그냥 흘려보내세요.',
  '지금 이 순간에만 집중해요.',
  '몸의 긴장을 천천히 풀어보세요.',
  '어깨를 내리고 턱을 편하게 해요.',
]

const DURATIONS = [
  { value: 2 * 60, label: '2분' },
  { value: 5 * 60, label: '5분' },
]

export function MiniMeditation({ onComplete }: Props) {
  const [durationSec, setDurationSec] = useState(2 * 60)
  const [running, setRunning] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [guideIdx, setGuideIdx] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (!running) return
    intervalRef.current = setInterval(() => {
      setElapsed((e) => {
        const next = e + 1
        if (next >= durationSec) {
          clearInterval(intervalRef.current!)
          setRunning(false)
        }
        return next
      })
      setGuideIdx((i) => (i + 1) % GUIDES.length)
    }, 3000)
    return () => clearInterval(intervalRef.current!)
  }, [running, durationSec])

  const remaining = Math.max(0, durationSec - elapsed)
  const isFinished = elapsed > 0 && !running && elapsed >= durationSec
  const progress = elapsed / durationSec

  if (isFinished) {
    return (
      <div className="flex flex-col items-center gap-5 py-6">
        <div className="text-5xl">🌙</div>
        <p className="font-pixel text-sm text-pixel-sky text-center">명상 완료!</p>
        <p className="font-body text-sm text-pixel-text text-center leading-relaxed">
          고요한 순간을 가져줬군요.<br />오리도 같이 쉬었어요 🦆
        </p>
        <PixelButton variant="primary" size="md" onClick={onComplete}>
          꽥꽥! 잘했어요 ✨
        </PixelButton>
      </div>
    )
  }

  if (!running) {
    return (
      <div className="flex flex-col gap-5">
        <p className="font-body text-sm text-pixel-text leading-relaxed text-center">
          잠깐 눈을 감고 머릿속을 비워봐요.<br />오리가 함께할게요. 꽥 🦆
        </p>

        <div>
          <p className="font-pixel text-[10px] text-pixel-muted mb-2 text-center">시간 선택</p>
          <div className="grid grid-cols-2 gap-3">
            {DURATIONS.map((d) => (
              <PixelButton
                key={d.value}
                variant={durationSec === d.value ? 'primary' : 'secondary'}
                size="md"
                onClick={() => setDurationSec(d.value)}
              >
                {d.label}
              </PixelButton>
            ))}
          </div>
        </div>

        <PixelButton variant="primary" size="md" onClick={() => setRunning(true)}>
          명상 시작 🌙
        </PixelButton>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-5 py-2">
      {/* 원형 비주얼 */}
      <div className="relative">
        <svg viewBox="0 0 120 120" width="120" height="120">
          <circle cx="60" cy="60" r="50" fill="none" stroke="#2a2a4a" strokeWidth="4" />
          <circle
            cx="60" cy="60" r="50"
            fill="none"
            stroke="#53d8fb"
            strokeWidth="4"
            strokeDasharray={2 * Math.PI * 50}
            strokeDashoffset={2 * Math.PI * 50 * (1 - progress)}
            transform="rotate(-90 60 60)"
            style={{ transition: 'stroke-dashoffset 1s linear' }}
          />
          <text x="60" y="55" textAnchor="middle" fontSize="11" fill="#53d8fb"
            fontFamily="'Press Start 2P', monospace">
            {Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, '0')}
          </text>
          <text x="60" y="70" textAnchor="middle" fontSize="7" fill="#b0b0c4"
            fontFamily="'DotGothic16', monospace">
            남은 시간
          </text>
        </svg>
      </div>

      {/* 가이드 텍스트 */}
      <div className="w-full bg-pixel-card border border-pixel-border px-4 py-3 text-center min-h-[52px] flex items-center justify-center">
        <p className="font-body text-sm text-pixel-sky leading-relaxed">
          {GUIDES[guideIdx]}
        </p>
      </div>

      <PixelButton variant="ghost" size="sm" onClick={() => { setRunning(false); setElapsed(0) }}>
        중단
      </PixelButton>
    </div>
  )
}
