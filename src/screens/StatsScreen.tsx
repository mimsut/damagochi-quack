import { useDuckStore } from '@/store/duckStore'
import { useStreak } from '@/hooks/useStreak'
import { MoodChart } from '@/components/mood/MoodChart'
import { MoodHeatmap } from '@/components/mood/MoodHeatmap'
import { STAGE_NAMES, STAGE_COLORS } from '@/lib/duckConfig'
import { ACTIVITY_WELLNESS_POINTS } from '@/lib/careConfig'
import type { ActivityType } from '@/types/activity.types'

const ACTIVITY_LABELS: Record<ActivityType, string> = {
  breathing: '호흡 운동',
  journal: '감정 일기',
  gratitude: '감사 기록',
  affirmation: '오늘의 확언',
  meditation: '미니 명상',
  stretch: '스트레칭',
}

export function StatsScreen() {
  const wellnessScore = useDuckStore((s) => s.wellnessScore)
  const stage = useDuckStore((s) => s.stage)
  const evolutionDay = useDuckStore((s) => s.evolutionDay)
  const { streak, todayCompleted, completedCount } = useStreak()

  const totalWellnessToday = todayCompleted.reduce(
    (sum, t) => sum + (ACTIVITY_WELLNESS_POINTS[t] ?? 0), 0
  )

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      {/* 헤더 */}
      <div className="px-4 py-3 border-b border-pixel-border">
        <p className="font-pixel text-xs text-pixel-text">통계</p>
      </div>

      {/* 웰니스 점수 */}
      <div className="px-4 py-4 border-b border-pixel-border">
        <div className="flex items-center justify-between mb-3">
          <p className="font-pixel text-[10px] text-pixel-muted">웰니스 점수</p>
          <p className="font-pixel text-lg text-pixel-sky">{wellnessScore}</p>
        </div>
        <div className="h-3 bg-pixel-card border border-pixel-border overflow-hidden">
          <div
            className="h-full transition-all duration-700"
            style={{
              width: `${wellnessScore}%`,
              backgroundColor: wellnessScore >= 70 ? '#a8ff78' : wellnessScore >= 40 ? '#f5a623' : '#e94560',
            }}
          />
        </div>
        <p className="font-body text-[9px] text-pixel-muted mt-1 text-right">
          {wellnessScore >= 80 ? '최상' : wellnessScore >= 60 ? '좋음' : wellnessScore >= 40 ? '보통' : '관리 필요'}
        </p>
      </div>

      {/* 오리 상태 + 스트릭 */}
      <div className="grid grid-cols-3 border-b border-pixel-border">
        <div className="px-3 py-3 text-center border-r border-pixel-border">
          <p className="font-body text-[9px] text-pixel-muted mb-1">오리 단계</p>
          <p className="font-pixel text-[10px]" style={{ color: STAGE_COLORS[stage] }}>
            {STAGE_NAMES[stage]}
          </p>
        </div>
        <div className="px-3 py-3 text-center border-r border-pixel-border">
          <p className="font-body text-[9px] text-pixel-muted mb-1">연속</p>
          <p className="font-pixel text-[10px] text-pixel-yellow">🔥 {streak}일</p>
        </div>
        <div className="px-3 py-3 text-center">
          <p className="font-body text-[9px] text-pixel-muted mb-1">{evolutionDay}일차</p>
          <p className="font-pixel text-[10px] text-pixel-sky">+{totalWellnessToday}pt</p>
        </div>
      </div>

      {/* 오늘 활동 */}
      <div className="px-4 py-3 border-b border-pixel-border">
        <p className="font-pixel text-[10px] text-pixel-muted mb-2">오늘 완료한 활동</p>
        {todayCompleted.length === 0 ? (
          <p className="font-body text-xs text-pixel-muted">아직 완료한 활동이 없어요. 꽥</p>
        ) : (
          <div className="flex flex-wrap gap-1.5">
            {todayCompleted.map((t) => (
              <span
                key={t}
                className="font-body text-[10px] text-pixel-green border border-pixel-green px-2 py-0.5"
              >
                {ACTIVITY_LABELS[t]} ✓
              </span>
            ))}
          </div>
        )}
        <p className="font-body text-[10px] text-pixel-muted mt-1">
          {completedCount}/6 활동 완료
        </p>
      </div>

      {/* 기분 차트 */}
      <div className="border-b border-pixel-border">
        <MoodChart />
      </div>

      {/* 기분 히트맵 */}
      <div>
        <MoodHeatmap />
      </div>
    </div>
  )
}
