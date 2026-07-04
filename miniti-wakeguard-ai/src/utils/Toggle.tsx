'use client';

interface Props {
  enabled: boolean;
  onChange: () => void;
}

export default function Toggle({ enabled, onChange }: Props) {
  return (
    <button
      onClick={onChange}
      aria-label={enabled ? 'Disable alarm' : 'Enable alarm'}
      style={{
        width: 51,
        height: 31,
        borderRadius: 16,
        background: enabled ? '#30D158' : '#39393D',
        position: 'relative',
        border: 'none',
        cursor: 'pointer',
        transition: 'background 0.25s ease',
        flexShrink: 0,
        padding: 0,
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: 2,
          left: enabled ? 22 : 2,
          width: 27,
          height: 27,
          borderRadius: '50%',
          background: '#FFFFFF',
          boxShadow: '0 2px 6px rgba(0,0,0,0.4)',
          transition: 'left 0.25s ease',
          display: 'block',
        }}
      />
    </button>
  );
}
