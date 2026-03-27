import { useEffect, useRef, useState, useCallback } from 'react'
import { useSettingsStore } from '@/store/settingsStore'
import { useDuckStore } from '@/store/duckStore'
import { pickRandomMessage, pickCareMessage, BoostMessage } from '@/lib/boostMessages'
import { isWorkHour } from '@/lib/dateUtils'

export function useBoostMessages() {
  const intervalMin = useSettingsStore((s) => s.messageIntervalMin)
  const workStart = useSettingsStore((s) => s.workStart)
  const workEnd = useSettingsStore((s) => s.workEnd)
  const notifPermission = useSettingsStore((s) => s.notifPermission)
  const updateSettings = useSettingsStore((s) => s.update)

  const hunger = useDuckStore((s) => s.careStats.hunger)
  const happiness = useDuckStore((s) => s.careStats.happiness)

  const [currentMessage, setCurrentMessage] = useState<BoostMessage | null>(null)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const requestPermission = useCallback(async () => {
    if (!('Notification' in window)) return
    const result = await Notification.requestPermission()
    updateSettings({ notifPermission: result })
  }, [updateSettings])

  const sendMessage = useCallback(
    (msg: BoostMessage) => {
      setCurrentMessage(msg)
      if (notifPermission === 'granted') {
        new Notification('꽥꽥! 🦆', {
          body: msg.text,
          icon: '/icons/duck-192.png',
          silent: true,
        })
      }
    },
    [notifPermission],
  )

  const dismissMessage = useCallback(() => setCurrentMessage(null), [])

  useEffect(() => {
    if (timerRef.current) clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      if (!isWorkHour(workStart, workEnd)) return

      const careMsg = pickCareMessage(hunger, happiness)
      if (careMsg) { sendMessage(careMsg); return }
      sendMessage(pickRandomMessage())
    }, intervalMin * 60 * 1000)

    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [intervalMin, workStart, workEnd, hunger, happiness, sendMessage])

  return { currentMessage, dismissMessage, requestPermission }
}
