import { useSettingsStore } from '@/store/settingsStore'
import { useDuckStore } from '@/store/duckStore'
import { PixelButton } from '@/components/ui/PixelButton'
import { useMoodHistory } from '@/hooks/useMoodHistory'

function exportJSON(data: unknown, filename: string) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-pixel-border px-4">
      <p className="font-body text-sm text-pixel-text">{label}</p>
      <div>{children}</div>
    </div>
  )
}

function NumberInput({ value, onChange, min, max }: { value: number; onChange: (v: number) => void; min: number; max: number }) {
  return (
    <div className="flex items-center gap-2">
      <button
        className="font-pixel text-xs text-pixel-sky border border-pixel-sky w-6 h-6 flex items-center justify-center active:opacity-60"
        onClick={() => onChange(Math.max(min, value - 1))}
      >-</button>
      <span className="font-pixel text-xs text-pixel-text w-6 text-center">{value}</span>
      <button
        className="font-pixel text-xs text-pixel-sky border border-pixel-sky w-6 h-6 flex items-center justify-center active:opacity-60"
        onClick={() => onChange(Math.min(max, value + 1))}
      >+</button>
    </div>
  )
}

export function SettingsScreen() {
  const duckName = useDuckStore((s) => s.name)
  const setName = useDuckStore((s) => s.setName)
  const careStats = useDuckStore((s) => s.careStats)
  const wellnessScore = useDuckStore((s) => s.wellnessScore)

  const { workStart, workEnd, messageIntervalMin, notifPermission, soundEnabled, update } =
    useSettingsStore()

  const { week, month } = useMoodHistory()

  const handleNameEdit = () => {
    const newName = prompt('오리 이름을 입력해주세요 (최대 8자)', duckName)
    if (newName && newName.trim()) setName(newName.trim().slice(0, 8))
  }

  const handleRequestNotif = async () => {
    const result = await Notification.requestPermission()
    update({ notifPermission: result })
  }

  const handleExport = () => {
    exportJSON(
      {
        exportDate: new Date().toISOString(),
        duck: { name: duckName, careStats, wellnessScore },
        moodEntries: { week, month },
      },
      `damagochi-export-${new Date().toISOString().slice(0, 10)}.json`
    )
  }

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      <div className="px-4 py-3 border-b border-pixel-border">
        <p className="font-pixel text-xs text-pixel-text">설정</p>
      </div>

      <div className="px-4 pt-4 pb-1">
        <p className="font-pixel text-[10px] text-pixel-muted">오리 설정</p>
      </div>

      <Row label="오리 이름">
        <button onClick={handleNameEdit} className="font-body text-sm text-pixel-sky border-b border-pixel-sky">
          {duckName} ✏️
        </button>
      </Row>

      <div className="px-4 pt-4 pb-1">
        <p className="font-pixel text-[10px] text-pixel-muted">알림 설정</p>
      </div>

      <Row label="업무 시작 시간">
        <NumberInput value={workStart} onChange={(v) => update({ workStart: v })} min={6} max={12} />
      </Row>
      <Row label="업무 종료 시간">
        <NumberInput value={workEnd} onChange={(v) => update({ workEnd: v })} min={14} max={22} />
      </Row>
      <Row label="메시지 간격 (분)">
        <div className="flex gap-1">
          {[30, 60, 90].map((v) => (
            <button
              key={v}
              onClick={() => update({ messageIntervalMin: v })}
              className={`font-pixel text-[10px] px-2 py-1 border transition-all ${
                messageIntervalMin === v ? 'border-pixel-sky text-pixel-sky' : 'border-pixel-border text-pixel-muted'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </Row>
      <Row label="데스크탑 알림">
        {notifPermission === 'granted' ? (
          <span className="font-body text-xs text-pixel-green">허용됨 ✓</span>
        ) : notifPermission === 'denied' ? (
          <span className="font-body text-xs" style={{ color: '#e94560' }}>차단됨</span>
        ) : (
          <PixelButton variant="secondary" size="sm" onClick={handleRequestNotif}>허용하기</PixelButton>
        )}
      </Row>
      <Row label="소리">
        <button
          onClick={() => update({ soundEnabled: !soundEnabled })}
          className={`font-pixel text-[10px] px-3 py-1 border ${
            soundEnabled ? 'border-pixel-sky text-pixel-sky' : 'border-pixel-border text-pixel-muted'
          }`}
        >
          {soundEnabled ? '켜짐' : '꺼짐'}
        </button>
      </Row>

      <div className="px-4 pt-4 pb-1">
        <p className="font-pixel text-[10px] text-pixel-muted">데이터</p>
      </div>

      <div className="px-4 py-3">
        <PixelButton variant="secondary" size="md" className="w-full" onClick={handleExport}>
          📥 데이터 내보내기 (JSON)
        </PixelButton>
      </div>

      <div className="px-4 py-4 mt-auto">
        <p className="font-body text-[9px] text-pixel-muted text-center">멘탈케어 오리 v1.0.0 🦆</p>
      </div>
    </div>
  )
}
