import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { MoodStoreState, MoodStoreActions } from '@/types/store.types'
import { MoodType } from '@/types/mood.types'
import { getTodayString } from '@/lib/dateUtils'

type MoodStore = MoodStoreState & MoodStoreActions

export const useMoodStore = create<MoodStore>()(
  persist(
    (set, get) => ({
      todayMood: null,
      checkInDone: false,
      lastCheckInDate: null,

      setMood: (mood: MoodType) =>
        set({
          todayMood: mood,
          checkInDone: true,
          lastCheckInDate: getTodayString(),
        }),

      resetIfNewDay: () => {
        const today = getTodayString()
        if (get().lastCheckInDate !== today) {
          set({ todayMood: null, checkInDone: false })
        }
      },
    }),
    { name: 'mood-store' },
  ),
)
