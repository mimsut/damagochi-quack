import { useState, useEffect, useRef, useCallback } from 'react'

type Phase = 'idle' | 'inhale' | 'hold' | 'exhale'
type Pattern = '4-7-8' | 'box'

const PATTERNS: Record<Pattern, Record<Phase, number>> = {
  '4-7-8': { idle: 0, inhale: 4, hold: 7, exhale: 8 },
  box: { idle: 0, inhale: 4, hold: 4, exhale: 4 },
}

const PHASE_ORDER: Phase[] = ['inhale', 'hold', 'exhale']

const PHASE_LABELS: Record<Phase, string> = {
  idle: '시작 준비',
  inhale: '들이쉬기',
  hold: '잠깐 멈추기',
  exhale: '내쉬기',
}

export function useBreathingTimer(pattern: Pattern = '4-7-8', durationMin: number = 1) {
  const [phase, setPhase] = useState<Phase>('idle')
  const [countdown, setCountdown] = useState(0)
  const [running, setRunning] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const totalSec = durationMin * 60
  const phaseIndexRef = useRef(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const stop = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    setRunning(false)
    setPhase('idle')
    setCountdown(0)
  }, [])

  const start = useCallback(() => {
    phaseIndexRef.current = 0
    setElapsed(0)
    setRunning(true)
    const firstPhase = PHASE_ORDER[0]
    setPhase(firstPhase)
    setCountdown(PATTERNS[pattern][firstPhase])
  }, [pattern])

  useEffect(() => {
    if (!running) return
    intervalRef.current = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          setElapsed((e) => {
            const next = e + PATTERNS[pattern][PHASE_ORDER[phaseIndexRef.current]]
            if (next >= totalSec) { stop(); return next }
            phaseIndexRef.current = (phaseIndexRef.current + 1) % PHASE_ORDER.length
            const nextPhase = PHASE_ORDER[phaseIndexRef.current]
            setPhase(nextPhase)
            return next
          })
          const nextPhase = PHASE_ORDER[phaseIndexRef.current]
          return PATTERNS[pattern][nextPhase]
        }
        return c - 1
      })
    }, 1000)
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [running, pattern, totalSec, stop])

  return {
    phase,
    countdown,
    running,
    elapsed,
    totalSec,
    phaseLabel: PHASE_LABELS[phase],
    progress: totalSec > 0 ? elapsed / totalSec : 0,
    start,
    stop,
  }
}
