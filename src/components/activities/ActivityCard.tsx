import type { ActivityType } from '@/types/activity.types'

interface Props {
  type: ActivityType
  label: string
  emoji: string
  desc: string
  completed: boolean
  wellness: number
  onClick: () => void
}

export function ActivityCard({ label, emoji, desc, completed, wellness, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 border transition-all active:translate-y-[1px] ${
        completed
          ? 'border-pixel-green bg-pixel-card opacity-80'
          : 'border-pixel-border bg-pixel-card hover:border-pixel-sky'
      }`}
    >
      <span className="text-2xl flex-shrink-0">{emoji}</span>
      <div className="flex-1 text-left min-w-0">
        <p className={`font-pixel text-[11px] ${completed ? 'text-pixel-green' : 'text-pixel-text'}`}>
          {label}
          {completed && ' ✓'}
        </p>
        <p className="font-body text-[10px] text-pixel-muted truncate">{desc}</p>
      </div>
      <div className="flex-shrink-0 text-right">
        <p className="font-pixel text-[9px] text-pixel-sky">+{wellness}pt</p>
        {completed && <p className="font-body text-[9px] text-pixel-green">완료!</p>}
      </div>
    </button>
  )
}
