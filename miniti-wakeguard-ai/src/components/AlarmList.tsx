'use client';

import { useAlarmStore } from '../store/alarmStore';
import Toggle from '../utils/Toggle';
import type { Alarm } from '../types/alarm';

interface Props {
  editMode: boolean;
  onEdit: (alarm: Alarm) => void;
}

function fmt(hour: number, minute: number) {
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const h12 = hour % 12 || 12;
  return { time: `${h12}:${String(minute).padStart(2, '0')}`, ampm };
}

function timeUntil(hour: number, minute: number): string {
  const now = new Date();
  const target = new Date();
  target.setHours(hour, minute, 0, 0);
  if (target <= now) target.setDate(target.getDate() + 1);
  const diff = Math.floor((target.getTime() - now.getTime()) / 60000);
  const h = Math.floor(diff / 60);
  const m = diff % 60;
  if (h === 0) return `Alarm in ${m} min`;
  if (m === 0) return `Alarm in ${h} hr`;
  return `Alarm in ${h} hr ${m} min`;
}

export default function AlarmList({ editMode, onEdit }: Props) {
  const alarms = useAlarmStore((s) => s.alarms);
  const toggleAlarm = useAlarmStore((s) => s.toggleAlarm);
  const removeAlarm = useAlarmStore((s) => s.removeAlarm);

  if (alarms.length === 0) {
    return (
      <div style={{ padding: '48px 24px', textAlign: 'center' }}>
        <p style={{ color: '#3A3A3C', fontSize: 17 }}>No Alarms</p>
        <p style={{ color: '#3A3A3C', fontSize: 15, marginTop: 8 }}>Tap + to add an alarm</p>
      </div>
    );
  }

  const sorted = [...alarms].sort((a, b) => a.hour * 60 + a.minute - (b.hour * 60 + b.minute));

  return (
    <div style={{ margin: '0 20px' }}>
      {sorted.map((alarm, idx) => {
        const { time, ampm } = fmt(alarm.hour, alarm.minute);
        const dim = !alarm.enabled;

        return (
          <div key={alarm.id}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '14px 0',
                cursor: editMode ? 'pointer' : 'default',
              }}
              onClick={editMode ? () => onEdit(alarm) : undefined}
            >
              {/* Delete button — edit mode only */}
              {editMode && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeAlarm(alarm.id);
                  }}
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: '50%',
                    background: '#FF453A',
                    border: 'none',
                    color: '#FFFFFF',
                    fontSize: 18,
                    lineHeight: '26px',
                    textAlign: 'center',
                    cursor: 'pointer',
                    flexShrink: 0,
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  −
                </button>
              )}

              {/* Time + label */}
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, lineHeight: 1 }}>
                  <span
                    style={{
                      fontSize: 52,
                      fontWeight: 200,
                      letterSpacing: -2,
                      color: dim ? '#48484A' : '#FFFFFF',
                      lineHeight: 1,
                    }}
                  >
                    {time}
                  </span>
                  <span
                    style={{
                      fontSize: 20,
                      fontWeight: 300,
                      color: dim ? '#48484A' : '#FFFFFF',
                      paddingBottom: 7,
                    }}
                  >
                    {ampm}
                  </span>
                </div>
                <p style={{ fontSize: 14, color: dim ? '#3A3A3C' : '#8E8E93', marginTop: 3 }}>
                  {alarm.enabled ? timeUntil(alarm.hour, alarm.minute) : alarm.label}
                </p>
              </div>

              {/* Toggle — normal mode only */}
              {!editMode && (
                <Toggle enabled={alarm.enabled} onChange={() => toggleAlarm(alarm.id)} />
              )}
            </div>

            {/* Separator */}
            {idx < sorted.length - 1 && (
              <div style={{ height: '0.5px', background: '#2C2C2E' }} />
            )}
          </div>
        );
      })}
    </div>
  );
}
