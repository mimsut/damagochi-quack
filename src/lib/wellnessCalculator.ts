import { CareStats } from '@/types/duck.types'
import { MoodType } from '@/types/mood.types'
import { ActivityType } from '@/types/activity.types'
import { ACTIVITY_WELLNESS_POINTS } from './careConfig'

const MOOD_SCORES: Record<MoodType, number> = {
  joy: 30,
  calm: 25,
  excited: 28,
  numb: 10,
  exhausted: 8,
  anxiety: 5,
  sadness: 5,
  anger: 3,
}

export function calculateWellness(params: {
  careStats: CareStats
  todayMood: MoodType | null
  completedActivities: ActivityType[]
  streak: number
}): number {
  const { careStats, todayMood, completedActivities, streak } = params

  // 케어 스탯 점수 (최대 30점)
  const careAvg =
    (careStats.hunger + careStats.happiness + (100 - careStats.fatigue)) / 3
  const careScore = (careAvg / 100) * 30

  // 기분 점수 (최대 30점)
  const moodScore = todayMood ? (MOOD_SCORES[todayMood] / 30) * 30 : 0

  // 활동 점수 (최대 30점)
  const activityRaw = completedActivities.reduce(
    (sum, a) => sum + (ACTIVITY_WELLNESS_POINTS[a] ?? 0),
    0,
  )
  const activityScore = Math.min(30, activityRaw)

  // 스트릭 보너스 (최대 10점)
  const streakScore = Math.min(10, streak)

  return Math.round(careScore + moodScore + activityScore + streakScore)
}
