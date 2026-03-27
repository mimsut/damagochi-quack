import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { ActivityStoreState, ActivityStoreActions } from '@/types/store.types'
import { ActivityType } from '@/types/activity.types'
import { getTodayString } from '@/lib/dateUtils'

type ActivityStore = ActivityStoreState & ActivityStoreActions

export const useActivityStore = create<ActivityStore>()(
  persist(
    (set, get) => ({
      todayCompleted: [],
      streak: 0,
      lastActivityDate: null,

      completeActivity: (type: ActivityType) => {
        const today = getTodayString()
        const state = get()
        if (state.todayCompleted.includes(type)) return

        const lastDate = state.lastActivityDate
        let newStreak = state.streak
        if (lastDate === null) {
          newStreak = 1
        } else {
          const last = new Date(lastDate)
          const now = new Date(today)
          const diffDays = Math.round((now.getTime() - last.getTime()) / 86400000)
          if (diffDays === 1) newStreak = state.streak + 1
          else if (diffDays === 0) newStreak = state.streak
          else newStreak = 1
        }

        set({
          todayCompleted: [...state.todayCompleted, type],
          streak: newStreak,
          lastActivityDate: today,
        })
      },

      resetIfNewDay: () => {
        const today = getTodayString()
        const { lastActivityDate } = get()
        if (lastActivityDate && lastActivityDate !== today) {
          const last = new Date(lastActivityDate)
          const now = new Date(today)
          const diffDays = Math.round((now.getTime() - last.getTime()) / 86400000)
          if (diffDays > 1) set({ streak: 0 })
          set({ todayCompleted: [] })
        }
      },
    }),
    { name: 'activity-store' },
  ),
)
