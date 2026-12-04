// HOW IT WORKS, DELIBERATION VS CHAT, USE CASES

// ============ HOW IT WORKS (researcher / member toggleable) ============
const HowItWorks = () => {
  const researcherSteps = [
    { n: '01', t: 'Frame the ask', d: 'Pose an open question about a product, policy, or hypothesis. Set the community criteria and reward budget. Five minutes of setup.' },
    { n: '02', t: 'We assemble a community', d: 'We recruit a representative panel from your members or our network. Demographics, expertise, geography: your call.' },
    { n: '03', t: 'AI facilitates the deliberation', d: 'Our facilitator AI surfaces minority views, breaks deadlocks, and asks the follow-ups a moderator would. Every voice stays in the conversation, not just the loudest.' },
    { n: '04', t: 'You read the consensus', d: 'Get the converged answer, the live disagreements, the surprising minority views. Quotes you can act on. Insight you can defend.' },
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
              Stop extrapolating from a focus group of just a few persons. Voxiberate runs structured deliberations with hundreds of voices and reports the signal, not the noise.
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

// ============ APP PREVIEW ============
const AppPreview = () => (
  <section id="preview" style={{ paddingTop: 120 }}>
    <div className="wrap">
      <div style={{ marginBottom: 48, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 40 }}>
        <div>
          <div className="eyebrow" style={{ marginBottom: 16 }}><span className="dot" />Inside the product</div>
          <h2 className="serif h-section" style={{ maxWidth: '14ch' }}>
            <span data-aud="researcher" className="aud-active">A research command center, not another inbox.</span>
            <span data-aud="member">A real conversation, with real stakes.</span>
          </h2>
        </div>
      </div>
      <div data-aud="researcher" className="aud-active">
        <DashboardMock />
      </div>
      <div data-aud="member">
        <DeliberationMock />
      </div>
    </div>
  </section>
);

// ============ DELIBERATION VS CHAT ============
const DeliberationVsChat = () => {
  const rows = [
    { k: 'Goal', chat: 'Open conversation', delib: 'Find consensus on a question' },
    { k: 'Facilitation', chat: 'None. Fastest typer wins.', delib: 'AI surfaces minority views, breaks deadlocks' },
    { k: 'Participation', chat: '20% of people post 80% of replies', delib: 'Equal voice, structured turns' },
    { k: 'Output', chat: 'A scrolling thread', delib: 'A converged answer + the disagreements' },
    { k: 'Incentive', chat: 'None', delib: 'Members are paid for thoughtful participation' },
    { k: 'Scale', chat: 'Breaks past ~50 people', delib: 'Designed for hundreds, validated up to thousands' },
  ];
  return (
    <section id="vs" style={{ background: 'var(--ink)', color: '#fff' }}>
      <div className="wrap">
        <div className="grid-2col-vs" style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 80, alignItems: 'center' }}>
          <div>
            <div className="eyebrow on-dark" style={{ marginBottom: 20 }}><span className="dot" />Deliberation ≠ chat</div>
            <h2 className="serif h-section" style={{ marginBottom: 24 }}>
              A group chat scales <em style={{ color: '#f5b945', fontStyle: 'normal' }}>volume.</em><br/>
              A deliberation scales <em style={{ color: '#3fa977', fontStyle: 'normal' }}>signal.</em>
            </h2>
            <p className="lede" style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '46ch' }}>
              Chat tools weren't built to find truth in a crowd. Voxiberate is. It draws on decades of deliberative-democracy research and a facilitator AI built for the job.
            </p>
          </div>
          <div className="vs-table" style={{
            background: '#15151f',
            borderRadius: 18,
            border: '1px solid #25253a',
            overflow: 'hidden',
          }}>
            <div style={{
              display: 'grid', gridTemplateColumns: '1.2fr 1fr 1.3fr',
              padding: '14px 20px', borderBottom: '1px solid #25253a',
              fontFamily: 'JetBrains Mono, monospace', fontSize: 11,
              color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.1em'
            }}>
              <div></div>
              <div>Group chat</div>
              <div style={{ color: '#a89cff' }}>Voxiberate</div>
            </div>
            {rows.map((r, i) => (
              <div key={r.k} style={{
                display: 'grid', gridTemplateColumns: '1.2fr 1fr 1.3fr',
                padding: '16px 20px',
                borderBottom: i < rows.length - 1 ? '1px solid #25253a' : 'none',
                fontSize: 13.5,
                alignItems: 'center',
              }}>
                <div style={{ color: '#a8a8b8', fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{r.k}</div>
                <div style={{ color: 'rgba(255,255,255,0.55)' }}>{r.chat}</div>
                <div style={{ color: '#fff', fontWeight: 500 }}>{r.delib}</div>
              </div>
            ))}
          </div>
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
      who: 'Associations · DAOs · Co-ops',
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
window.AppPreview = AppPreview;
window.DeliberationVsChat = DeliberationVsChat;
window.UseCases = UseCases;
