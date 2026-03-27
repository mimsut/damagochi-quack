export type DuckStage = 'egg' | 'baby' | 'teen' | 'adult'

export type DuckState =
  | 'happy'
  | 'normal'
  | 'hungry'
  | 'tired'
  | 'sad'
  | 'lonely'
  | 'excited'
  | 'sick'
  | 'sleeping'
  | 'growing'

export interface CareStats {
  hunger: number    // 0-100, 낮을수록 배고픔
  happiness: number // 0-100, 낮을수록 슬픔
  fatigue: number   // 0-100, 높을수록 피곤
}

export interface FoodItem {
  id: string
  name: string
  emoji: string
  hungerRestore: number
  happinessBonus: number
  dailyLimit: number
}

export type PlayActionId = 'poke' | 'throw' | 'quiz'

export interface PlayAction {
  id: PlayActionId
  name: string
  emoji: string
  happinessGain: number
  description: string
}
