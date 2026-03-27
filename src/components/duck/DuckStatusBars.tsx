import { CareStats } from '@/types/duck.types'
import { PixelProgressBar } from '@/components/ui/PixelProgressBar'

interface Props {
  stats: CareStats
}

export function DuckStatusBars({ stats }: Props) {
  const hungerDanger = stats.hunger <= 20
  const happinessDanger = stats.happiness <= 20
  const fatigueDanger = stats.fatigue >= 80

  return (
    <div className="flex flex-col gap-2 px-4 py-3 bg-pixel-panel border-y border-pixel-border">
      <PixelProgressBar
        value={stats.hunger}
        color={hungerDanger ? 'red' : 'orange'}
        label="🐟 배고픔"
        danger={hungerDanger}
        showValue
      />
      <PixelProgressBar
        value={stats.happiness}
        color={happinessDanger ? 'red' : 'sky'}
        label="⭐ 행복도"
        danger={happinessDanger}
        showValue
      />
      <PixelProgressBar
        value={100 - stats.fatigue}
        color={fatigueDanger ? 'red' : 'green'}
        label="😴 활력"
        danger={fatigueDanger}
        showValue
      />
    </div>
  )
}
