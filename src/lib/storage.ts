import { openDB, IDBPDatabase } from 'idb'
import { MoodEntry } from '@/types/mood.types'
import { ActivityRecord } from '@/types/activity.types'

// ─── localStorage 헬퍼 ───────────────────────────────────────────────────────

export function lsGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function lsSet<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // storage full 등 무시
  }
}

export function lsRemove(key: string): void {
  localStorage.removeItem(key)
}

// ─── IndexedDB ───────────────────────────────────────────────────────────────

const DB_NAME = 'damagochi-db'
const DB_VERSION = 1
const MAX_ENTRIES = 365

type DBSchema = {
  entries: {
    key: string
    value: MoodEntry | ActivityRecord
    indexes: { 'by-date': string; 'by-type': string }
  }
}

let dbPromise: Promise<IDBPDatabase<DBSchema>> | null = null

function getDB() {
  if (!dbPromise) {
    dbPromise = openDB<DBSchema>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('entries')) {
          const store = db.createObjectStore('entries', { keyPath: 'id' })
          store.createIndex('by-date', 'date')
          store.createIndex('by-type', 'type' as keyof (MoodEntry | ActivityRecord))
        }
      },
    })
  }
  return dbPromise
}

export async function dbAdd(entry: MoodEntry | ActivityRecord): Promise<void> {
  const db = await getDB()
  await db.put('entries', entry)
  // FIFO: 365일 초과 시 오래된 항목 삭제
  const all = await db.getAllFromIndex('entries', 'by-date')
  if (all.length > MAX_ENTRIES) {
    const toDelete = all.slice(0, all.length - MAX_ENTRIES)
    const tx = db.transaction('entries', 'readwrite')
    await Promise.all(toDelete.map((e) => tx.store.delete(e.id)))
    await tx.done
  }
}

export async function dbGetByDate(date: string): Promise<(MoodEntry | ActivityRecord)[]> {
  const db = await getDB()
  return db.getAllFromIndex('entries', 'by-date', date)
}

export async function dbGetRange(
  startDate: string,
  endDate: string,
): Promise<(MoodEntry | ActivityRecord)[]> {
  const db = await getDB()
  const all = await db.getAllFromIndex('entries', 'by-date', IDBKeyRange.bound(startDate, endDate))
  return all
}

export async function dbGetAll(): Promise<(MoodEntry | ActivityRecord)[]> {
  const db = await getDB()
  return db.getAll('entries')
}
