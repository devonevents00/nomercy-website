const BARS = [14, 26, 34, 20, 30];

export default function Logo() {
  return (
    <a className="logo" href="#home" aria-label="no mercy.co – back to top">
      <svg width="37" height="34" viewBox="0 0 37 34" aria-hidden="true" focusable="false">
        {BARS.map((h, i) => (
          <rect key={i} x={i * 8} y={34 - h} width="5" height={h} fill="currentColor" />
        ))}
      </svg>
      <span>no mercy.co</span>
    </a>
  );
}
