// Live Consensus Card — sits in the hero, reflects the page's scroll-driven convergence.
// Renders an arc of opinion clusters that physically merge as you scroll, plus a tiny
// transcript that updates with the deliberation phase.

const LiveConsensusCard = () => {
  // Single source of truth lives in useHeroProgress (sections-top.jsx, loaded
  // before this file). Calling it here keeps the dial and the consensus bar
  // pixel-locked together.
  const pct = window.useHeroProgress();
  const conv = pct / 100;
  const phase = conv < 0.2 ? 0 : conv < 0.5 ? 1 : conv < 0.85 ? 2 : 3;

  // 4 opinion clusters — they spread when conv=0, merge into 1 when conv=1
  const clusters = [
    { x0: 0.18, y0: 0.30, color: '#5b4cf5', label: 'Cluster A · 38' },
    { x0: 0.78, y0: 0.28, color: '#e85a4d', label: 'Cluster B · 24' },
    { x0: 0.22, y0: 0.78, color: '#3fa977', label: 'Cluster C · 17' },
    { x0: 0.80, y0: 0.76, color: '#f5b945', label: 'Cluster D · 9' },
  ];

  const phases = [
    { tag: 'OPENING', text: 'Voices entering. Initial positions diverge.' },
    { tag: 'EXCHANGE', text: 'Members reply, agree, push back. Clusters form.' },
    { tag: 'CONVERGENCE', text: 'AI surfaces shared ground. Clusters merge.' },
    { tag: 'CONSENSUS', text: 'A converged answer + the disagreements worth noting.' },
  ];

  const cardW = 460;
  const cardH = 340;

  return (
    <div data-live-consensus-card style={{
      borderRadius: 22,
      background: 'rgba(255,255,255,0.72)',
      padding: 24,
      border: '1px solid rgba(91,76,245,0.18)',
      position: 'relative',
      overflow: 'hidden',
      backdropFilter: 'blur(8px)',
      WebkitBackdropFilter: 'blur(8px)',
      boxShadow: '0 30px 80px -40px rgba(20,15,70,0.25)',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <div className="eyebrow">
          <span className="dot" style={{ background: '#3fa977', animation: 'pulse 1.6s ease-in-out infinite' }} />
          Live deliberation · 88 voices
        </div>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: 'var(--ink)' }}>
          {pct}<span style={{ color: 'var(--muted)' }}>% converged</span>
        </div>
      </div>

      <svg width={cardW} height={cardH} viewBox={`0 0 ${cardW} ${cardH}`} style={{ display: 'block', maxWidth: '100%' }}>
        {/* connections grow as we converge */}
        <g opacity={0.15 + conv * 0.5}>
          {clusters.map((a, i) => clusters.slice(i + 1).map((b, j) => {
            const ax = a.x0 * cardW * (1 - conv) + (cardW / 2) * conv;
            const ay = a.y0 * cardH * (1 - conv) + (cardH / 2) * conv;
            const bx = b.x0 * cardW * (1 - conv) + (cardW / 2) * conv;
            const by = b.y0 * cardH * (1 - conv) + (cardH / 2) * conv;
            return <line key={i + '-' + j} x1={ax} y1={ay} x2={bx} y2={by} stroke="#5b4cf5" strokeWidth="0.7" />;
          }))}
        </g>

        {/* clusters */}
        {clusters.map((c, i) => {
          const x = c.x0 * cardW * (1 - conv) + (cardW / 2) * conv;
          const y = c.y0 * cardH * (1 - conv) + (cardH / 2) * conv;
          const r = 28 + conv * 8;
          return (
            <g key={i}>
              <circle cx={x} cy={y} r={r} fill={c.color} opacity={0.18} />
              <circle cx={x} cy={y} r={r * 0.55} fill={c.color} opacity={0.95} />
            </g>
          );
        })}

        {/* consensus halo */}
        {conv > 0.5 && (
          <circle cx={cardW / 2} cy={cardH / 2} r={50 + conv * 20}
            fill="none" stroke="#5b4cf5" strokeWidth="1" opacity={(conv - 0.5) * 0.8}
            strokeDasharray="3 4" />
        )}
      </svg>

      <div style={{
        marginTop: 14,
        padding: '12px 14px',
        background: 'rgba(91,76,245,0.06)',
        border: '1px solid rgba(91,76,245,0.12)',
        borderRadius: 12,
        display: 'flex',
        gap: 12,
        alignItems: 'center',
      }}>
        <div className="mono" style={{
          fontSize: 9,
          padding: '3px 7px',
          background: 'var(--brand)',
          color: '#fff',
          borderRadius: 4,
          letterSpacing: '0.08em',
          fontWeight: 500,
          flexShrink: 0,
        }}>{phases[phase].tag}</div>
        <div style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.4 }}>{phases[phase].text}</div>
      </div>

      <div className="scroll-hint" style={{
        marginTop: 10,
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: 10,
        color: 'var(--muted)',
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        textAlign: 'center',
      }}>
        ↓ scroll · forge consensus
      </div>

      <style>{`@keyframes pulse { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.5; transform: scale(1.4); } }`}</style>
    </div>
  );
};

window.LiveConsensusCard = LiveConsensusCard;
