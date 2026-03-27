export type ActivityType =
  | 'breathing'
  | 'journal'
  | 'gratitude'
  | 'affirmation'
  | 'meditation'
  | 'stretch'

export interface ActivityRecord {
  id: string
  date: string       // YYYY-MM-DD
  timestamp: number
  type: ActivityType
  durationSec?: number
}

export interface StreakData {
  current: number
  longest: number
  lastActivityDate: string | null
}
