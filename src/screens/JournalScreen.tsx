import { useState } from 'react'
import { useMoodHistory } from '@/hooks/useMoodHistory'
import { MoodCheckIn } from '@/components/mood/MoodCheckIn'
import { StatsScreen } from '@/screens/StatsScreen'
import type { MoodType } from '@/types/mood.types'

const MOOD_EMOJI: Record<MoodType, string> = {
  joy: '😊', calm: '😌', excited: '🤩',
  sadness: '😢', anxiety: '😰', anger: '😤',
  exhausted: '😩', numb: '😶',
}
const MOOD_LABELS: Record<MoodType, string> = {
  joy: '기쁨', calm: '평온', excited: '신남',
  sadness: '슬픔', anxiety: '불안', anger: '화남',
  exhausted: '지침', numb: '무감각',
}
const MOOD_COLORS: Record<MoodType, string> = {
  joy: '#f5e642', calm: '#a8ff78', excited: '#f5a623',
  sadness: '#53d8fb', anxiety: '#e94560', anger: '#ff6b6b',
  exhausted: '#b0b0c4', numb: '#4a4a8a',
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr + 'T12:00:00')
  return d.toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', weekday: 'short' })
}

export function JournalScreen() {
  const { week, loading } = useMoodHistory()
  const [tab, setTab] = useState<'journal' | 'stats'>('journal')

  return (
    <div className="flex flex-col h-full">
      {/* 헤더 + 탭 */}
      <div className="border-b border-pixel-border">
        <div className="flex">
          {(['journal', 'stats'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-3 font-pixel text-[10px] transition-none ${
                tab === t ? 'text-pixel-sky border-b-2 border-pixel-sky' : 'text-pixel-muted'
              }`}
            >
              {t === 'journal' ? '📖 감정 일기' : '📊 통계'}
            </button>
          ))}
        </div>
      </div>

      {tab === 'journal' ? (
        <div className="flex flex-col h-full overflow-hidden">
          {/* 오늘 체크인 */}
          <MoodCheckIn />

          {/* 최근 기록 */}
          <div className="flex-1 overflow-y-auto">
            <div className="px-4 pt-3 pb-1">
              <p className="font-pixel text-[10px] text-pixel-muted">최근 기록</p>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-10">
                <p className="font-body text-sm text-pixel-muted">로딩 중... 꽥</p>
              </div>
            ) : week.length === 0 ? (
              <div className="flex flex-col items-center py-10 gap-3">
                <div className="text-4xl">🦆</div>
                <p className="font-body text-sm text-pixel-muted text-center">
                  아직 기록이 없어요.<br />오늘 기분부터 체크인해 보세요!
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-px px-4 pb-4 pt-2">
                {[...week].reverse().map((entry) => (
                  <div
                    key={entry.timestamp}
                    className="bg-pixel-card border border-pixel-border px-4 py-3 flex gap-3"
                  >
                    <span className="text-xl flex-shrink-0">{MOOD_EMOJI[entry.mood]}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-pixel text-[10px]" style={{ color: MOOD_COLORS[entry.mood] }}>
                          {MOOD_LABELS[entry.mood]}
                        </p>
                        <p className="font-body text-[9px] text-pixel-muted">{formatDate(entry.date)}</p>
                      </div>
                      {(entry.tags?.length ?? 0) > 0 && (
                        <div className="flex flex-wrap gap-1 mb-1">
                          {entry.tags?.map((tag) => (
                            <span key={tag} className="font-body text-[8px] text-pixel-muted border border-pixel-border px-1">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                      {entry.note && (
                        <p className="font-body text-xs text-pixel-text leading-relaxed line-clamp-2">
                          {entry.note}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        <StatsScreen />
      )}
    </div>
  )
}
