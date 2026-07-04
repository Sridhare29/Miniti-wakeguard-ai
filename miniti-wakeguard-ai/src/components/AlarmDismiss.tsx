'use client';

import type { Alarm } from '../types/alarm';

interface Props {
  alarm: Alarm;
  onDismiss: () => void;
  onSnooze: () => void;
}

function fmt(hour: number, minute: number) {
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const h12 = hour % 12 || 12;
  return `${h12}:${String(minute).padStart(2, '0')} ${ampm}`;
}

export default function AlarmDismiss({ alarm, onDismiss, onSnooze }: Props) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: '#000000',
        zIndex: 100,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
      }}
    >
      <p style={{ fontSize: 15, color: '#8E8E93', letterSpacing: 0.5, textTransform: 'uppercase' }}>
        Alarm
      </p>
      <p
        style={{
          fontSize: 76,
          fontWeight: 200,
          letterSpacing: -3,
          color: '#FFFFFF',
          lineHeight: 1,
          marginTop: 8,
        }}
      >
        {fmt(alarm.hour, alarm.minute)}
      </p>
      {alarm.label && (
        <p style={{ fontSize: 18, color: '#8E8E93', marginTop: 12 }}>{alarm.label}</p>
      )}

      <div
        style={{
          marginTop: 64,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          width: 280,
        }}
      >
        <button
          onClick={onSnooze}
          style={{
            background: '#1C1C1E',
            color: '#FFFFFF',
            fontSize: 18,
            fontWeight: 400,
            padding: '20px',
            borderRadius: 14,
            border: 'none',
            cursor: 'pointer',
            width: '100%',
          }}
        >
          Snooze (9 min)
        </button>
        <button
          onClick={onDismiss}
          style={{
            background: '#FF453A',
            color: '#FFFFFF',
            fontSize: 18,
            fontWeight: 600,
            padding: '20px',
            borderRadius: 14,
            border: 'none',
            cursor: 'pointer',
            width: '100%',
          }}
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}
