import { useMoodHistory } from '@/hooks/useMoodHistory'
import { getLast30Days } from '@/lib/dateUtils'
import type { MoodType } from '@/types/mood.types'

const MOOD_INTENSITY: Record<MoodType, string> = {
  joy:       '#f5e642',
  calm:      '#a8ff78',
  excited:   '#f5a623',
  sadness:   '#6bc8e8',
  anxiety:   '#e94560',
  anger:     '#ff6b6b',
  exhausted: '#6a6a84',
  numb:      '#2a2a5a',
}

export function MoodHeatmap() {
  const { month: last30Days } = useMoodHistory()
  const days = getLast30Days()

  // date → mood 맵
  const moodByDate = new Map(last30Days.map((e) => [e.date, e.mood]))

  // 5열 × 6행 그리드
  const cols = 6
  const rows = 5
  const cellSize = 14
  const gap = 3

  return (
    <div className="px-4 py-3">
      <p className="font-pixel text-[10px] text-pixel-muted mb-3">30일 기분 히트맵</p>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${cols}, ${cellSize}px)`,
          gap,
          imageRendering: 'pixelated',
        }}
      >
        {days.map((date) => {
          const mood = moodByDate.get(date)
          return (
            <div
              key={date}
              style={{
                width: cellSize,
                height: cellSize,
                backgroundColor: mood ? MOOD_INTENSITY[mood] : '#1e1e3a',
                border: '1px solid #2a2a4a',
              }}
              title={date + (mood ? `: ${mood}` : '')}
            />
          )
        })}
        {/* 빈 셀 패딩 (30일이 cols*rows보다 작으면) */}
        {Array.from({ length: Math.max(0, cols * rows - days.length) }).map((_, i) => (
          <div
            key={`pad-${i}`}
            style={{
              width: cellSize,
              height: cellSize,
              backgroundColor: '#1a1a2e',
            }}
          />
        ))}
      </div>
      {/* 범례 */}
      <div className="flex gap-3 mt-3 flex-wrap">
        {[
          { color: '#f5e642', label: '기쁨/신남' },
          { color: '#a8ff78', label: '평온' },
          { color: '#6bc8e8', label: '슬픔' },
          { color: '#e94560', label: '불안/화남' },
          { color: '#6a6a84', label: '지침' },
          { color: '#1e1e3a', label: '기록없음' },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-1">
            <div style={{ width: 8, height: 8, backgroundColor: color, border: '1px solid #2a2a4a' }} />
            <span className="font-body text-[8px] text-pixel-muted">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
