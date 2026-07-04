import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Alarm } from '../types/alarm';

interface AlarmStore {
  alarms: Alarm[];
  addAlarm: (alarm: Alarm) => void;
  removeAlarm: (id: string) => void;
  toggleAlarm: (id: string) => void;
  updateAlarm: (id: string, updates: Partial<Alarm>) => void;
  snoozeAlarm: (id: string) => void;
}

export const useAlarmStore = create<AlarmStore>()(
  persist(
    (set) => ({
      alarms: [],
      addAlarm: (alarm) =>
        set((s) => ({ alarms: [...s.alarms, alarm] })),
      removeAlarm: (id) =>
        set((s) => ({ alarms: s.alarms.filter((a) => a.id !== id) })),
      toggleAlarm: (id) =>
        set((s) => ({
          alarms: s.alarms.map((a) =>
            a.id === id ? { ...a, enabled: !a.enabled } : a
          ),
        })),
      updateAlarm: (id, updates) =>
        set((s) => ({
          alarms: s.alarms.map((a) => (a.id === id ? { ...a, ...updates } : a)),
        })),
      snoozeAlarm: (id) =>
        set((s) => ({
          alarms: s.alarms.map((a) =>
            a.id === id ? { ...a, snoozedUntil: Date.now() + 9 * 60 * 1000 } : a
          ),
        })),
    }),
    { name: 'wakeguard-alarms' }
  )
);
