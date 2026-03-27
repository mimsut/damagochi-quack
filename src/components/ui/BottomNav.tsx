type Screen = 'home' | 'activity' | 'journal' | 'settings'

interface Props {
  current: Screen
  onChange: (screen: Screen) => void
}

const TABS: { id: Screen; label: string; icon: string }[] = [
  { id: 'home',     label: '홈',  icon: '🦆' },
  { id: 'activity', label: '활동', icon: '✨' },
  { id: 'journal',  label: '기록', icon: '📖' },
  { id: 'settings', label: '설정', icon: '⚙️' },
]

export function BottomNav({ current, onChange }: Props) {
  return (
    <nav className="flex bg-pixel-panel border-t-2 border-pixel-border">
      {TABS.map((tab) => {
        const active = current === tab.id
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={[
              'flex-1 flex flex-col items-center justify-center py-3 gap-1 font-pixel text-[10px]',
              'transition-none cursor-pointer',
              active
                ? 'text-pixel-sky bg-pixel-card'
                : 'text-pixel-muted hover:text-pixel-text',
            ].join(' ')}
          >
            <span className="text-lg leading-none">{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        )
      })}
    </nav>
  )
}

export type { Screen }
