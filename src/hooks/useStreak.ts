import { useActivityStore } from '@/store/activityStore'

export function useStreak() {
  const streak = useActivityStore((s) => s.streak)
  const lastActivityDate = useActivityStore((s) => s.lastActivityDate)
  const todayCompleted = useActivityStore((s) => s.todayCompleted)

  return { streak, lastActivityDate, todayCompleted, completedCount: todayCompleted.length }
}
