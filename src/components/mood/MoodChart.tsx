import { useMoodHistory } from '@/hooks/useMoodHistory'
import { getLast7Days } from '@/lib/dateUtils'
import type { MoodType } from '@/types/mood.types'

const MOOD_COLORS: Record<MoodType, string> = {
  joy:       '#f5e642',
  calm:      '#a8ff78',
  excited:   '#f5a623',
  sadness:   '#53d8fb',
  anxiety:   '#e94560',
  anger:     '#ff6b6b',
  exhausted: '#b0b0c4',
  numb:      '#4a4a8a',
}

const MOOD_LABELS: Record<MoodType, string> = {
  joy: '기쁨', calm: '평온', excited: '신남',
  sadness: '슬픔', anxiety: '불안', anger: '화남',
  exhausted: '지침', numb: '무감각',
}

const MOOD_SCORE: Record<MoodType, number> = {
  joy: 5, calm: 4, excited: 5,
  sadness: 2, anxiety: 2, anger: 1,
  exhausted: 1, numb: 2,
}

const DAY_LABELS = ['일', '월', '화', '수', '목', '금', '토']

export function MoodChart() {
  const { week } = useMoodHistory()
  const days = getLast7Days()

  // date → entry 맵
  const byDate = new Map(week.map((e) => [e.date, e]))

  if (week.length === 0) {
    return (
      <div className="px-4 py-6 text-center">
        <p className="font-body text-sm text-pixel-muted">아직 기분 기록이 없어요.</p>
        <p className="font-body text-xs text-pixel-muted mt-1">오늘의 기분을 먼저 체크인해 보세요!</p>
      </div>
    )
  }

  const maxScore = 5
  const barWidth = 28

  return (
    <div className="px-4 py-3">
      <p className="font-pixel text-[10px] text-pixel-muted mb-3">7일 기분 변화</p>
      <div className="flex items-end gap-2 justify-center" style={{ height: 88 }}>
        {days.map((date) => {
          const entry = byDate.get(date)
          const score = entry ? MOOD_SCORE[entry.mood] : 0
          const height = entry ? Math.max(8, (score / maxScore) * 72) : 4
          const color = entry ? MOOD_COLORS[entry.mood] : '#2a2a4a'
          const dayLabel = DAY_LABELS[new Date(date + 'T12:00:00').getDay()]

          return (
            <div key={date} className="flex flex-col items-center gap-1">
              <div
                style={{
                  width: barWidth,
                  height,
                  backgroundColor: color,
                  imageRendering: 'pixelated',
                  transition: 'height 0.3s',
                }}
                title={entry ? MOOD_LABELS[entry.mood] : '기록 없음'}
              />
              <span className="font-body text-[8px] text-pixel-muted">{dayLabel}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
