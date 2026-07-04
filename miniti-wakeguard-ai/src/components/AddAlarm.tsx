'use client';

import { useState, useEffect } from 'react';
import WheelPicker from '../utils/WheelPicker';
import { useAlarmStore } from '../store/alarmStore';
import type { Alarm } from '../types/alarm';

const HOURS = Array.from({ length: 12 }, (_, i) => String(i + 1));
const MINUTES = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));
const AMPM = ['AM', 'PM'];

interface Props {
  onClose: () => void;
  editAlarm?: Alarm;
}

export default function AddAlarm({ onClose, editAlarm }: Props) {
  const addAlarm = useAlarmStore((s) => s.addAlarm);
  const updateAlarm = useAlarmStore((s) => s.updateAlarm);

  const initH = editAlarm
    ? editAlarm.hour % 12 === 0 ? 12 : editAlarm.hour % 12
    : 7;
  const initM = editAlarm ? editAlarm.minute : 0;
  const initAmpm = editAlarm ? (editAlarm.hour >= 12 ? 'PM' : 'AM') : 'AM';

  const [selHour, setSelHour] = useState(String(initH));
  const [selMin, setSelMin] = useState(String(initM).padStart(2, '0'));
  const [selAmpm, setSelAmpm] = useState(initAmpm);
  const [label, setLabel] = useState(editAlarm?.label ?? '');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  function close() {
    setVisible(false);
    setTimeout(onClose, 280);
  }

  function save() {
    const h12 = parseInt(selHour, 10);
    let h24: number;
    if (selAmpm === 'AM') {
      h24 = h12 === 12 ? 0 : h12;
    } else {
      h24 = h12 === 12 ? 12 : h12 + 12;
    }
    const minute = parseInt(selMin, 10);
    const finalLabel = label.trim() || `${h12}:${selMin} ${selAmpm}`;

    if (editAlarm) {
      updateAlarm(editAlarm.id, { hour: h24, minute, label: finalLabel });
    } else {
      addAlarm({
        id: crypto.randomUUID(),
        hour: h24,
        minute,
        label: finalLabel,
        enabled: true,
      });
    }
    close();
  }

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={close}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.5)',
          zIndex: 40,
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.28s ease',
        }}
      />

      {/* Sheet */}
      <div
        style={{
          position: 'fixed',
          bottom: 0,
          left: '50%',
          transform: `translateX(-50%) translateY(${visible ? 0 : '100%'})`,
          width: '100%',
          maxWidth: 390,
          background: '#1C1C1E',
          borderRadius: '12px 12px 0 0',
          zIndex: 50,
          transition: 'transform 0.3s cubic-bezier(0.32, 0.72, 0, 1)',
        }}
      >
        {/* Handle */}
        <div
          style={{
            width: 36,
            height: 4,
            borderRadius: 2,
            background: '#48484A',
            margin: '10px auto 0',
          }}
        />

        {/* Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '12px 20px 8px',
          }}
        >
          <button
            onClick={close}
            style={{
              color: '#0A84FF',
              fontSize: 17,
              fontWeight: 400,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px 0',
              minWidth: 56,
              textAlign: 'left',
            }}
          >
            Cancel
          </button>
          <span style={{ fontSize: 17, fontWeight: 600, color: '#FFFFFF' }}>
            {editAlarm ? 'Edit Alarm' : 'Add Alarm'}
          </span>
          <button
            onClick={save}
            style={{
              color: '#0A84FF',
              fontSize: 17,
              fontWeight: 600,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px 0',
              minWidth: 56,
              textAlign: 'right',
            }}
          >
            Save
          </button>
        </div>

        {/* Pickers */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '4px 0 8px',
          }}
        >
          <WheelPicker items={HOURS} selected={selHour} onSelect={setSelHour} width={90} />
          <WheelPicker items={MINUTES} selected={selMin} onSelect={setSelMin} width={90} />
          <WheelPicker items={AMPM} selected={selAmpm} onSelect={setSelAmpm} width={80} />
        </div>

        {/* Divider */}
        <div style={{ height: '0.5px', background: '#38383A', margin: '0 20px' }} />

        {/* Label row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 20px',
          }}
        >
          <span style={{ fontSize: 17, color: '#FFFFFF', paddingTop: 14, paddingBottom: 14 }}>
            Label
          </span>
          <input
            type="text"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="Alarm"
            maxLength={30}
            style={{
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#8E8E93',
              fontSize: 17,
              textAlign: 'right',
              flex: 1,
              marginLeft: 16,
            }}
          />
        </div>

        <div style={{ height: '0.5px', background: '#38383A', margin: '0 20px' }} />
        <div style={{ height: 32 }} />
      </div>
    </>
  );
}
