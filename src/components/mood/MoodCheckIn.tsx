import { useMoodStore } from '@/store/moodStore'
import type { MoodType } from '@/types/mood.types'

const MOODS: { id: MoodType; label: string; emoji: string; color: string }[] = [
  { id: 'joy',       label: '기쁨',    emoji: '😊', color: '#f5e642' },
  { id: 'calm',      label: '평온',    emoji: '😌', color: '#a8ff78' },
  { id: 'excited',   label: '신남',    emoji: '🤩', color: '#f5a623' },
  { id: 'sadness',   label: '슬픔',    emoji: '😢', color: '#53d8fb' },
  { id: 'anxiety',   label: '불안',    emoji: '😰', color: '#e94560' },
  { id: 'anger',     label: '화남',    emoji: '😤', color: '#ff6b6b' },
  { id: 'exhausted', label: '지침',    emoji: '😩', color: '#b0b0c4' },
  { id: 'numb',      label: '무감각',  emoji: '😶', color: '#4a4a8a' },
]

interface Props {
  onCheckedIn?: () => void
}

export function MoodCheckIn({ onCheckedIn }: Props) {
  const checkInDone = useMoodStore((s) => s.checkInDone)
  const todayMood = useMoodStore((s) => s.todayMood)
  const setMood = useMoodStore((s) => s.setMood)

  if (checkInDone && todayMood) {
    const mood = MOODS.find((m) => m.id === todayMood)
    return (
      <div className="flex items-center gap-3 px-4 py-3 bg-pixel-card border-b border-pixel-border">
        <span className="text-xl">{mood?.emoji}</span>
        <div>
          <p className="font-pixel text-[10px]" style={{ color: mood?.color }}>오늘: {mood?.label}</p>
          <p className="font-body text-[9px] text-pixel-muted">오늘 체크인 완료</p>
        </div>
      </div>
    )
  }

  return (
    <div className="px-4 py-3 bg-pixel-card border-b border-pixel-border">
      <p className="font-pixel text-[10px] text-pixel-sky mb-3">오늘 기분은?</p>
      <div className="grid grid-cols-4 gap-2">
        {MOODS.map((m) => (
          <button
            key={m.id}
            onClick={() => { setMood(m.id); onCheckedIn?.() }}
            className="flex flex-col items-center gap-1 py-2 border border-pixel-border bg-pixel-bg active:translate-y-[1px] transition-all hover:border-pixel-sky"
          >
            <span className="text-lg">{m.emoji}</span>
            <span className="font-body text-[9px] text-pixel-muted">{m.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
