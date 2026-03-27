import { useMemo, useState, useCallback } from 'react'
import { useDuckStore } from '@/store/duckStore'
import { computeDuckState } from '@/lib/duckConfig'
import { DuckState } from '@/types/duck.types'

export function useDuckState() {
  const careStats = useDuckStore((s) => s.careStats)
  const isSleeping = useDuckStore((s) => s.isSleeping)
  const lastInteraction = useDuckStore((s) => s.lastInteraction)

  const [isExcited, setIsExcited] = useState(false)
  const [isGrowing, setIsGrowing] = useState(false)

  const triggerExcited = useCallback(() => {
    setIsExcited(true)
    setTimeout(() => setIsExcited(false), 3000)
  }, [])

  const triggerGrowing = useCallback(() => {
    setIsGrowing(true)
    setTimeout(() => setIsGrowing(false), 3000)
  }, [])

  const state: DuckState = useMemo(
    () =>
      computeDuckState({ careStats, isSleeping, lastInteraction, isExcited, isGrowing }),
    [careStats, isSleeping, lastInteraction, isExcited, isGrowing],
  )

  return { state, triggerExcited, triggerGrowing }
}
