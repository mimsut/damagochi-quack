import { useState } from 'react'
import { useActivityStore } from '@/store/activityStore'
import { useDuckStore } from '@/store/duckStore'
import { useMoodStore } from '@/store/moodStore'
import { useDuckState } from '@/hooks/useDuckState'
import { useStreak } from '@/hooks/useStreak'
import { ACTIVITY_WELLNESS_POINTS } from '@/lib/careConfig'
import { calculateWellness } from '@/lib/wellnessCalculator'
import { ActivityCard } from '@/components/activities/ActivityCard'
import { BreathingExercise } from '@/components/activities/BreathingExercise'
import { EmotionJournal } from '@/components/activities/EmotionJournal'
import { GratitudeLog } from '@/components/activities/GratitudeLog'
import { Affirmation } from '@/components/activities/Affirmation'
import { MiniMeditation } from '@/components/activities/MiniMeditation'
import { StretchGuide } from '@/components/activities/StretchGuide'
import { PixelModal } from '@/components/ui/PixelModal'
import type { ActivityType } from '@/types/activity.types'

interface Props {
  onComplete: (activityName: string) => void
}

const ACTIVITIES: {
  type: ActivityType
  label: string
  emoji: string
  desc: string
}[] = [
  { type: 'breathing', label: '호흡 운동',   emoji: '💨', desc: '4-7-8 / 박스 호흡으로 긴장 완화' },
  { type: 'journal',   label: '감정 일기',   emoji: '📝', desc: '지금 기분을 기록해요' },
  { type: 'gratitude', label: '감사 기록',   emoji: '💛', desc: '오늘 감사한 것 3가지' },
  { type: 'affirmation', label: '오늘의 확언', emoji: '✨', desc: '나를 위한 긍정 확언' },
  { type: 'meditation', label: '미니 명상',   emoji: '🌙', desc: '2분/5분 마음 비우기' },
  { type: 'stretch',   label: '스트레칭',    emoji: '🤸', desc: '5가지 직장인 스트레칭' },
]

export function ActivityScreen({ onComplete }: Props) {
  const todayCompleted = useActivityStore((s) => s.todayCompleted)
  const completeActivity = useActivityStore((s) => s.completeActivity)
  const careStats = useDuckStore((s) => s.careStats)
  const updateWellness = useDuckStore((s) => s.updateWellness)
  const todayMood = useMoodStore((s) => s.todayMood)
  const { streak } = useStreak()
  const { triggerExcited } = useDuckState()

  const [activeActivity, setActiveActivity] = useState<ActivityType | null>(null)

  const handleComplete = (type: ActivityType, label: string) => {
    const newCompleted = todayCompleted.includes(type) ? todayCompleted : [...todayCompleted, type]
    completeActivity(type)
    const score = calculateWellness({ careStats, todayMood, completedActivities: newCompleted, streak })
    updateWellness(score)
    triggerExcited()
    setActiveActivity(null)
    onComplete(label)
  }

  const completedCount = todayCompleted.length
  const totalCount = ACTIVITIES.length
  const wellnessGained = todayCompleted.reduce(
    (sum, t) => sum + (ACTIVITY_WELLNESS_POINTS[t] ?? 0), 0
  )

  const getModalTitle = (type: ActivityType) => {
    return ACTIVITIES.find((a) => a.type === type)?.label ?? ''
  }

  return (
    <div className="flex flex-col h-full">
      {/* 헤더 */}
      <div className="px-4 py-3 border-b border-pixel-border">
        <div className="flex items-center justify-between mb-2">
          <p className="font-pixel text-xs text-pixel-text">오늘의 활동</p>
          <p className="font-body text-[10px] text-pixel-muted">🔥 연속 {streak}일</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex-1 h-2 bg-pixel-card border border-pixel-border overflow-hidden">
            <div
              className="h-full bg-pixel-sky transition-all duration-500"
              style={{ width: `${(completedCount / totalCount) * 100}%` }}
            />
          </div>
          <p className="font-body text-[10px] text-pixel-muted shrink-0">
            {completedCount}/{totalCount} (+{wellnessGained}pt)
          </p>
        </div>
      </div>

      {/* 활동 목록 */}
      <div className="flex-1 overflow-y-auto">
        <div className="flex flex-col gap-px py-2">
          {ACTIVITIES.map((a) => (
            <ActivityCard
              key={a.type}
              type={a.type}
              label={a.label}
              emoji={a.emoji}
              desc={a.desc}
              completed={todayCompleted.includes(a.type)}
              wellness={ACTIVITY_WELLNESS_POINTS[a.type]}
              onClick={() => setActiveActivity(a.type)}
            />
          ))}
        </div>

        {completedCount === totalCount && (
          <div className="mx-4 mb-4 p-4 bg-pixel-card border border-pixel-green text-center">
            <p className="text-2xl mb-2">🦆✨</p>
            <p className="font-pixel text-[10px] text-pixel-green">오늘 모두 완료!</p>
            <p className="font-body text-xs text-pixel-muted mt-1">꽥꽥! 정말 대단해요!</p>
          </div>
        )}
      </div>

      {/* 활동 모달 */}
      <PixelModal
        open={activeActivity !== null}
        onClose={() => setActiveActivity(null)}
        title={activeActivity ? getModalTitle(activeActivity) : ''}
      >
        {activeActivity === 'breathing' && (
          <BreathingExercise onComplete={() => handleComplete('breathing', '호흡 운동')} />
        )}
        {activeActivity === 'journal' && (
          <EmotionJournal onComplete={() => handleComplete('journal', '감정 일기')} />
        )}
        {activeActivity === 'gratitude' && (
          <GratitudeLog onComplete={() => handleComplete('gratitude', '감사 기록')} />
        )}
        {activeActivity === 'affirmation' && (
          <Affirmation onComplete={() => handleComplete('affirmation', '오늘의 확언')} />
        )}
        {activeActivity === 'meditation' && (
          <MiniMeditation onComplete={() => handleComplete('meditation', '미니 명상')} />
        )}
        {activeActivity === 'stretch' && (
          <StretchGuide onComplete={() => handleComplete('stretch', '스트레칭')} />
        )}
      </PixelModal>
    </div>
  )
}
