// Voxiberate logo mark (VXB logo v1): six coloured circles around a dark hexagon.

const Logo = ({ size = 28, withWord = true, dark = false }) => {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <svg width={size} height={size} viewBox="-4 0 312 312" aria-label="Voxiberate">
        <polygon points="152,42 251,99 251,213 152,270 53,213 53,99" fill="#202024"/>
        <circle cx="152" cy="48" r="47.5" fill="#fff02c"/>
        <circle cx="247.5" cy="100.5" r="47.5" fill="#da5354"/>
        <circle cx="247.5" cy="207.5" r="47.5" fill="#50af8f"/>
        <circle cx="152" cy="264" r="47.5" fill="#6d377a"/>
        <circle cx="56.5" cy="207.5" r="47.5" fill="#da5354"/>
        <circle cx="56.5" cy="100.5" r="47.5" fill="#50af8f"/>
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
