// HOW IT WORKS, WHY VOXIBERATE, USE CASES

// ============ HOW IT WORKS (researcher / member toggleable) ============
const HowItWorks = () => {
  const researcherSteps = [
    { n: '01', t: 'Build a workflow', d: 'Create a voxiberation by combining media, polls, surveys and open questions into a workflow - and schedule it. Select between synchronous and asynchronous.' },
    { n: '02', t: 'Invite a community', d: 'Upload your community or send them a link so they may join the voxiberation.' },
    { n: '03', t: 'AI facilitates', d: 'Our AI agent takes care of the voxiberation end-to-end. It surfaces minority views and breaks deadlocks. Every voice stays in the conversation.' },
    { n: '04', t: 'You read the insights', d: 'At the end of the voxiberation access the analytics and discover convergent views, disagreements and surprising minority views. Quotes you can act on. Insights you can defend.' },
  ];
  const memberSteps = [
    { n: '01', t: 'Pick a deliberation', d: 'Browse open asks from researchers, brands, and policy teams. Filter by reward, topic, time commitment. Join in one tap.' },
    { n: '02', t: 'Share what you actually think', d: 'Answer in your own words. Reply to others. Disagree. The AI facilitator keeps things moving and respectful. No trolls, no pile-ons.' },
    { n: '03', t: 'Help the group converge', d: 'Build on others\' arguments. Earn agreement. Watch a swarm of opinions cluster into something coherent. You\'re part of it.' },
    { n: '04', t: 'Cash out', d: 'Rewards land in your wallet when the session ends. The more you contribute, the more you earn.' },
  ];

  return (
    <section id="how" style={{ background: 'rgba(243, 241, 232, 0.82)', backdropFilter: 'blur(2px)', WebkitBackdropFilter: 'blur(2px)' }}>
      <div className="wrap">
        <div className="grid-2col-intro" style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 80, alignItems: 'flex-start', marginBottom: 64 }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 20 }}><span className="dot" />How it works</div>
            <h2 className="serif h-section">
              <span data-aud="researcher" className="aud-active">From an open question to a defensible answer.</span>
              <span data-aud="member">Show up, speak up, get paid.</span>
            </h2>
          </div>
          <p className="lede" style={{ paddingTop: 60 }}>
            <span data-aud="researcher" className="aud-active">
              Use Voxiberate to harness collective intelligence, accelerate decision-making and capture diverse opinions by massively reducing the administrative cost of focus groups and qualitative research.
            </span>
            <span data-aud="member">
              This isn't another survey site. You're a participant in real decisions, paid for your time and your thinking.
            </span>
          </p>
        </div>

        <div data-aud="researcher" className="aud-active">
          <StepGrid steps={researcherSteps} />
        </div>
        <div data-aud="member">
          <StepGrid steps={memberSteps} />
        </div>
      </div>
    </section>
  );
};

const StepGrid = ({ steps }) => (
  <div className="grid-step-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, background: 'var(--line)', border: '1px solid var(--line)', borderRadius: 18, overflow: 'hidden' }}>
    {steps.map(s => (
      <div key={s.n} style={{ background: 'var(--paper-2)', padding: '32px 28px', display: 'flex', flexDirection: 'column' }}>
        <div className="mono" style={{ fontSize: 11, color: 'var(--brand)', marginBottom: 28, letterSpacing: '0.08em' }}>{s.n}</div>
        <h3 className="h-3" style={{ marginBottom: 14 }}>{s.t}</h3>
        <p style={{ fontSize: 14.5, color: 'var(--ink-2)', lineHeight: 1.55 }}>{s.d}</p>
      </div>
    ))}
  </div>
);

// ============ WHY VOXIBERATE ============
const WhyVoxiberate = () => {
  const points = [
    'No scheduling headaches',
    'Asynchronous workflows',
    'Participants contribute at their convenience',
    'AI-powered synthesis of qualitative responses',
    'Capture diverse perspectives',
    'Reduce research and analysis costs',
    'Reduce administrative costs',
    'Unlimited research sessions for a fixed monthly fee',
  ];
  return (
    <section id="why" style={{ background: 'var(--ink)', color: '#fff' }}>
      <div className="wrap">
        <div className="grid-2col-vs" style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: 80, alignItems: 'center' }}>
          <div>
            <div className="eyebrow on-dark" style={{ marginBottom: 20 }}><span className="dot" />Why Voxiberate</div>
            <h2 className="serif h-section" style={{ marginBottom: 24 }}>
              Better insights.<br/>
              <em style={{ color: '#3fa977', fontStyle: 'normal' }}>Less work.</em>
            </h2>
            <p className="lede" style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '46ch' }}>
              Run AI-powered asynchronous focus groups, uncover collective insights and deliver results to your clients faster.
            </p>
          </div>
          <ul style={{
            listStyle: 'none', margin: 0, padding: 0,
            background: '#15151f',
            borderRadius: 18,
            border: '1px solid #25253a',
            overflow: 'hidden',
          }}>
            {points.map((p, i) => (
              <li key={p} style={{
                display: 'flex', alignItems: 'center', gap: 14,
                padding: '16px 22px',
                borderBottom: i < points.length - 1 ? '1px solid #25253a' : 'none',
                fontSize: 15, fontWeight: 500, color: '#fff',
              }}>
                <span aria-hidden="true" style={{
                  width: 22, height: 22, borderRadius: 999, flexShrink: 0,
                  background: 'rgba(63,169,119,0.16)', color: '#3fa977',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

// ============ USE CASES ============
const UseCases = () => {
  const cases = [
    {
      tag: 'MARKET RESEARCH',
      color: 'var(--brand)',
      title: 'Test concepts with the people who\'ll buy them.',
      ex: '"Would a $7/month family bundle change how you use the app?"',
      who: 'Product · Brand · Pricing teams',
    },
    {
      tag: 'POLICY & PUBLIC SECTOR',
      color: '#3fa977',
      title: 'Crowdsource policy input without the town-hall theater.',
      ex: '"Where should the new bike lanes go, and who pays for them?"',
      who: 'Cities · NGOs · Multilaterals',
    },
    {
      tag: 'COMMUNITY GOVERNANCE',
      color: '#e85a4d',
      title: 'Help members feel heard, not just polled.',
      ex: '"Should we restructure annual fees? Here\'s the trade-off…"',
      who: 'Associations · Clubs · Co-ops',
    },
    {
      tag: 'EMPLOYEE DELIBERATION',
      color: '#f5b945',
      title: 'Get unfiltered signal from the org, not just town-hall talkers.',
      ex: '"What should the return-to-office policy actually look like?"',
      who: 'People · Internal comms · Strategy',
    },
  ];
  return (
    <section id="use-cases">
      <div className="wrap">
        <div style={{ marginBottom: 56, maxWidth: 720 }}>
          <div className="eyebrow" style={{ marginBottom: 20 }}><span className="dot" />Where it works</div>
          <h2 className="serif h-section">
            Anywhere a group of humans needs to decide something <em style={{ color: 'var(--brand)', fontStyle: 'normal' }}>together.</em>
          </h2>
        </div>
        <div className="grid-cases-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }}>
          {cases.map(c => (
            <div key={c.tag} className="card" style={{ padding: 32 }}>
              <div className="mono" style={{ fontSize: 11, color: c.color, letterSpacing: '0.1em', marginBottom: 20 }}>{c.tag}</div>
              <h3 className="serif" style={{ fontSize: 28, lineHeight: 1.1, marginBottom: 20, letterSpacing: '-0.015em' }}>{c.title}</h3>
              <div style={{
                fontFamily: 'Instrument Serif, serif',
                fontSize: 17,
                fontStyle: 'italic',
                color: 'var(--ink-2)',
                paddingLeft: 16,
                borderLeft: '2px solid ' + c.color,
                marginBottom: 24,
                lineHeight: 1.4,
              }}>{c.ex}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{c.who}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

window.HowItWorks = HowItWorks;
window.WhyVoxiberate = WhyVoxiberate;
window.UseCases = UseCases;
