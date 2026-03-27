import { DuckState, DuckStage, CareStats } from '@/types/duck.types'

export interface DuckStateConfig {
  animation: string  // CSS animation class name
  label: string
  priority: number   // 높을수록 우선
}

export const DUCK_STATE_CONFIG: Record<DuckState, DuckStateConfig> = {
  growing:  { animation: 'duck-grow',    label: '성장 중!',   priority: 10 },
  sick:     { animation: 'duck-sick',    label: '아파요...',  priority: 9 },
  sleeping: { animation: 'duck-sleep',   label: '쿨쿨...',   priority: 8 },
  excited:  { animation: 'duck-excited', label: '신나요!',   priority: 7 },
  hungry:   { animation: 'duck-peck',    label: '배고파요...',priority: 6 },
  tired:    { animation: 'duck-tired',   label: '피곤해요...', priority: 5 },
  sad:      { animation: 'duck-sad',     label: '슬퍼요...',  priority: 4 },
  lonely:   { animation: 'duck-idle',    label: '보고 싶었어요!', priority: 3 },
  happy:    { animation: 'duck-happy',   label: '행복해요!',  priority: 2 },
  normal:   { animation: 'duck-idle',    label: '안녕하세요!', priority: 1 },
}

// 스탯과 context로부터 현재 DuckState를 결정
export function computeDuckState(params: {
  careStats: CareStats
  isSleeping: boolean
  lastInteraction: number
  isExcited?: boolean
  isGrowing?: boolean
}): DuckState {
  const { careStats, isSleeping, lastInteraction, isExcited, isGrowing } = params

  if (isGrowing) return 'growing'
  if (isSleeping) return 'sleeping'
  if (isExcited) return 'excited'

  const allDanger = careStats.hunger <= 20 && careStats.happiness <= 20 && careStats.fatigue >= 80
  if (allDanger) return 'sick'

  const hoursOffline = (Date.now() - lastInteraction) / (1000 * 60 * 60)
  if (hoursOffline >= 12) return 'lonely'

  if (careStats.hunger <= 20) return 'hungry'
  if (careStats.fatigue >= 70) return 'tired'
  if (careStats.happiness <= 30) return 'sad'

  const isHappy =
    careStats.happiness >= 70 && careStats.hunger >= 60 && careStats.fatigue <= 40
  if (isHappy) return 'happy'

  return 'normal'
}

// 진화 단계별 표시 이름
export const STAGE_NAMES: Record<DuckStage, string> = {
  egg:   '알',
  baby:  '아기오리',
  teen:  '청소년오리',
  adult: '어른오리',
}

// 진화 단계별 색상
export const STAGE_COLORS: Record<DuckStage, string> = {
  egg:   '#f5e642',
  baby:  '#f5a623',
  teen:  '#53d8fb',
  adult: '#a8ff78',
}
