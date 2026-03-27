import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { DuckStoreState, DuckStoreActions } from '@/types/store.types'
import { FOODS } from '@/lib/careConfig'
import { getTodayString } from '@/lib/dateUtils'

const INITIAL_STATS = { hunger: 80, happiness: 80, fatigue: 20 }

const DECAY_PER_MS = {
  hunger: 6 / (60 * 60 * 1000),      // 시간당 -6
  happiness: 4 / (60 * 60 * 1000),   // 시간당 -4
  fatigue: 5 / (60 * 60 * 1000),     // 시간당 +5
}

const SLEEP_FATIGUE_RESTORE_PER_MS = 40 / (20 * 60 * 1000) // 20분에 -40

type DuckStore = DuckStoreState & DuckStoreActions & {
  foodConsumedToday: Record<string, number>
  lastEvolutionCheckDate: string | null
}

export const useDuckStore = create<DuckStore>()(
  persist(
    (set, get) => ({
      // State
      name: '오리',
      stage: 'egg',
      careStats: INITIAL_STATS,
      lastInteraction: Date.now(),
      wellnessScore: 50,
      evolutionDay: 0,
      isSleeping: false,
      sleepStartTime: null,
      xp: 0,
      foodConsumedToday: {},
      lastEvolutionCheckDate: null,

      // Actions
      setName: (name) => set({ name }),

      feed: (foodId) => {
        const food = FOODS.find((f) => f.id === foodId)
        if (!food) return
        const state = get()
        const todayConsumed = state.foodConsumedToday[foodId] ?? 0
        if (todayConsumed >= food.dailyLimit) return
        if (state.careStats.hunger >= 100) return

        set((s) => ({
          careStats: {
            ...s.careStats,
            hunger: Math.min(100, s.careStats.hunger + food.hungerRestore),
            happiness: Math.min(100, s.careStats.happiness + food.happinessBonus),
          },
          foodConsumedToday: {
            ...s.foodConsumedToday,
            [foodId]: todayConsumed + 1,
          },
          lastInteraction: Date.now(),
          xp: s.xp + 5,
        }))
      },

      play: (actionId) => {
        const gains: Record<string, number> = { poke: 10, throw: 20, quiz: 15 }
        const gain = gains[actionId] ?? 10
        set((s) => ({
          careStats: {
            ...s.careStats,
            happiness: Math.min(100, s.careStats.happiness + gain),
          },
          lastInteraction: Date.now(),
          xp: s.xp + gain,
        }))
      },

      sleep: () => set({ isSleeping: true, sleepStartTime: Date.now() }),

      wake: () => {
        const { sleepStartTime } = get()
        if (!sleepStartTime) { set({ isSleeping: false }); return }
        const elapsed = Date.now() - sleepStartTime
        const restored = Math.min(40, elapsed * SLEEP_FATIGUE_RESTORE_PER_MS)
        set((s) => ({
          isSleeping: false,
          sleepStartTime: null,
          careStats: {
            ...s.careStats,
            fatigue: Math.max(0, s.careStats.fatigue - restored),
          },
          lastInteraction: Date.now(),
          xp: s.xp + 15,
        }))
      },

      applyDecay: (elapsedMs) => {
        set((s) => {
          const newHunger = Math.max(0, s.careStats.hunger - elapsedMs * DECAY_PER_MS.hunger)
          const newHappiness = Math.max(0, s.careStats.happiness - elapsedMs * DECAY_PER_MS.happiness)
          const newFatigue = Math.min(100, s.careStats.fatigue + elapsedMs * DECAY_PER_MS.fatigue)
          return {
            careStats: { hunger: newHunger, happiness: newHappiness, fatigue: newFatigue },
          }
        })
      },

      updateWellness: (score) => set({ wellnessScore: score }),

      checkEvolution: () => {
        const { stage, evolutionDay, careStats, lastEvolutionCheckDate } = get()
        const today = getTodayString()
        if (lastEvolutionCheckDate === today) return false

        let evolved = false
        if (stage === 'egg' && evolutionDay >= 3 && careStats.hunger > 40) {
          set({ stage: 'baby', lastEvolutionCheckDate: today })
          evolved = true
        } else if (stage === 'baby' && evolutionDay >= 10) {
          set({ stage: 'teen', lastEvolutionCheckDate: today })
          evolved = true
        } else if (stage === 'teen' && evolutionDay >= 21) {
          set({ stage: 'adult', lastEvolutionCheckDate: today })
          evolved = true
        }
        return evolved
      },

      incrementDay: () =>
        set((s) => ({
          evolutionDay: s.evolutionDay + 1,
          foodConsumedToday: {},
        })),
    }),
    { name: 'duck-store' },
  ),
)
