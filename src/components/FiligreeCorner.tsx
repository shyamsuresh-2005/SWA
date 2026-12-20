interface FiligreeCornerProps {
  position: 'tl' | 'tr' | 'bl' | 'br';
  className?: string;
}

export function FiligreeCorner({position, className = ''}: FiligreeCornerProps) {
  const transforms: Record<FiligreeCornerProps['position'], string> = {
    tl: '',
    tr: 'scaleX(-1)',
    bl: 'scaleY(-1)',
    br: 'scale(-1, -1)',
  };

  const posClasses: Record<FiligreeCornerProps['position'], string> = {
    tl: 'top-3 left-3',
    tr: 'top-3 right-3',
    bl: 'bottom-3 left-3',
    br: 'bottom-3 right-3',
  };

  return (
    <svg
      viewBox="0 0 48 48"
      className={`pointer-events-none absolute w-8 h-8 md:w-10 md:h-10 ${posClasses[position]} ${className}`}
      style={{transform: transforms[position]}}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 34 L2 8 Q2 2 8 2 L34 2"
        stroke="var(--gold)"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      <path
        d="M6 26 L6 10 Q6 6 10 6 L26 6"
        stroke="var(--gold)"
        strokeOpacity="0.32"
        strokeWidth="0.75"
      />
      <path
        d="M2 2 Q12 6, 14 14 Q6 12, 2 2 Z"
        fill="var(--gold)"
        fillOpacity="0.32"
      />
      <circle cx="19" cy="6" r="1.2" fill="var(--gold)" fillOpacity="0.5" />
      <circle cx="6" cy="19" r="1.2" fill="var(--gold)" fillOpacity="0.5" />
    </svg>
  );
}
