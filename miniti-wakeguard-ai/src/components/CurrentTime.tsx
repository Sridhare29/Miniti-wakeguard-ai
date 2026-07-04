'use client';

import { useState, useEffect } from 'react';

export default function CurrentTime() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const h12 = now.getHours() % 12 || 12;
  const mins = String(now.getMinutes()).padStart(2, '0');
  const ampm = now.getHours() >= 12 ? 'PM' : 'AM';
  const dateStr = now.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div style={{ padding: '20px 24px 12px', textAlign: 'center' }}>
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'flex-start',
          gap: 6,
        }}
      >
        <span
          style={{
            fontSize: 82,
            fontWeight: 200,
            letterSpacing: -4,
            lineHeight: 1,
            color: '#FFFFFF',
          }}
        >
          {h12}:{mins}
        </span>
        <span
          style={{
            fontSize: 26,
            fontWeight: 300,
            color: '#FFFFFF',
            paddingTop: 14,
          }}
        >
          {ampm}
        </span>
      </div>
      <p style={{ fontSize: 15, color: '#8E8E93', marginTop: 4 }}>{dateStr}</p>
    </div>
  );
}
