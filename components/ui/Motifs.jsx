// Original flat-style motif icons, drawn for Pranav Foundation.
// Each takes a `color` (hex or currentColor) and standard svg props.

export function MotifBook({ color = "currentColor", className, ...p }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} {...p}>
      <path
        d="M32 14C27 10 18 9 10 11v38c8-2 17-1 22 3 5-4 14-5 22-3V11c-8-2-17-1-22 3Z"
        fill={color}
      />
      <path d="M32 14v38" stroke="#1D2E23" strokeOpacity="0.15" strokeWidth="2" />
    </svg>
  );
}

export function MotifLeaf({ color = "currentColor", className, ...p }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} {...p}>
      <path
        d="M14 50C10 30 24 12 50 10c2 26-16 42-36 40Z"
        fill={color}
      />
      <path d="M16 48C26 36 34 26 48 14" stroke="#1D2E23" strokeOpacity="0.15" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function MotifDrop({ color = "currentColor", className, ...p }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} {...p}>
      <path
        d="M32 8c10 14 18 24.5 18 34a18 18 0 1 1-36 0c0-9.5 8-20 18-34Z"
        fill={color}
      />
    </svg>
  );
}

export function MotifDiya({ color = "currentColor", className, ...p }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} {...p}>
      <path
        d="M10 38c6 6 14 9 22 9s16-3 22-9c-3 10-12 18-22 18s-19-8-22-18Z"
        fill={color}
      />
      <path
        d="M32 10c4 6 6 10 6 13a6 6 0 1 1-12 0c0-3 2-7 6-13Z"
        fill="#F47E28"
      />
    </svg>
  );
}

export function MotifHeart({ color = "currentColor", className, ...p }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} {...p}>
      <path
        d="M32 54C16 44 8 34 8 23a14 14 0 0 1 24-9 14 14 0 0 1 24 9c0 11-8 21-24 31Z"
        fill={color}
      />
    </svg>
  );
}

export function MotifSapling({ color = "currentColor", className, ...p }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} {...p}>
      <path d="M32 58V34" stroke="#1D2E23" strokeOpacity="0.2" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M32 34C32 34 14 32 14 16C28 16 32 28 32 34Z"
        fill={color}
      />
      <path
        d="M32 34C32 34 50 32 50 16C36 16 32 28 32 34Z"
        fill={color}
        opacity="0.75"
      />
    </svg>
  );
}

export const MOTIFS = {
  book: MotifBook,
  leaf: MotifLeaf,
  drop: MotifDrop,
  diya: MotifDiya,
  heart: MotifHeart,
  sapling: MotifSapling,
};

export function MotifByName({ name, ...p }) {
  const Cmp = MOTIFS[name] || MotifLeaf;
  return <Cmp {...p} />;
}
