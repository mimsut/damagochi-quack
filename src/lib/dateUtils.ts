import { format } from 'date-fns'
import { ko } from 'date-fns/locale'

export function getTodayString(): string {
  return format(new Date(), 'yyyy-MM-dd')
}

export function formatKoreanDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return format(d, 'yyyy년 MM월 dd일 (eee)', { locale: ko })
}

export function getDaysSince(timestamp: number): number {
  return (Date.now() - timestamp) / (1000 * 60 * 60 * 24)
}

export function getElapsedMs(timestamp: number): number {
  return Date.now() - timestamp
}

export function isWorkHour(start: number, end: number): boolean {
  const h = new Date().getHours()
  return h >= start && h < end
}

export function getLast7Days(): string[] {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    return format(d, 'yyyy-MM-dd')
  })
}

export function getLast30Days(): string[] {
  return Array.from({ length: 30 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (29 - i))
    return format(d, 'yyyy-MM-dd')
  })
}
