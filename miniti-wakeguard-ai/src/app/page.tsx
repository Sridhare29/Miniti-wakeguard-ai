'use client';

import { useState, useEffect, useRef } from 'react';
import { useAlarmStore } from '../store/alarmStore';
import CurrentTime from '../components/CurrentTime';
import AlarmList from '../components/AlarmList';
import AddAlarm from '../components/AddAlarm';
import AlarmDismiss from '../components/AlarmDismiss';
import type { Alarm } from '../types/alarm';

export default function Home() {
  const [showAdd, setShowAdd] = useState(false);
  const [editAlarm, setEditAlarm] = useState<Alarm | undefined>();
  const [editMode, setEditMode] = useState(false);
  const [firingAlarm, setFiringAlarm] = useState<Alarm | null>(null);

  const alarms = useAlarmStore((s) => s.alarms);
  const snoozeAlarm = useAlarmStore((s) => s.snoozeAlarm);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const firedRef = useRef(new Set<string>());

  useEffect(() => {
    audioRef.current = new Audio('/alarm.mp3');
    audioRef.current.loop = true;
    return () => { audioRef.current?.pause(); };
  }, []);

  useEffect(() => {
    const tick = setInterval(() => {
      const now = new Date();
      const h = now.getHours();
      const m = now.getMinutes();

      if (now.getSeconds() === 0) firedRef.current.clear();
      if (firingAlarm) return;

      for (const alarm of alarms) {
        if (!alarm.enabled) continue;
        if (firedRef.current.has(alarm.id)) continue;
        if (alarm.snoozedUntil && Date.now() < alarm.snoozedUntil) continue;
        if (alarm.hour === h && alarm.minute === m) {
          firedRef.current.add(alarm.id);
          setFiringAlarm(alarm);
          audioRef.current?.play().catch(() => {});
          break;
        }
      }
    }, 1000);

    return () => clearInterval(tick);
  }, [alarms, firingAlarm]);

  function dismiss() {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setFiringAlarm(null);
  }

  function snooze() {
    if (firingAlarm) snoozeAlarm(firingAlarm.id);
    dismiss();
  }

  function openEdit(alarm: Alarm) {
    setEditAlarm(alarm);
    setShowAdd(true);
  }

  function closeAdd() {
    setShowAdd(false);
    setEditAlarm(undefined);
  }

  return (
    <div
      style={{
        background: '#000000',
        minHeight: '100dvh',
        maxWidth: 390,
        margin: '0 auto',
        position: 'relative',
        overflowX: 'hidden',
      }}
    >
      {/* Navigation bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '16px 20px 8px',
        }}
      >
        <button
          onClick={() => setEditMode((e) => !e)}
          style={{
            color: '#0A84FF',
            fontSize: 17,
            fontWeight: 400,
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '4px 0',
            minWidth: 48,
            textAlign: 'left',
          }}
        >
          {editMode ? 'Done' : 'Edit'}
        </button>

        <h1 style={{ fontSize: 17, fontWeight: 600, color: '#FFFFFF' }}>Alarm</h1>

        <button
          onClick={() => { setEditMode(false); setShowAdd(true); }}
          style={{
            color: '#0A84FF',
            fontSize: 28,
            fontWeight: 200,
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            lineHeight: 1,
            minWidth: 48,
            textAlign: 'right',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            paddingBottom: 2,
          }}
        >
          +
        </button>
      </div>

      {/* Current time */}
      <CurrentTime />

      {/* Section header */}
      {alarms.length > 0 && (
        <div style={{ padding: '8px 20px 2px' }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF' }}>My Alarms</h2>
        </div>
      )}

      {/* Alarm list */}
      <AlarmList editMode={editMode} onEdit={openEdit} />

      {/* Add / edit alarm sheet */}
      {showAdd && <AddAlarm onClose={closeAdd} editAlarm={editAlarm} />}

      {/* Firing alarm overlay */}
      {firingAlarm && (
        <AlarmDismiss alarm={firingAlarm} onDismiss={dismiss} onSnooze={snooze} />
      )}
    </div>
  );
}
