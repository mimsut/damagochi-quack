import { useState } from 'react'
import { useBreathingTimer } from '@/hooks/useBreathingTimer'
import { PixelButton } from '@/components/ui/PixelButton'

interface Props {
  onComplete: () => void
}

type Pattern = '4-7-8' | 'box'

const PATTERNS = [
  { id: '4-7-8' as Pattern, label: '4-7-8 호흡', desc: '긴장 완화' },
  { id: 'box' as Pattern, label: '박스 호흡', desc: '집중력 향상' },
]
const DURATIONS = [1, 3, 5] as const

const PHASE_COLORS: Record<string, string> = {
  inhale: '#53d8fb',
  hold: '#f5e642',
  exhale: '#a8ff78',
  idle: '#b0b0c4',
}

export function BreathingExercise({ onComplete }: Props) {
  const [pattern, setPattern] = useState<Pattern>('4-7-8')
  const [duration, setDuration] = useState<1 | 3 | 5>(1)

  const { phase, countdown, running, elapsed, progress, phaseLabel, start, stop } =
    useBreathingTimer(pattern, duration)

  const isFinished = elapsed > 0 && !running && elapsed >= duration * 60

  if (isFinished) {
    return (
      <div className="flex flex-col items-center gap-5 py-6">
        <div className="text-5xl">🌟</div>
        <p className="font-pixel text-sm text-pixel-sky text-center">완료!</p>
        <p className="font-body text-sm text-pixel-text text-center leading-relaxed">
          호흡 운동을 마쳤어요.<br />마음이 한결 가벼워졌나요?
        </p>
        <PixelButton variant="primary" size="md" onClick={onComplete}>
          꽥꽥! 잘했어요 🦆
        </PixelButton>
      </div>
    )
  }

  if (!running) {
    return (
      <div className="flex flex-col gap-5">
        <div>
          <p className="font-pixel text-[10px] text-pixel-muted mb-2">호흡 방식</p>
          <div className="grid grid-cols-2 gap-2">
            {PATTERNS.map((p) => (
              <PixelButton
                key={p.id}
                variant={pattern === p.id ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => setPattern(p.id)}
                className="flex flex-col items-start gap-0.5 py-2 h-auto"
              >
                <span className="text-[11px]">{p.label}</span>
                <span className="text-[9px] text-pixel-muted">{p.desc}</span>
              </PixelButton>
            ))}
          </div>
        </div>

        <div>
          <p className="font-pixel text-[10px] text-pixel-muted mb-2">운동 시간</p>
          <div className="grid grid-cols-3 gap-2">
            {DURATIONS.map((d) => (
              <PixelButton
                key={d}
                variant={duration === d ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => setDuration(d)}
              >
                {d}분
              </PixelButton>
            ))}
          </div>
        </div>

        <PixelButton variant="primary" size="md" onClick={start}>
          시작하기 💨
        </PixelButton>
      </div>
    )
  }

  // 실행 중
  const circumference = 2 * Math.PI * 44
  const strokeDash = circumference * (1 - progress)
  const phaseColor = PHASE_COLORS[phase] ?? '#b0b0c4'

  return (
    <div className="flex flex-col items-center gap-5 py-2">
      <div className="relative w-28 h-28">
        <svg viewBox="0 0 100 100" width="112" height="112">
          <circle cx="50" cy="50" r="44" fill="none" stroke="#2a2a4a" strokeWidth="6" />
          <circle
            cx="50" cy="50" r="44"
            fill="none"
            stroke={phaseColor}
            strokeWidth="6"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDash}
            strokeLinecap="square"
            transform="rotate(-90 50 50)"
            style={{ transition: 'stroke-dashoffset 0.5s linear, stroke 0.3s' }}
          />
          <text x="50" y="46" textAnchor="middle" fontSize="22" fill={phaseColor}
            fontFamily="'Press Start 2P', monospace">
            {countdown}
          </text>
          <text x="50" y="62" textAnchor="middle" fontSize="8" fill="#b0b0c4"
            fontFamily="'DotGothic16', monospace">
            {phaseLabel}
          </text>
        </svg>
      </div>

      <div className="w-full">
        <div className="flex justify-between text-[10px] text-pixel-muted font-body mb-1">
          <span>{Math.floor(elapsed / 60)}:{String(elapsed % 60).padStart(2, '0')}</span>
          <span>{duration}:00</span>
        </div>
        <div className="h-2 bg-pixel-card border border-pixel-border overflow-hidden">
          <div
            className="h-full bg-pixel-green transition-all duration-1000"
            style={{ width: `${(elapsed / (duration * 60)) * 100}%` }}
          />
        </div>
      </div>

      <p className="font-body text-xs text-pixel-muted text-center">
        {phase === 'inhale' ? '코로 천천히 들이마세요...' :
         phase === 'hold' ? '잠깐 멈춰요...' :
         phase === 'exhale' ? '입으로 천천히 내쉬세요...' :
         '잠깐 쉬어요...'}
      </p>

      <PixelButton variant="ghost" size="sm" onClick={stop}>중단</PixelButton>
    </div>
  )
}
