import { useState } from 'react'
import { dbAdd } from '@/lib/storage'
import { getTodayString } from '@/lib/dateUtils'
import { PixelButton } from '@/components/ui/PixelButton'
import type { MoodType, EmotionTag } from '@/types/mood.types'

interface Props {
  onComplete: () => void
}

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

const TAGS: { id: EmotionTag; label: string }[] = [
  { id: 'stress',      label: '스트레스' },
  { id: 'achievement', label: '성취감' },
  { id: 'exhausted',   label: '번아웃' },
  { id: 'meeting',     label: '회의' },
  { id: 'deadline',    label: '마감' },
  { id: 'teamwork',    label: '팀워크' },
  { id: 'growth',      label: '성장' },
  { id: 'conflict',    label: '갈등' },
]

export function EmotionJournal({ onComplete }: Props) {
  const [selectedMood, setSelectedMood] = useState<MoodType | null>(null)
  const [selectedTags, setSelectedTags] = useState<EmotionTag[]>([])
  const [note, setNote] = useState('')
  const [saving, setSaving] = useState(false)
  const [done, setDone] = useState(false)

  const toggleTag = (tag: EmotionTag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    )
  }

  const handleSave = async () => {
    if (!selectedMood) return
    setSaving(true)
    await dbAdd({
      id: `mood-${Date.now()}`,
      date: getTodayString(),
      timestamp: Date.now(),
      mood: selectedMood,
      note: note.trim(),
      tags: selectedTags,
    })
    setSaving(false)
    setDone(true)
    setTimeout(onComplete, 1000)
  }

  if (done) {
    return (
      <div className="flex flex-col items-center gap-4 py-6">
        <div className="text-4xl">🦆</div>
        <p className="font-pixel text-xs text-pixel-sky text-center">기록했어요!</p>
        <p className="font-body text-sm text-pixel-muted text-center">꽥! 감정을 인식하는 것만으로도 대단해요.</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      {/* 감정 선택 */}
      <div>
        <p className="font-pixel text-[10px] text-pixel-muted mb-2">지금 기분은?</p>
        <div className="grid grid-cols-4 gap-2">
          {MOODS.map((m) => (
            <button
              key={m.id}
              onClick={() => setSelectedMood(m.id)}
              className={`flex flex-col items-center gap-1 py-2 border transition-all active:translate-y-[2px] ${
                selectedMood === m.id
                  ? 'border-pixel-sky bg-pixel-card'
                  : 'border-pixel-border bg-transparent'
              }`}
            >
              <span className="text-xl">{m.emoji}</span>
              <span className="font-body text-[9px]" style={{ color: selectedMood === m.id ? m.color : '#b0b0c4' }}>
                {m.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 태그 선택 */}
      <div>
        <p className="font-pixel text-[10px] text-pixel-muted mb-2">오늘의 키워드 (선택)</p>
        <div className="flex flex-wrap gap-1.5">
          {TAGS.map((t) => (
            <button
              key={t.id}
              onClick={() => toggleTag(t.id)}
              className={`font-body text-[10px] px-2 py-1 border transition-all ${
                selectedTags.includes(t.id)
                  ? 'border-pixel-sky text-pixel-sky bg-pixel-card'
                  : 'border-pixel-border text-pixel-muted'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* 메모 */}
      <div>
        <p className="font-pixel text-[10px] text-pixel-muted mb-2">한 줄 메모 (선택)</p>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value.slice(0, 200))}
          placeholder="오늘 하루 어땠나요? (최대 200자)"
          rows={3}
          className="w-full bg-pixel-card border border-pixel-border px-3 py-2 font-body text-sm text-pixel-text outline-none focus:border-pixel-sky resize-none placeholder:text-pixel-muted"
        />
        <p className="text-right font-body text-[10px] text-pixel-muted">{note.length}/200</p>
      </div>

      <PixelButton
        variant="primary"
        size="md"
        onClick={handleSave}
        disabled={!selectedMood || saving}
      >
        {saving ? '저장 중...' : '기록하기 📝'}
      </PixelButton>
    </div>
  )
}
