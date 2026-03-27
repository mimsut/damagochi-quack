import { useState } from 'react'
import { useDuckStore } from '@/store/duckStore'
import { FOODS, PLAY_ACTIONS } from '@/lib/careConfig'
import { PixelButton } from '@/components/ui/PixelButton'
import { PixelModal } from '@/components/ui/PixelModal'

interface Props {
  onFed?: () => void
  onPlayed?: () => void
  onSlept?: () => void
}

// 빵 던지기 미니게임
function ThrowGame({ onResult }: { onResult: (success: boolean) => void }) {
  const [phase, setPhase] = useState<'ready' | 'throw' | 'result'>('ready')
  const [success, setSuccess] = useState(false)

  const handleThrow = () => {
    setPhase('throw')
    const delay = 800 + Math.random() * 1200
    setTimeout(() => {
      const caught = Math.random() > 0.3
      setSuccess(caught)
      setPhase('result')
      setTimeout(() => onResult(caught), 1000)
    }, delay)
  }

  if (phase === 'ready') return (
    <div className="text-center">
      <p className="font-body text-sm text-pixel-muted mb-4">
        타이밍에 맞춰 빵을 던져보세요!
      </p>
      <div className="text-6xl mb-4">🦆</div>
      <PixelButton onClick={handleThrow}>던지기! 🍞</PixelButton>
    </div>
  )
  if (phase === 'throw') return (
    <div className="text-center">
      <div className="text-4xl animate-[duck-excited_0.4s_ease-in-out_infinite]">🍞</div>
      <p className="font-pixel text-xs text-pixel-sky mt-2">날아가는 중...</p>
    </div>
  )
  return (
    <div className="text-center">
      <div className="text-4xl">{success ? '😋' : '😮'}</div>
      <p className="font-pixel text-sm mt-2" style={{ color: success ? '#a8ff78' : '#e94560' }}>
        {success ? '받아먹었어요! 꽥꽥! 🎉' : '아이고, 놓쳤어요... 꽥'}
      </p>
    </div>
  )
}

// 오리 퀴즈
const QUIZZES = [
  { q: '오늘 회의가 몇 번이었나요?', options: ['없었어요 😊', '1-2번', '3번 이상 😅', '하루종일 😭'], points: [15, 12, 10, 15] },
  { q: '점심은 맛있게 드셨나요?', options: ['아주 맛있었어요 😋', '그냥 먹었어요', '바빠서 못 먹었어요', '뭐 먹었는지 기억 안 나요'], points: [15, 10, 8, 12] },
  { q: '오늘 가장 힘든 순간은?', options: ['이메일 폭탄', '예상치 못한 업무', '인간관계', '그냥 다 힘들었어요'], points: [12, 10, 13, 15] },
]

function QuizGame({ onResult }: { onResult: (points: number) => void }) {
  const quiz = QUIZZES[Math.floor(Math.random() * QUIZZES.length)]
  const [answered, setAnswered] = useState(false)

  const handleAnswer = (points: number) => {
    setAnswered(true)
    setTimeout(() => onResult(points), 1000)
  }

  if (answered) return (
    <div className="text-center py-4">
      <div className="text-3xl">🦆</div>
      <p className="font-body text-sm text-pixel-sky mt-2">꽥! 공감해요!</p>
    </div>
  )

  return (
    <div>
      <p className="font-body text-sm text-pixel-text mb-4 leading-relaxed">{quiz.q}</p>
      <div className="flex flex-col gap-2">
        {quiz.options.map((opt, i) => (
          <PixelButton key={i} variant="secondary" size="sm" onClick={() => handleAnswer(quiz.points[i])}>
            {opt}
          </PixelButton>
        ))}
      </div>
    </div>
  )
}

export function CareActions({ onFed, onPlayed, onSlept }: Props) {
  const feed = useDuckStore((s) => s.feed)
  const play = useDuckStore((s) => s.play)
  const sleep = useDuckStore((s) => s.sleep)
  const isSleeping = useDuckStore((s) => s.isSleeping)
  const foodConsumed = useDuckStore((s) => s.foodConsumedToday)

  const [modal, setModal] = useState<'feed' | 'play' | null>(null)
  const [playAction, setPlayAction] = useState<'poke' | 'throw' | 'quiz' | null>(null)

  const handleFeed = (foodId: string) => {
    feed(foodId)
    setModal(null)
    onFed?.()
  }

  const handlePoke = () => {
    play('poke')
    setPlayAction(null)
    setModal(null)
    onPlayed?.()
  }

  const handleThrowResult = (success: boolean) => {
    play(success ? 'throw' : 'poke')
    setPlayAction(null)
    setModal(null)
    onPlayed?.()
  }

  const handleQuizResult = (points: number) => {
    // points를 행복도 게인으로 매핑
    if (points >= 13) play('throw')
    else play('poke')
    setPlayAction(null)
    setModal(null)
    onPlayed?.()
  }

  const handleSleep = () => {
    sleep()
    onSlept?.()
  }

  return (
    <>
      <div className="grid grid-cols-3 gap-2 px-4 py-3">
        {/* 밥주기 */}
        <PixelButton
          variant="secondary"
          size="sm"
          onClick={() => setModal('feed')}
          className="flex flex-col items-center gap-1 py-3 h-auto"
        >
          <span className="text-xl">🐟</span>
          <span className="text-[10px]">밥주기</span>
        </PixelButton>

        {/* 놀아주기 */}
        <PixelButton
          variant="secondary"
          size="sm"
          onClick={() => setModal('play')}
          className="flex flex-col items-center gap-1 py-3 h-auto"
          disabled={isSleeping}
        >
          <span className="text-xl">⭐</span>
          <span className="text-[10px]">놀아주기</span>
        </PixelButton>

        {/* 재우기 */}
        <PixelButton
          variant={isSleeping ? 'primary' : 'secondary'}
          size="sm"
          onClick={handleSleep}
          className="flex flex-col items-center gap-1 py-3 h-auto"
          disabled={isSleeping}
        >
          <span className="text-xl">😴</span>
          <span className="text-[10px]">{isSleeping ? '쿨쿨...' : '재우기'}</span>
        </PixelButton>
      </div>

      {/* 밥주기 모달 */}
      <PixelModal open={modal === 'feed'} onClose={() => setModal(null)} title="뭘 줄까요?">
        <div className="flex flex-col gap-3">
          {FOODS.map((food) => {
            const consumed = foodConsumed[food.id] ?? 0
            const atLimit = consumed >= food.dailyLimit
            return (
              <PixelButton
                key={food.id}
                variant="secondary"
                size="md"
                onClick={() => handleFeed(food.id)}
                disabled={atLimit}
                className="flex items-center justify-between"
              >
                <span>{food.emoji} {food.name}</span>
                <span className="text-[10px] text-pixel-muted">
                  {atLimit ? '오늘 다 줬어요' : `배고픔 +${food.hungerRestore}`}
                </span>
              </PixelButton>
            )
          })}
        </div>
      </PixelModal>

      {/* 놀아주기 모달 */}
      <PixelModal
        open={modal === 'play'}
        onClose={() => { setModal(null); setPlayAction(null) }}
        title="같이 놀아요!"
      >
        {!playAction ? (
          <div className="flex flex-col gap-3">
            {PLAY_ACTIONS.map((action) => (
              <PixelButton
                key={action.id}
                variant="secondary"
                size="md"
                onClick={() => {
                  if (action.id === 'poke') { handlePoke(); return }
                  setPlayAction(action.id as 'throw' | 'quiz')
                }}
                className="flex items-center justify-between"
              >
                <span>{action.emoji} {action.name}</span>
                <span className="text-[10px] text-pixel-muted">행복 +{action.happinessGain}</span>
              </PixelButton>
            ))}
          </div>
        ) : playAction === 'throw' ? (
          <ThrowGame onResult={handleThrowResult} />
        ) : (
          <QuizGame onResult={handleQuizResult} />
        )}
      </PixelModal>
    </>
  )
}
