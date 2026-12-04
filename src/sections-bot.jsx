// TESTIMONIALS, FAQ, FINAL CTA, FOOTER

// ============ TESTIMONIALS ============
const Testimonials = () => {
  const quotes = [
    {
      name: 'Ignacio Deregibus',
      role: 'Deputy Executive Director, IWRA',
      org: 'International Water Resources Association',
      color: '#5b4cf5',
      text: 'IWRA collaborated with Voxiberate to engage actively with its members through an innovative, powerful community deliberation tool, hearing all voices, to understand its business model while keeping the Association up-to-date and more than ever relevant.',
    },
    {
      name: 'Mathieu Cloutier',
      role: 'Senior Economist',
      org: 'World Bank',
      color: '#3fa977',
      text: 'In the current context where many are worried about the impact of disruptive technologies on the social fabric, the tool developed by Voxiberate is a shining example of their positive potential to help bring people together and empower communities.',
    },
    {
      name: 'Dr. Guil Machado',
      role: 'Founder of AxLabs · Neo Council Member',
      org: 'Neo ecosystem',
      color: '#e85a4d',
      text: 'We piloted Voxiberate in the Neo ecosystem, with members worldwide, and discovered a valuable tool for structured, effective deliberation. It not only structured discussions effectively but also broadened engagement, making consensus easier to reach.',
    },
  ];
  return (
    <section style={{ background: 'rgba(243, 241, 232, 0.82)', backdropFilter: 'blur(2px)', WebkitBackdropFilter: 'blur(2px)' }}>
      <div className="wrap">
        <div style={{ marginBottom: 56, maxWidth: 760 }}>
          <div className="eyebrow" style={{ marginBottom: 20 }}><span className="dot" />What partners say</div>
          <h2 className="serif h-section">
            From the people who put it to work.
          </h2>
        </div>
        <div className="grid-quotes-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {quotes.map(q => (
            <div key={q.name} className="card" style={{ padding: 32, display: 'flex', flexDirection: 'column' }}>
              <div className="serif" style={{ fontSize: 60, lineHeight: 0.5, color: q.color, height: 28 }}>“</div>
              <p style={{ fontSize: 15, lineHeight: 1.55, color: 'var(--ink-2)', flex: 1, marginBottom: 24 }}>
                {q.text}
              </p>
              <div style={{ borderTop: '1px solid var(--line)', paddingTop: 16 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{q.name}</div>
                <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>{q.role}</div>
                <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{q.org}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============ FAQ ============
const FAQ = () => {
  const items = [
    {
      q: 'How is this different from a survey or focus group?',
      a: 'Surveys give you what people will admit on a form. Focus groups give you what eight people will say in a room. Voxiberate runs structured deliberations with hundreds of voices over hours or days. Long enough for people to think, push back, and find common ground.',
    },
    {
      q: 'What does the AI facilitator actually do?',
      a: 'It keeps the conversation balanced. It surfaces minority views, asks follow-ups, summarizes where the group agrees and disagrees, and gives dominant voices a nudge to make room. It never invents content. It shapes the dynamics so the humans do the deciding.',
    },
    {
      q: 'How are community members rewarded?',
      a: 'Each ask carries a budget set by the researcher. Members earn a share based on engagement quality: thoughtful contributions, building on what others said, returning for follow-ups. Pay-out lands in your wallet when the session closes.',
    },
    {
      q: 'Can I bring my own community?',
      a: 'Yes. Invite your customers, members, employees, or constituents directly. Voxiberate handles facilitation and analysis. Or use our recruited panels when you need representativeness you don\'t already have.',
    },
    {
      q: 'How do you prevent bots and bad actors?',
      a: 'Identity verification, behavioural detection, and a reputation system trained on facilitator-AI signal. Suspicious participants are flagged in your dashboard; their input is excluded from your consensus output.',
    },
    {
      q: 'What about privacy?',
      a: 'Researchers see attributed responses only with member consent. Otherwise outputs are aggregated and pseudonymized. Members own their identity and can leave a deliberation at any time.',
    },
  ];
  const [open, setOpen] = React.useState(0);
  return (
    <section id="faq">
      <div className="wrap">
        <div className="grid-2col-faq" style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 80, alignItems: 'flex-start' }}>
          <div className="faq-side" style={{ position: 'sticky', top: 100 }}>
            <div className="eyebrow" style={{ marginBottom: 20 }}><span className="dot" />Frequently asked</div>
            <h2 className="serif h-section">Common questions. Direct answers.</h2>
          </div>
          <div>
            {items.map((it, i) => (
              <div key={i} style={{
                borderTop: i === 0 ? '1px solid var(--line)' : 'none',
                borderBottom: '1px solid var(--line)',
              }}>
                <button onClick={() => setOpen(open === i ? -1 : i)} style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '24px 0',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 24,
                  fontSize: 19,
                  fontWeight: 500,
                  letterSpacing: '-0.01em',
                  color: 'var(--ink)',
                }}>
                  <span>{it.q}</span>
                  <span style={{
                    width: 28, height: 28, borderRadius: 999,
                    border: '1px solid var(--line-2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 16, color: 'var(--muted)', flexShrink: 0,
                    transition: 'transform 0.2s ease, background 0.2s ease',
                    transform: open === i ? 'rotate(45deg)' : 'rotate(0)',
                    background: open === i ? 'var(--brand)' : 'transparent',
                    color: open === i ? '#fff' : 'var(--muted)',
                    borderColor: open === i ? 'var(--brand)' : 'var(--line-2)',
                  }}>+</span>
                </button>
                {open === i && (
                  <div style={{
                    paddingBottom: 24,
                    fontSize: 16,
                    color: 'var(--ink-2)',
                    lineHeight: 1.6,
                    maxWidth: '60ch',
                  }}>{it.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ============ FINAL CTA — quiet close, matches page rhythm ============
const FinalCTA = () => (
  <section id="cta">
    <div className="wrap">
      <div style={{ maxWidth: 820, margin: '0 auto', textAlign: 'center' }}>
        <div className="eyebrow" style={{ marginBottom: 20, justifyContent: 'center', display: 'inline-flex' }}>
          <span className="dot" />Ready to start
        </div>
        <h2 className="serif h-section" style={{ marginBottom: 28 }}>
          Bring your hardest question.<br />
          <em style={{ color: 'var(--brand)', fontStyle: 'normal' }}>We'll bring the room.</em>
        </h2>
        <p className="lede" style={{ margin: '0 auto', maxWidth: '58ch' }}>
          Voxiberate fits hundreds of voices, structured deliberation, and an AI facilitator into a workflow your team can actually run. Tell us what you need to decide, and we'll show you how a deliberation would work for your community.
        </p>
      </div>
    </div>
  </section>
);

// ============ FOOTER ============
const SocialIcon = ({ kind }) => {
  if (kind === 'linkedin') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.11 2.06 2.06 0 0 1 0 4.11zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/>
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/>
    </svg>
  );
};

const Footer = () => (
  <footer style={{ background: 'var(--ink)', color: 'rgba(255,255,255,0.7)', padding: '56px 0 28px' }}>
    <div className="wrap">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 40, flexWrap: 'wrap', marginBottom: 40 }}>
        <div style={{ minWidth: 240 }}>
          <Logo size={28} dark />
          <p style={{ fontSize: 14, marginTop: 16, maxWidth: '32ch', color: 'rgba(255,255,255,0.55)' }}>
            Qualitative insights at scale.
          </p>
          <div style={{ display: 'flex', gap: 14, marginTop: 20 }}>
            <a href="https://www.linkedin.com/company/voxiberate/?viewAsMember=true" target="_blank" rel="noopener noreferrer"
              aria-label="LinkedIn"
              style={{ width: 36, height: 36, borderRadius: 8, background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.85)' }}>
              <SocialIcon kind="linkedin" />
            </a>
            <a href="https://x.com/voxiberate" target="_blank" rel="noopener noreferrer"
              aria-label="X"
              style={{ width: 36, height: 36, borderRadius: 8, background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.85)' }}>
              <SocialIcon kind="x" />
            </a>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', alignItems: 'center' }}>
          <a href="/privacy.html" style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)' }}>Privacy Notice</a>
          <a href="/terms.html" style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)' }}>Terms of Service</a>
          <a href="/contact-us.html" style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)' }}>Contact Us</a>
        </div>
      </div>
      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.1)',
        paddingTop: 20,
        fontSize: 12, color: 'rgba(255,255,255,0.4)',
        fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.06em',
      }}>
        Copyright 2026 Lake Blue GmbH. All rights reserved.
      </div>
    </div>
  </footer>
);

window.Testimonials = Testimonials;
window.FAQ = FAQ;
window.FinalCTA = FinalCTA;
window.Footer = Footer;
