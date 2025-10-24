export function HeartIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="currentColor" style={{ imageRendering: 'pixelated' }}>
      <rect x="4" y="2" width="2" height="2" />
      <rect x="10" y="2" width="2" height="2" />
      <rect x="2" y="4" width="2" height="2" />
      <rect x="12" y="4" width="2" height="2" />
      <rect x="2" y="6" width="2" height="2" />
      <rect x="12" y="6" width="2" height="2" />
      <rect x="2" y="8" width="2" height="2" />
      <rect x="12" y="8" width="2" height="2" />
      <rect x="4" y="10" width="2" height="2" />
      <rect x="10" y="10" width="2" height="2" />
      <rect x="6" y="12" width="2" height="2" />
      <rect x="8" y="12" width="2" height="2" />
      <rect x="6" y="4" width="2" height="2" />
      <rect x="8" y="4" width="2" height="2" />
      <rect x="4" y="6" width="2" height="2" />
      <rect x="6" y="6" width="2" height="2" />
      <rect x="8" y="6" width="2" height="2" />
      <rect x="10" y="6" width="2" height="2" />
      <rect x="4" y="8" width="2" height="2" />
      <rect x="6" y="8" width="2" height="2" />
      <rect x="8" y="8" width="2" height="2" />
      <rect x="10" y="8" width="2" height="2" />
      <rect x="6" y="10" width="2" height="2" />
      <rect x="8" y="10" width="2" height="2" />
    </svg>
  );
}

export function StarIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="currentColor" style={{ imageRendering: 'pixelated' }}>
      <rect x="7" y="0" width="2" height="2" />
      <rect x="7" y="2" width="2" height="2" />
      <rect x="5" y="4" width="2" height="2" />
      <rect x="7" y="4" width="2" height="2" />
      <rect x="9" y="4" width="2" height="2" />
      <rect x="3" y="6" width="2" height="2" />
      <rect x="5" y="6" width="2" height="2" />
      <rect x="7" y="6" width="2" height="2" />
      <rect x="9" y="6" width="2" height="2" />
      <rect x="11" y="6" width="2" height="2" />
      <rect x="5" y="8" width="2" height="2" />
      <rect x="7" y="8" width="2" height="2" />
      <rect x="9" y="8" width="2" height="2" />
      <rect x="6" y="10" width="2" height="2" />
      <rect x="8" y="10" width="2" height="2" />
      <rect x="4" y="12" width="2" height="2" />
      <rect x="10" y="12" width="2" height="2" />
      <rect x="3" y="14" width="2" height="2" />
      <rect x="11" y="14" width="2" height="2" />
    </svg>
  );
}

export function CloudIcon({ className = "w-8 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 16" fill="currentColor" style={{ imageRendering: 'pixelated' }}>
      <rect x="6" y="4" width="3" height="3" />
      <rect x="9" y="1" width="3" height="3" />
      <rect x="12" y="1" width="3" height="3" />
      <rect x="15" y="4" width="3" height="3" />
      <rect x="18" y="7" width="3" height="3" />
      <rect x="3" y="7" width="3" height="3" />
      <rect x="3" y="10" width="18" height="3" />
    </svg>
  );
}

export function ArrowIcon({ className = "w-6 h-6", direction = "right" }: { className?: string; direction?: 'left' | 'right' | 'up' | 'down' }) {
  const rotation = {
    right: 0,
    down: 90,
    left: 180,
    up: 270,
  }[direction];

  return (
    <svg className={className} viewBox="0 0 16 16" fill="currentColor" style={{ imageRendering: 'pixelated', transform: `rotate(${rotation}deg)` }}>
      <rect x="8" y="2" width="2" height="2" />
      <rect x="8" y="4" width="2" height="2" />
      <rect x="8" y="6" width="2" height="2" />
      <rect x="8" y="8" width="2" height="2" />
      <rect x="8" y="10" width="2" height="2" />
      <rect x="10" y="8" width="2" height="2" />
      <rect x="12" y="6" width="2" height="2" />
      <rect x="6" y="8" width="2" height="2" />
      <rect x="4" y="6" width="2" height="2" />
    </svg>
  );
}

export function HomeIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="currentColor" style={{ imageRendering: 'pixelated' }}>
      <rect x="7" y="0" width="2" height="2" />
      <rect x="5" y="2" width="2" height="2" />
      <rect x="9" y="2" width="2" height="2" />
      <rect x="3" y="4" width="2" height="2" />
      <rect x="11" y="4" width="2" height="2" />
      <rect x="3" y="6" width="2" height="2" />
      <rect x="11" y="6" width="2" height="2" />
      <rect x="3" y="8" width="2" height="2" />
      <rect x="11" y="8" width="2" height="2" />
      <rect x="3" y="10" width="2" height="2" />
      <rect x="11" y="10" width="2" height="2" />
      <rect x="3" y="12" width="4" height="2" />
      <rect x="9" y="12" width="4" height="2" />
      <rect x="3" y="14" width="4" height="2" />
      <rect x="9" y="14" width="4" height="2" />
    </svg>
  );
}

export function CartIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="currentColor" style={{ imageRendering: 'pixelated' }}>
      <rect x="2" y="2" width="2" height="2" />
      <rect x="4" y="4" width="10" height="2" />
      <rect x="4" y="6" width="10" height="2" />
      <rect x="4" y="8" width="10" height="2" />
      <rect x="6" y="10" width="8" height="2" />
      <rect x="6" y="13" width="2" height="2" />
      <rect x="12" y="13" width="2" height="2" />
    </svg>
  );
}

export function UserIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="currentColor" style={{ imageRendering: 'pixelated' }}>
      <rect x="6" y="2" width="4" height="2" />
      <rect x="6" y="4" width="4" height="2" />
      <rect x="4" y="8" width="8" height="2" />
      <rect x="4" y="10" width="8" height="2" />
      <rect x="2" y="12" width="12" height="2" />
      <rect x="2" y="14" width="12" height="2" />
    </svg>
  );
}

export function InfoIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="currentColor" style={{ imageRendering: 'pixelated' }}>
      <rect x="4" y="2" width="8" height="2" />
      <rect x="2" y="4" width="2" height="10" />
      <rect x="12" y="4" width="2" height="10" />
      <rect x="4" y="14" width="8" height="2" />
      <rect x="6" y="6" width="4" height="2" />
      <rect x="6" y="9" width="4" height="4" />
    </svg>
  );
}

export function MailIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="currentColor" style={{ imageRendering: 'pixelated' }}>
      <rect x="2" y="3" width="12" height="2" />
      <rect x="2" y="5" width="2" height="8" />
      <rect x="12" y="5" width="2" height="8" />
      <rect x="2" y="13" width="12" height="2" />
      <rect x="4" y="5" width="2" height="2" />
      <rect x="10" y="5" width="2" height="2" />
      <rect x="6" y="7" width="2" height="2" />
      <rect x="8" y="7" width="2" height="2" />
    </svg>
  );
}
