// Voxiberate logo mark — a swarm of colorful dots forming a flower-like cluster
// Original interpretation; not a copy of the app mark.

const Logo = ({ size = 28, withWord = true, dark = false }) => {
  const dots = [
    { cx: 50, cy: 18, r: 9, fill: '#5b4cf5' },     // top — indigo
    { cx: 78, cy: 38, r: 9, fill: '#e85a4d' },     // top-right — coral
    { cx: 70, cy: 72, r: 9, fill: '#f5b945' },     // bottom-right — gold
    { cx: 30, cy: 72, r: 9, fill: '#3fa977' },     // bottom-left — green
    { cx: 22, cy: 38, r: 9, fill: '#b14ee0' },     // top-left — violet
    { cx: 50, cy: 50, r: 8, fill: '#0e0e1a' },     // center — ink
  ];
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <svg width={size} height={size} viewBox="0 0 100 100" aria-label="Voxiberate">
        {dots.map((d, i) => (
          <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fill={d.fill} />
        ))}
      </svg>
      {withWord && (
        <span style={{
          fontFamily: "'Inter', sans-serif",
          fontWeight: 600,
          fontSize: size * 0.62,
          letterSpacing: '-0.02em',
          color: dark ? '#fff' : '#0e0e1a'
        }}>Voxiberate</span>
      )}
    </span>
  );
};

window.Logo = Logo;
