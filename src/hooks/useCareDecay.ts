import { useEffect } from 'react'
import { useDuckStore } from '@/store/duckStore'
import { getElapsedMs } from '@/lib/dateUtils'

export function useCareDecay() {
  const lastInteraction = useDuckStore((s) => s.lastInteraction)
  const isSleeping = useDuckStore((s) => s.isSleeping)
  const applyDecay = useDuckStore((s) => s.applyDecay)
  const wake = useDuckStore((s) => s.wake)

  useEffect(() => {
    const elapsed = getElapsedMs(lastInteraction)
    if (!isSleeping && elapsed > 60_000) {
      applyDecay(elapsed)
    }
    if (isSleeping) {
      wake()
    }
  // 마운트 시 1회만 실행
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}
