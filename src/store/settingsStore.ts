import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { SettingsStoreState, SettingsStoreActions } from '@/types/store.types'

type SettingsStore = SettingsStoreState & SettingsStoreActions

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      workStart: 9,
      workEnd: 18,
      messageIntervalMin: 60,
      notifPermission: 'unknown',
      soundEnabled: false,

      update: (partial) => set((s) => ({ ...s, ...partial })),
    }),
    { name: 'settings-store' },
  ),
)
