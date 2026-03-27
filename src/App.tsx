import { useState, useEffect } from 'react'
import { useDuckStore } from '@/store/duckStore'
import { useMoodStore } from '@/store/moodStore'
import { useActivityStore } from '@/store/activityStore'
import { useBoostMessages } from '@/hooks/useBoostMessages'
import { HomeScreen } from '@/screens/HomeScreen'
import { ActivityScreen } from '@/screens/ActivityScreen'
import { JournalScreen } from '@/screens/JournalScreen'
import { SettingsScreen } from '@/screens/SettingsScreen'
import { BottomNav } from '@/components/ui/BottomNav'
import { Toast } from '@/components/ui/Toast'
import type { Screen } from '@/components/ui/BottomNav'

function OnboardingModal({ onDone }: { onDone: (name: string) => void }) {
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')

  const slides = [
    { emoji: '🥚', title: '멘탈케어 오리', body: '당신의 직장 생활을 함께하는\n픽셀아트 오리를 소개해요!' },
    { emoji: '🦆', title: '돌봐주세요',    body: '밥도 주고, 같이 놀고, 재워주세요.\n오리가 쑥쑥 자랄 거예요!' },
    { emoji: '💙', title: '멘탈도 챙겨요', body: '호흡 운동, 감정 일기, 감사 기록으로\n나만의 멘탈케어를 시작해요.' },
  ]

  if (step < slides.length) {
    const s = slides[step]
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90">
        <div className="bg-pixel-panel border-2 border-pixel-sky w-[300px] p-6 flex flex-col items-center gap-5 animate-[bubble-in_0.3s_ease-out]">
          <p className="text-5xl">{s.emoji}</p>
          <p className="font-retro text-xs text-pixel-sky text-center tracking-wider">{s.title}</p>
          <p className="font-body text-sm text-pixel-text text-center leading-relaxed whitespace-pre-line">{s.body}</p>
          <div className="flex gap-1.5">
            {slides.map((_, i) => (
              <div key={i} className={`w-2 h-2 border border-pixel-border ${i === step ? 'bg-pixel-sky' : 'bg-pixel-card'}`} />
            ))}
          </div>
          <button
            className="font-pixel text-xs text-pixel-sky border border-pixel-sky px-4 py-2 active:translate-x-[2px] active:translate-y-[2px]"
            onClick={() => setStep(step + 1)}
          >
            {step < slides.length - 1 ? '다음 →' : '시작하기'}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90">
      <div className="bg-pixel-panel border-2 border-pixel-yellow w-[300px] p-6 flex flex-col items-center gap-5 animate-[bubble-in_0.3s_ease-out]">
        <p className="text-5xl">🦆</p>
        <p className="font-retro text-xs text-pixel-yellow tracking-wider">이름을 지어주세요</p>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value.slice(0, 8))}
          placeholder="최대 8자"
          maxLength={8}
          className="w-full bg-pixel-card border border-pixel-border px-3 py-2 font-body text-sm text-pixel-text outline-none focus:border-pixel-sky text-center"
          onKeyDown={(e) => { if (e.key === 'Enter' && name.trim()) onDone(name.trim()) }}
        />
        <button
          className={`font-pixel text-xs px-6 py-2 border ${name.trim() ? 'text-pixel-yellow border-pixel-yellow active:translate-x-[2px] active:translate-y-[2px]' : 'text-pixel-muted border-pixel-border cursor-not-allowed'}`}
          onClick={() => { if (name.trim()) onDone(name.trim()) }}
          disabled={!name.trim()}
        >
          완료! 꽥꽥 🎉
        </button>
      </div>
    </div>
  )
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [toast, setToast] = useState<{ message: string; type: 'info' | 'success' | 'error' } | null>(null)
  const [showOnboarding, setShowOnboarding] = useState(false)

  const duckName = useDuckStore((s) => s.name)
  const setDuckName = useDuckStore((s) => s.setName)
  const moodResetIfNewDay = useMoodStore((s) => s.resetIfNewDay)
  const activityResetIfNewDay = useActivityStore((s) => s.resetIfNewDay)

  const { currentMessage, dismissMessage, requestPermission } = useBoostMessages()

  useEffect(() => {
    const visited = localStorage.getItem('damagochi-visited')
    if (!visited) setShowOnboarding(true)
  }, [])

  useEffect(() => {
    moodResetIfNewDay()
    activityResetIfNewDay()
  }, [moodResetIfNewDay, activityResetIfNewDay])

  useEffect(() => {
    if (!showOnboarding && duckName) requestPermission()
  }, [showOnboarding, duckName, requestPermission])

  const handleOnboardingDone = (name: string) => {
    setDuckName(name)
    localStorage.setItem('damagochi-visited', '1')
    setShowOnboarding(false)
    setToast({ message: `${name}와(과) 함께해요! 꽥꽥! 🦆`, type: 'success' })
  }

  const handleActivityComplete = (activityName: string) => {
    setToast({ message: `${activityName} 완료! 오리가 기뻐해요 🦆`, type: 'success' })
  }

  return (
    <div
      className="relative bg-pixel-bg"
      style={{ width: 360, minHeight: '100dvh', maxHeight: '100dvh', display: 'flex', flexDirection: 'column', overflow: 'hidden', margin: '0 auto' }}
    >
      <div className="flex-1 overflow-y-auto" style={{ paddingBottom: 64 }}>
        <div key={screen} className="animate-[screen-in_0.2s_ease-out]" style={{ minHeight: '100%' }}>
          {screen === 'home' && (
            <HomeScreen
              boostMessage={currentMessage?.text}
              onDismissBoost={dismissMessage}
            />
          )}
          {screen === 'activity' && (
            <ActivityScreen onComplete={handleActivityComplete} />
          )}
          {screen === 'journal' && <JournalScreen />}
          {screen === 'settings' && <SettingsScreen />}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <BottomNav current={screen} onChange={setScreen} />
      </div>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          visible={!!toast}
          onClose={() => setToast(null)}
        />
      )}

      {showOnboarding && <OnboardingModal onDone={handleOnboardingDone} />}
    </div>
  )
}
