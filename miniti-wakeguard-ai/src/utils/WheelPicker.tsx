'use client';

import { useRef, useEffect } from 'react';

const ITEM_HEIGHT = 44;
const PADDING_ITEMS = 2;
const CONTAINER_H = ITEM_HEIGHT * (PADDING_ITEMS * 2 + 1);

interface Props {
  items: string[];
  selected: string;
  onSelect: (val: string) => void;
  width?: number;
}

export default function WheelPicker({ items, selected, onSelect, width = 90 }: Props) {
  const listRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const idx = items.indexOf(selected);
    if (listRef.current && idx >= 0) {
      listRef.current.scrollTop = idx * ITEM_HEIGHT;
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleScroll = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      if (!listRef.current) return;
      const idx = Math.round(listRef.current.scrollTop / ITEM_HEIGHT);
      const clamped = Math.max(0, Math.min(idx, items.length - 1));
      onSelect(items[clamped]);
    }, 120);
  };

  return (
    <div style={{ position: 'relative', height: CONTAINER_H, width, overflow: 'hidden' }}>
      {/* Top gradient */}
      <div
        style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          height: ITEM_HEIGHT * PADDING_ITEMS,
          background: 'linear-gradient(to bottom, #1C1C1E 10%, transparent 100%)',
          pointerEvents: 'none', zIndex: 2,
        }}
      />
      {/* Center selection lines */}
      <div
        style={{
          position: 'absolute',
          top: ITEM_HEIGHT * PADDING_ITEMS, left: 8, right: 8,
          height: ITEM_HEIGHT,
          borderTop: '0.5px solid rgba(255,255,255,0.18)',
          borderBottom: '0.5px solid rgba(255,255,255,0.18)',
          pointerEvents: 'none', zIndex: 2,
        }}
      />
      {/* Bottom gradient */}
      <div
        style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          height: ITEM_HEIGHT * PADDING_ITEMS,
          background: 'linear-gradient(to top, #1C1C1E 10%, transparent 100%)',
          pointerEvents: 'none', zIndex: 2,
        }}
      />
      {/* Scrollable list */}
      <div
        ref={listRef}
        onScroll={handleScroll}
        style={{
          height: '100%',
          overflowY: 'scroll',
          scrollSnapType: 'y mandatory',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        } as React.CSSProperties}
        className="scroll-hide"
      >
        <div style={{ height: ITEM_HEIGHT * PADDING_ITEMS }} />
        {items.map((item, i) => (
          <div
            key={i}
            style={{
              height: ITEM_HEIGHT,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              scrollSnapAlign: 'center',
              fontSize: 22,
              fontWeight: 300,
              color: '#FFFFFF',
              userSelect: 'none',
              letterSpacing: -0.3,
            } as React.CSSProperties}
          >
            {item}
          </div>
        ))}
        <div style={{ height: ITEM_HEIGHT * PADDING_ITEMS }} />
      </div>
    </div>
  );
}
