// In-browser app mockups (placeholder hifi).

const browserStyles = {
  frame: {
    background: '#fff',
    border: '1px solid #e6e4dc',
    borderRadius: 18,
    overflow: 'hidden',
    boxShadow: '0 30px 80px -30px rgba(20, 15, 70, 0.25), 0 12px 30px -15px rgba(20, 15, 70, 0.18)',
    fontFamily: 'Inter, sans-serif',
    color: '#0e0e1a',
  },
  topbar: {
    background: '#fafaf7',
    borderBottom: '1px solid #ececea',
    padding: '10px 14px',
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  dot: (c) => ({ width: 11, height: 11, borderRadius: 999, background: c }),
  url: {
    flex: 1,
    background: '#fff',
    border: '1px solid #ececea',
    borderRadius: 999,
    padding: '5px 14px',
    fontSize: 11,
    color: '#6b6b7a',
    fontFamily: 'JetBrains Mono, monospace',
    textAlign: 'center',
  },
};

const BrowserChrome = ({ url, children, height = 'auto' }) => (
  <div className="mock-frame" style={{ ...browserStyles.frame, height, maxWidth: '100%' }}>
    <div style={browserStyles.topbar}>
      <div style={browserStyles.dot('#fc615d')} />
      <div style={browserStyles.dot('#fdbc40')} />
      <div style={browserStyles.dot('#34c84a')} />
      <div style={browserStyles.url}>{url}</div>
      <div style={{ width: 64 }} />
    </div>
    {children}
  </div>
);

// ===== Researcher dashboard mock =====
const DashboardMock = () => {
  const stat = (label, val, accent) => (
    <div style={{
      flex: 1,
      background: '#fff',
      border: '1px solid #ececea',
      borderRadius: 12,
      padding: '14px 16px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    }}>
      <div>
        <div style={{ fontSize: 10, color: '#6b6b7a', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</div>
        <div style={{ fontSize: 22, fontWeight: 600, marginTop: 2 }}>{val}</div>
      </div>
      <div style={{
        width: 28, height: 28, borderRadius: 8,
        background: accent + '22',
        color: accent,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 12, fontWeight: 600,
      }}>●</div>
    </div>
  );
  const ask = (title, status, members, days, budget) => (
    <div className="mock-dash-ask" style={{
      display: 'flex',
      alignItems: 'center',
      padding: '11px 14px',
      borderTop: '1px solid #f3f1ea',
      gap: 12,
    }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 3, display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          {title}
          <span style={{
            fontSize: 8, fontWeight: 600, textTransform: 'uppercase',
            padding: '2px 6px', borderRadius: 4,
            background: status === 'active' ? '#dcf5e6' : '#ece9ff',
            color: status === 'active' ? '#1a7d3f' : '#3d2fd0',
            letterSpacing: '0.06em',
          }}>{status}</span>
        </div>
        <div style={{ fontSize: 10, color: '#6b6b7a' }}>{members} members · {days} days ago</div>
      </div>
      <div className="mock-dash-budget" style={{ fontSize: 11, fontWeight: 600, color: '#0e0e1a', textAlign: 'right', flexShrink: 0 }}>
        {budget}
        <div style={{ fontSize: 8, color: '#6b6b7a', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 400 }}>budget</div>
      </div>
      <button className="mock-dash-view" style={{
        fontSize: 10, padding: '6px 10px', border: '1px solid #ececea', borderRadius: 999,
        background: '#fff', color: '#0e0e1a', fontWeight: 500, cursor: 'pointer', flexShrink: 0,
      }}>View</button>
    </div>
  );
  return (
    <BrowserChrome url="app.voxiberate.com/dashboard">
      <div className="mock-dash-body" style={{ display: 'flex', minHeight: 380 }}>
        {/* sidebar */}
        <div className="mock-dash-sidebar" style={{ width: 130, background: '#fafaf7', borderRight: '1px solid #ececea', padding: 14 }}>
          <div style={{ fontSize: 10, fontWeight: 600, marginBottom: 14 }}>● Voxiberate</div>
          {['Dashboard', 'New Ask', 'Communities', 'Profile'].map((it, i) => (
            <div key={it} style={{
              fontSize: 11,
              padding: '7px 10px',
              borderRadius: 7,
              marginBottom: 2,
              background: i === 0 ? '#ece9ff' : 'transparent',
              color: i === 0 ? '#3d2fd0' : '#6b6b7a',
              fontWeight: i === 0 ? 600 : 400,
            }}>{it}</div>
          ))}
        </div>
        {/* main */}
        <div className="mock-dash-main" style={{ flex: 1, padding: 18, background: '#fafaf7', minWidth: 0 }}>
          <div className="mock-dash-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14, gap: 12 }}>
            <div>
              <div style={{ fontSize: 17, fontWeight: 600 }}>Dashboard</div>
              <div style={{ fontSize: 11, color: '#6b6b7a' }}>Manage your active research and insights.</div>
            </div>
            <button className="mock-dash-cta" style={{
              background: '#5b4cf5', color: '#fff', border: 0, borderRadius: 999,
              padding: '8px 14px', fontSize: 11, fontWeight: 500, cursor: 'pointer', flexShrink: 0,
            }}>+ Create New Ask</button>
          </div>
          <div className="mock-dash-stats" style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
            {stat('Active Asks', '3', '#5b4cf5')}
            {stat('Total Participants', '142', '#3fa977')}
            {stat('Avg. Engagement', '78%', '#f5b945')}
          </div>
          <div style={{ background: '#fff', border: '1px solid #ececea', borderRadius: 12 }}>
            <div className="mock-dash-recent-head" style={{ padding: '11px 14px', fontSize: 11, fontWeight: 600, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              Recent Asks
              <span style={{ fontSize: 10, color: '#6b6b7a', fontWeight: 400 }}>🔍 Search asks…</span>
            </div>
            {ask('Should clinics adopt AI triage?', 'active', 41, 2, '$2,400')}
            {ask('Pricing: micro-mobility passes', 'active', 28, 4, '$1,200')}
            {ask('Renewable subsidy preferences', 'completed', 64, 18, '$3,800')}
          </div>
        </div>
      </div>
    </BrowserChrome>
  );
};

// ===== Member deliberation mock (mobile-feeling card) =====
const DeliberationMock = () => {
  const msg = (name, color, text, agree, mine = false) => (
    <div style={{ display: 'flex', gap: 10, marginBottom: 14, flexDirection: mine ? 'row-reverse' : 'row' }}>
      <div style={{
        width: 28, height: 28, borderRadius: 999, background: color,
        flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#fff', fontSize: 11, fontWeight: 600,
      }}>{name[0]}</div>
      <div style={{ maxWidth: '78%' }}>
        <div style={{ fontSize: 10, color: '#6b6b7a', marginBottom: 3, textAlign: mine ? 'right' : 'left' }}>{name}</div>
        <div style={{
          background: mine ? '#5b4cf5' : '#fff',
          color: mine ? '#fff' : '#0e0e1a',
          border: mine ? 0 : '1px solid #ececea',
          padding: '10px 13px',
          borderRadius: 14,
          borderTopRightRadius: mine ? 4 : 14,
          borderTopLeftRadius: mine ? 14 : 4,
          fontSize: 12,
          lineHeight: 1.45,
        }}>{text}</div>
        {agree != null && (
          <div style={{ display: 'flex', gap: 6, marginTop: 6, justifyContent: mine ? 'flex-end' : 'flex-start' }}>
            <button style={{ fontSize: 10, padding: '3px 9px', borderRadius: 999, border: '1px solid #d8d6cc', background: '#fff', color: '#6b6b7a' }}>👍 {agree}</button>
            <button style={{ fontSize: 10, padding: '3px 9px', borderRadius: 999, border: '1px solid #d8d6cc', background: '#fff', color: '#6b6b7a' }}>Reply</button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <BrowserChrome url="app.voxiberate.com/ask/clinic-ai-triage">
      <div style={{ background: '#fafaf7', padding: 18, minHeight: 380 }}>
        {/* header */}
        <div style={{
          background: '#fff', border: '1px solid #ececea', borderRadius: 12,
          padding: '12px 14px', marginBottom: 12, display: 'flex',
          justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div>
            <div style={{ fontSize: 9, color: '#6b6b7a', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 3 }}>Active deliberation</div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>Should clinics adopt AI triage?</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#3fa977' }}>$3.40</div>
            <div style={{ fontSize: 9, color: '#6b6b7a' }}>earned · session 4</div>
          </div>
        </div>
        {/* AI facilitator pill */}
        <div style={{
          background: '#ece9ff', borderRadius: 10, padding: '8px 12px',
          fontSize: 11, color: '#3d2fd0', marginBottom: 14,
          display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <span style={{ width: 16, height: 16, borderRadius: 999, background: '#5b4cf5', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 9 }}>✦</span>
          <span>Facilitator: <em>Maya raised concerns about elderly patients. Anyone want to build on that?</em></span>
        </div>
        {msg('Maya', '#e85a4d', 'I worry the AI won\'t catch nuance with older patients who underreport symptoms.', 12)}
        {msg('Jordan', '#3fa977', 'Could AI be the first pass and a nurse always reviews flagged cases?', 8)}
        {msg('You', '#5b4cf5', 'Agree, and patients should be told an AI is involved. Consent matters.', 5, true)}
      </div>
    </BrowserChrome>
  );
};

window.DashboardMock = DashboardMock;
window.DeliberationMock = DeliberationMock;
window.BrowserChrome = BrowserChrome;
