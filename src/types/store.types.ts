import { CareStats, DuckStage } from './duck.types'
import { MoodType } from './mood.types'
import { ActivityType } from './activity.types'

export interface DuckStoreState {
  name: string
  stage: DuckStage
  careStats: CareStats
  lastInteraction: number   // timestamp
  wellnessScore: number     // 0-100
  evolutionDay: number      // 앱 사용 일수
  isSleeping: boolean
  sleepStartTime: number | null
  xp: number
}

export interface DuckStoreActions {
  setName: (name: string) => void
  feed: (foodId: string) => void
  play: (actionId: string) => void
  sleep: () => void
  wake: () => void
  applyDecay: (elapsedMs: number) => void
  updateWellness: (score: number) => void
  checkEvolution: () => boolean
  incrementDay: () => void
}

export interface MoodStoreState {
  todayMood: MoodType | null
  checkInDone: boolean
  lastCheckInDate: string | null
}

export interface MoodStoreActions {
  setMood: (mood: MoodType) => void
  resetIfNewDay: () => void
}

export interface ActivityStoreState {
  todayCompleted: ActivityType[]
  streak: number
  lastActivityDate: string | null
}

export interface ActivityStoreActions {
  completeActivity: (type: ActivityType) => void
  resetIfNewDay: () => void
}

export interface SettingsStoreState {
  workStart: number    // 0-23 시간
  workEnd: number
  messageIntervalMin: number  // 30 | 60 | 90
  notifPermission: NotificationPermission | 'unknown'
  soundEnabled: boolean
}

export interface SettingsStoreActions {
  update: (partial: Partial<SettingsStoreState>) => void
}
