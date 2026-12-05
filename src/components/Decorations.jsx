export function Tape({ className = '' }) {
  return <span className={`tape ${className}`} aria-hidden="true" />;
}

export function Leaf({ className = '', style }) {
  return (
    <svg className={`deco ${className}`} style={style} viewBox="0 0 60 60" aria-hidden="true">
      <path d="M30 56C30 34 34 14 52 6c2 20-6 40-22 50z" fill="currentColor" opacity=".85" />
      <path d="M30 56C31 40 36 24 48 12" stroke="#F7F3E9" strokeWidth="1.5" fill="none" opacity=".7" />
    </svg>
  );
}

export function Flower({ className = '', style }) {
  return (
    <svg className={`deco ${className}`} style={style} viewBox="0 0 60 60" aria-hidden="true">
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse key={r} cx="30" cy="16" rx="8" ry="13" fill="currentColor" opacity=".8" transform={`rotate(${r} 30 30)`} />
      ))}
      <circle cx="30" cy="30" r="6" fill="#D8C78D" />
    </svg>
  );
}

export default function Decorations() {
  return (
    <div className="decor-layer" aria-hidden="true">
      <Leaf className="d1 float" />
      <Flower className="d2 float slow" />
      <Leaf className="d3 float slow" />
      <Flower className="d4 float" />
    </div>
  );
}
