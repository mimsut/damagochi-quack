export type MoodType =
  | 'joy'
  | 'sadness'
  | 'anger'
  | 'anxiety'
  | 'exhausted'
  | 'calm'
  | 'excited'
  | 'numb'

export interface MoodEntry {
  id: string
  date: string       // YYYY-MM-DD
  timestamp: number
  mood: MoodType
  note?: string
  tags?: EmotionTag[]
}

export type EmotionTag =
  | 'stress'
  | 'achievement'
  | 'exhausted'
  | 'meeting'
  | 'deadline'
  | 'teamwork'
  | 'growth'
  | 'conflict'
