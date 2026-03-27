import { useState, useEffect } from 'react'
import { dbGetRange } from '@/lib/storage'
import { MoodEntry } from '@/types/mood.types'
import { getLast7Days, getLast30Days } from '@/lib/dateUtils'

function isMoodEntry(e: unknown): e is MoodEntry {
  return (e as MoodEntry).mood !== undefined
}

export function useMoodHistory() {
  const [week, setWeek] = useState<MoodEntry[]>([])
  const [month, setMonth] = useState<MoodEntry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const days7 = getLast7Days()
      const days30 = getLast30Days()
      const [w, m] = await Promise.all([
        dbGetRange(days7[0], days7[6]),
        dbGetRange(days30[0], days30[29]),
      ])
      setWeek(w.filter(isMoodEntry))
      setMonth(m.filter(isMoodEntry))
      setLoading(false)
    }
    load()
  }, [])

  return { week, month, loading }
}
