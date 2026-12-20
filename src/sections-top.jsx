// Main page sections for Voxiberate marketing site

const useAud = () => {
  const [aud, setAud] = React.useState(() => localStorage.getItem('vxb_aud') || 'researcher');
  React.useEffect(() => {
    localStorage.setItem('vxb_aud', aud);
    document.querySelectorAll('[data-aud]').forEach(el => {
      if (el.dataset.aud === aud) el.classList.add('aud-active');
      else el.classList.remove('aud-active');
    });
  }, [aud]);
  return [aud, setAud];
};

const AudSwitch = ({ aud, setAud, variant = 'default' }) => (
  <div className={'aud-switch ' + (variant === 'brand' ? 'on-brand' : '')}>
    <button className={aud === 'researcher' ? 'active' : ''} onClick={() => setAud('researcher')}>For researchers</button>
    <button className={aud === 'member' ? 'active' : ''} onClick={() => setAud('member')}>For community members</button>
  </div>
);

// ============ NAV ============
const Nav = ({ aud, setAud }) => {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      padding: '14px 0',
      background: scrolled ? 'rgba(250,250,247,0.85)' : 'transparent',
      backdropFilter: scrolled ? 'blur(14px)' : 'none',
      WebkitBackdropFilter: scrolled ? 'blur(14px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(0,0,0,0.05)' : '1px solid transparent',
      transition: 'all 0.2s ease',
    }}>
      <div className="wrap">
        <Logo size={28} />
      </div>
    </header>
  );
};

// ============ HERO ============
const HeroScrollBeat = ({ phase, tag, title, body, first }) => (
  <div className="hero-beat" style={{ minHeight: '36vh', display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', borderTop: first ? 'none' : '1px solid var(--line)', paddingTop: first ? 0 : 32, marginTop: first ? 0 : 24 }}>
    <div className="eyebrow" style={{ marginBottom: 16 }}>
      <span className="dot" style={{ background: 'var(--brand)' }} />
      Phase {phase} · {tag}
    </div>
    <h3 className="serif" style={{ fontSize: 'clamp(28px, 2.4vw, 34px)', lineHeight: 1.2, letterSpacing: '-0.02em', marginBottom: 20, maxWidth: 480 }}>{title}</h3>
    <p style={{ fontSize: 16, lineHeight: 1.55, color: 'var(--ink-2)', maxWidth: 480 }}>{body}</p>
  </div>
);

// Shared scroll-progress hook: maps progress across the hero track (the
// container holding the 3 phase blocks) so the dial + bar always reach 100%
// by the time the user scrolls past the last beat — on every screen size.
const useHeroProgress = () => {
  const [pct, setPct] = React.useState(0);
  React.useEffect(() => {
    const compute = () => {
      const track = document.querySelector('[data-hero-track]');
      if (!track) return;
      const rect = track.getBoundingClientRect();
      // Track's absolute offset from top of document (constant during scroll).
      const trackDocTop = rect.top + window.scrollY;
      const trackHeight = track.offsetHeight;
      // Hard guarantee: 0% at scrollY=0 (page load), 100% by the time user has
      // scrolled past ~60% of the track. Simple linear scroll mapping; no
      // dependency on viewport-relative track position so initial render is
      // deterministic across devices.
      const endScroll = Math.max(1, trackDocTop + trackHeight * 0.6);
      const t = Math.max(0, Math.min(1, window.scrollY / endScroll));
      // Subtle ease so the bar feels alive.
      const eased = 1 - Math.pow(1 - t, 1.4);
      setPct(Math.round(eased * 100));
    };
    window.addEventListener('scroll', compute, { passive: true });
    window.addEventListener('resize', compute);
    compute();
    return () => {
      window.removeEventListener('scroll', compute);
      window.removeEventListener('resize', compute);
    };
  }, []);
  return pct;
};

const HeroConsensusBar = () => {
  const pct = useHeroProgress();
  return (
    <div style={{
      marginTop: 16,
      padding: '10px 18px',
      borderRadius: 999,
      background: 'var(--paper-2)',
      border: '1px solid var(--line)',
      display: 'flex', alignItems: 'center', gap: 12,
      fontFamily: 'JetBrains Mono, monospace', fontSize: 11,
      letterSpacing: '0.08em', textTransform: 'uppercase',
      color: 'var(--muted)',
    }}>
      <span>Consensus</span>
      <span style={{ flex: 1, height: 4, borderRadius: 2, background: 'var(--line)', overflow: 'hidden' }}>
        <span style={{ display: 'block', height: '100%', width: pct + '%', background: 'var(--brand)', transition: 'width 0.2s ease' }} />
      </span>
      <span style={{ color: 'var(--ink)', fontWeight: 600 }}>{pct}%</span>
    </div>
  );
};

window.useHeroProgress = useHeroProgress;

const Hero = ({ aud, setAud }) => {
  return (
    <section style={{ paddingTop: 120, paddingBottom: 60, position: 'relative', overflow: 'visible' }}>
      <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
        <div className="hero-grid">
          <div className="hero-text">
            <h1 className="serif h-display" style={{ marginBottom: 36 }}>
              The hive mind, <em style={{ color: 'var(--brand)', fontStyle: 'normal' }}>uncensored.</em>
            </h1>
            <p className="lede" style={{ marginBottom: 0 }}>
              Voxiberate combines surveys, polls, chat rooms, and AI-facilitated deliberations to turn scattered opinions into qualitative insights at scale. Used by researchers and community leaders to understand how communities and consumer groups think and find consensus.
            </p>
          </div>

          {/* Dial column — sticky on desktop (right column) AND on mobile (above beats) */}
          <div className="hero-dial-col">
            <div className="hero-dial-sticky">
              <LiveConsensusCard />
              <HeroConsensusBar />
            </div>
          </div>

          {/* Beats track — drives the convergence animation */}
          <div className="hero-track" data-hero-track style={{ paddingTop: 56 }}>
            <HeroScrollBeat first phase="01" tag="Opening"
              title="Everyone’s voice matters. Positions diverge."
              body="Members of a community join a voxiberation. The workflow you have set up guides them through a series of steps that include polls, surveys, reacting to media and participating in deliberations." />
            <HeroScrollBeat phase="02" tag="Exchange"
              title="They reply, agree, or push back."
              body="In a deliberation our AI agent facilitates keeping conversations civil, balanced and on topic. The loudest voices don’t necessarily win. The quiet ones are always heard. Opinions are clustered and analyzed." />
            <HeroScrollBeat phase="03" tag="Convergence"
              title="Shared ground surfaces."
              body="Clusters start to merge. Our AI agent identifies points of agreement, flags genuine disagreement, and reports deep insights into the dynamics of group discussions." />
          </div>
        </div>
      </div>
    </section>
  );
};

// ============ LOGOS ============
const LogoStrip = () => {
  const orgs = [
    'IWRA', 'WORLD BANK', 'AxLabs', 'NEO COUNCIL',
    'VTT', 'ITI', 'DIPLOMATIC COURIER'
  ];
  return (
    <section className="compact" style={{ borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
      <div className="wrap" style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', justifyContent: 'space-between' }}>
        <div className="eyebrow" style={{ flexShrink: 0 }}>
          <span className="dot" />
          Trusted by
        </div>
        <div style={{ display: 'flex', gap: 36, flexWrap: 'wrap', alignItems: 'center' }}>
          {orgs.map(o => (
            <div key={o} style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 12,
              letterSpacing: '0.1em',
              color: 'var(--muted)',
              fontWeight: 500,
            }}>{o}</div>
          ))}
        </div>
      </div>
    </section>
  );
};

window.Nav = Nav;
window.Hero = Hero;
window.LogoStrip = LogoStrip;
window.AudSwitch = AudSwitch;
window.useAud = useAud;