import { useState, useCallback } from 'react'
import { useDuckStore } from '@/store/duckStore'
import { useDuckState } from '@/hooks/useDuckState'
import { useCareDecay } from '@/hooks/useCareDecay'
import { DuckSprite } from '@/components/duck/DuckSprite'
import { DuckSpeechBubble } from '@/components/duck/DuckSpeechBubble'
import { DuckStatusBars } from '@/components/duck/DuckStatusBars'
import { CareActions } from '@/components/duck/CareActions'
import { DuckEvolutionModal } from '@/components/duck/DuckEvolutionModal'
import { PixelButton } from '@/components/ui/PixelButton'
import { STAGE_NAMES } from '@/lib/duckConfig'
import { pickCareMessage, pickRandomMessage } from '@/lib/boostMessages'

interface Props {
  boostMessage?: string
  onDismissBoost?: () => void
}

export function HomeScreen({ boostMessage, onDismissBoost }: Props) {
  useCareDecay()

  const name = useDuckStore((s) => s.name)
  const stage = useDuckStore((s) => s.stage)
  const careStats = useDuckStore((s) => s.careStats)
  const xp = useDuckStore((s) => s.xp)
  const evolutionDay = useDuckStore((s) => s.evolutionDay)
  const isSleeping = useDuckStore((s) => s.isSleeping)
  const wake = useDuckStore((s) => s.wake)

  const { state: duckState, triggerExcited, triggerGrowing } = useDuckState()

  const [bubble, setBubble] = useState<{ message: string; visible: boolean }>({ message: '', visible: false })
  const [evolutionModal, setEvolutionModal] = useState<{ open: boolean; newStage: typeof stage }>({
    open: false,
    newStage: stage,
  })

  const handleDuckClick = useCallback(() => {
    if (isSleeping) {
      wake()
      setBubble({ message: '꽥?! 깜짝이야... 깨웠군요 😴', visible: true })
      return
    }
    const msg = pickCareMessage(careStats.hunger, careStats.happiness)
    setBubble({ message: msg?.text ?? pickRandomMessage().text, visible: true })
    triggerExcited()
  }, [isSleeping, careStats.hunger, careStats.happiness, triggerExcited, wake])

  const handleFed = useCallback(() => {
    const msgs = ['꽥꽥! 맛있어요! 🐟', '냠냠... 감사해요! 꽥 🦆', '배부르다~ 꽥꽥! ✨']
    setBubble({ message: msgs[Math.floor(Math.random() * msgs.length)], visible: true })
    triggerExcited()
  }, [triggerExcited])

  const handlePlayed = useCallback(() => {
    const msgs = ['꽥꽥꽥! 신나요! 🎉', '같이 놀아줘서 고마워요! 꽥 ⭐', '더 놀아요~ 꽥꽥! 🦆']
    setBubble({ message: msgs[Math.floor(Math.random() * msgs.length)], visible: true })
    triggerExcited()
  }, [triggerExcited])

  const handleSlept = useCallback(() => {
    setBubble({ message: '꽥... 쿨쿨... 😴 (재우기 중이에요)', visible: true })
  }, [])

  // Boost message (from interval timer) shown when no local bubble is active
  const activeBubbleMessage = bubble.visible ? bubble.message : (boostMessage ?? '')
  const activeBubbleVisible = bubble.visible || !!boostMessage
  const handleBubbleClose = useCallback(() => {
    setBubble((b) => ({ ...b, visible: false }))
    onDismissBoost?.()
  }, [onDismissBoost])

  const xpThresholds: Record<string, number> = { egg: 50, baby: 150, teen: 300, adult: Infinity }
  const xpMax = xpThresholds[stage] ?? 999
  const xpPct = Math.min(100, Math.round((xp / xpMax) * 100))

  return (
    <div className="flex flex-col h-full">
      {/* 헤더 */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-pixel-border">
        <div>
          <p className="font-pixel text-xs text-pixel-sky">{name}</p>
          <p className="font-body text-[10px] text-pixel-muted">{STAGE_NAMES[stage]} · {evolutionDay}일차</p>
        </div>
        <div className="text-right">
          <p className="font-body text-[10px] text-pixel-muted mb-1">경험치 {xp}/{xpMax === Infinity ? '최고' : xpMax}</p>
          <div className="w-24 h-2 bg-pixel-card border border-pixel-border overflow-hidden">
            <div className="h-full bg-pixel-sky transition-all duration-500" style={{ width: `${xpPct}%` }} />
          </div>
        </div>
      </div>

      {/* 말풍선 */}
      <div className="pt-2">
        <DuckSpeechBubble
          message={activeBubbleMessage}
          visible={activeBubbleVisible}
          onClose={handleBubbleClose}
        />
      </div>

      {/* 오리 스프라이트 */}
      <div className="flex items-center justify-center py-4 cursor-pointer select-none" onClick={handleDuckClick}>
        <DuckSprite state={duckState} stage={stage} size={112} onClick={handleDuckClick} />
      </div>

      {/* 수면 중 깨우기 버튼 */}
      {isSleeping && (
        <div className="flex justify-center pb-2">
          <PixelButton variant="ghost" size="sm" onClick={() => { wake(); setBubble({ message: '꽥?! 깜짝이야! 😲', visible: true }) }}>
            깨우기
          </PixelButton>
        </div>
      )}

      {/* 스탯 바 */}
      <DuckStatusBars stats={careStats} />

      {/* 케어 액션 */}
      <CareActions onFed={handleFed} onPlayed={handlePlayed} onSlept={handleSlept} />

      {/* 빠른 메시지 버튼 */}
      <div className="px-4 pb-3">
        <PixelButton
          variant="ghost"
          size="sm"
          className="w-full text-[10px]"
          onClick={() => setBubble({ message: pickRandomMessage('cheer').text, visible: true })}
        >
          💬 오리한테 말 걸기
        </PixelButton>
      </div>

      {/* 진화 모달 */}
      <DuckEvolutionModal
        open={evolutionModal.open}
        newStage={evolutionModal.newStage}
        onClose={() => { setEvolutionModal((m) => ({ ...m, open: false })); triggerGrowing() }}
      />
    </div>
  )
}
