import { FoodItem, PlayAction } from '@/types/duck.types'

export const FOODS: FoodItem[] = [
  {
    id: 'fish',
    name: '물고기',
    emoji: '🐟',
    hungerRestore: 30,
    happinessBonus: 0,
    dailyLimit: 3,
  },
  {
    id: 'bread',
    name: '빵조각',
    emoji: '🍞',
    hungerRestore: 15,
    happinessBonus: 5,
    dailyLimit: 2,
  },
  {
    id: 'water',
    name: '물',
    emoji: '💧',
    hungerRestore: 10,
    happinessBonus: 0,
    dailyLimit: 99,
  },
]

export const PLAY_ACTIONS: PlayAction[] = [
  {
    id: 'poke',
    name: '부리 콕콕',
    emoji: '👆',
    happinessGain: 10,
    description: '오리 부리를 콕콕 찔러보세요!',
  },
  {
    id: 'throw',
    name: '빵 던지기',
    emoji: '🍞',
    happinessGain: 20,
    description: '타이밍에 맞춰 빵을 던져보세요!',
  },
  {
    id: 'quiz',
    name: '오리 퀴즈',
    emoji: '❓',
    happinessGain: 15,
    description: '직장인 공감 퀴즈!',
  },
]

export const ACTIVITY_WELLNESS_POINTS: Record<string, number> = {
  breathing: 10,
  journal: 15,
  gratitude: 15,
  affirmation: 5,
  meditation: 20,
  stretch: 8,
}
