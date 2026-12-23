// Two swarm components:
// (1) BackgroundSwarm — full-page fixed canvas; convergence driven by scroll progress.
//     Dots gently react to mouse. Sits behind everything at low opacity so sections sit on top.
// (2) HeroSwarm — original boxed swarm used in the hero (kept for the live card).

const PALETTE = ['#5b4cf5', '#e85a4d', '#f5b945', '#3fa977', '#b14ee0', '#0e0e1a'];

const BackgroundSwarm = ({ count = 110 }) => {
  const canvasRef = React.useRef(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = window.innerWidth, H = window.innerHeight;

    const resize = () => {
      W = window.innerWidth; H = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener('resize', resize);

    // Per-dot scattered home positions and per-dot ring slot — relative to viewport.
    const dots = Array.from({ length: count }, (_, i) => {
      const ang = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.15;
      return {
        // scattered position (relative to viewport)
        sx: Math.random(),
        sy: Math.random(),
        // current draw position
        x: 0, y: 0,
        // wander velocity
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        ang,
        slotR: 0.22 + Math.random() * 0.04, // ring radius as fraction of min(W,H)
        r: 1.6 + Math.random() * 2.4,
        color: PALETTE[i % PALETTE.length],
        baseAlpha: 0.45 + Math.random() * 0.35,
      };
    });

    let scrollT = 0; // 0..1
    const updateScroll = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      scrollT = docH > 0 ? Math.max(0, Math.min(1, window.scrollY / docH)) : 0;
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });

    const mouse = { x: -9999, y: -9999, active: false };
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX; mouse.y = e.clientY; mouse.active = true;
    });
    window.addEventListener('mouseleave', () => { mouse.active = false; });

    // The swarm fades out as the FAQ approaches and is gone by the time the FAQ enters
    // the viewport, so it never runs over the text there or in the closing CTA below it.
    const closingFade = () => {
      const faq = document.getElementById('faq');
      if (!faq) return 1;
      const gap = faq.getBoundingClientRect().top - H; // px until the FAQ enters the viewport
      return Math.max(0, Math.min(1, gap / (H * 0.25)));
    };

    let raf;
    const tick = () => {
      const fade = closingFade();
      canvas.style.opacity = fade;
      if (fade === 0) {
        raf = requestAnimationFrame(tick);
        return;
      }

      // Convergence curve: 0 at top, ramps to 1 by ~85% scroll.
      const conv = Math.max(0, Math.min(1, scrollT / 0.85));
      const eased = conv < 0.5 ? 2*conv*conv : 1 - Math.pow(-2*conv+2, 2)/2;

      // Center of consensus tracks slightly with scroll for a subtle drift.
      const cx = W * 0.5;
      const cy = H * (0.42 + eased * 0.08);
      const ringR = Math.min(W, H) * 0.28;

      ctx.clearRect(0, 0, W, H);

      // Draw connection web — density grows with consensus
      const maxDist = 80 + eased * 90;
      ctx.lineWidth = 0.6;
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const a = dots[i], b = dots[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx*dx + dy*dy);
          if (dist < maxDist) {
            const op = (1 - dist / maxDist) * (0.015 + eased * 0.06);
            ctx.strokeStyle = `rgba(91,76,245,${op.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Faint guide ring once mostly converged
      if (eased > 0.55) {
        ctx.strokeStyle = `rgba(91,76,245,${((eased - 0.55) * 0.45).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(cx, cy, ringR, 0, Math.PI * 2); ctx.stroke();
      }

      // Hero zone — fade dots away from the headline column (left half of viewport, top portion)
      // so text stays readable even with a fixed background.
      const heroFade = (px, py) => {
        if (scrollT > 0.05) return 1;
        const inLeft = px < W * 0.55;
        const inTop = py < H * 0.85;
        if (inLeft && inTop) {
          // fade more strongly closer to top-left
          const fx = Math.max(0, 1 - px / (W * 0.55));
          const fy = Math.max(0, 1 - py / (H * 0.85));
          return 1 - Math.min(0.8, (fx * fy) * 1.2);
        }
        return 1;
      };

      for (const d of dots) {
        // wander phase home
        d.vx += (Math.random() - 0.5) * 0.05;
        d.vy += (Math.random() - 0.5) * 0.05;
        d.vx *= 0.95; d.vy *= 0.95;
        d.sx += d.vx / W; d.sy += d.vy / H;
        if (d.sx < 0 || d.sx > 1) { d.vx *= -1; d.sx = Math.max(0, Math.min(1, d.sx)); }
        if (d.sy < 0 || d.sy > 1) { d.vy *= -1; d.sy = Math.max(0, Math.min(1, d.sy)); }

        const wanderX = d.sx * W;
        const wanderY = d.sy * H;
        const targetX = cx + Math.cos(d.ang) * ringR * d.slotR / 0.24;
        const targetY = cy + Math.sin(d.ang) * ringR * d.slotR / 0.24;

        let px = wanderX * (1 - eased) + targetX * eased;
        let py = wanderY * (1 - eased) + targetY * eased;

        if (mouse.active) {
          const mdx = px - mouse.x;
          const mdy = py - mouse.y;
          const mdist = Math.sqrt(mdx*mdx + mdy*mdy);
          const mr = 130;
          if (mdist < mr && mdist > 0.1) {
            const force = (1 - mdist / mr) * 28;
            px += (mdx / mdist) * force;
            py += (mdy / mdist) * force;
          }
        }

        d.x = px; d.y = py;

        ctx.fillStyle = d.color;
        // Much subtler — dots are background, not foreground
        ctx.globalAlpha = d.baseAlpha * (0.18 + eased * 0.22) * heroFade(d.x, d.y);
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r * 0.85 + eased * 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', updateScroll);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
};

// ============ Boxed hero swarm (kept) ============
const HeroSwarm = ({ width = 460, height = 340, count = 56 }) => {
  const canvasRef = React.useRef(null);
  React.useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr; canvas.height = height * dpr;
    canvas.style.width = width + 'px'; canvas.style.height = height + 'px';
    const ctx = canvas.getContext('2d'); ctx.scale(dpr, dpr);

    const cx = width / 2, cy = height / 2;
    const ringR = Math.min(width, height) * 0.32;
    const dots = Array.from({ length: count }, (_, i) => {
      const ang = (i / count) * Math.PI * 2;
      return {
        x: Math.random() * width, y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5,
        targetX: cx + Math.cos(ang) * ringR, targetY: cy + Math.sin(ang) * ringR,
        r: 2 + Math.random() * 3, color: PALETTE[i % PALETTE.length],
        alpha: 0.55 + Math.random() * 0.35,
      };
    });
    let raf, t = 0, last = performance.now();
    const tick = (now) => {
      const dt = Math.min(33, now - last); last = now; t += dt;
      const total = 3200 + 2800 + 1400 + 2800;
      const c = t % total;
      let conv = c < 3200 ? 0 : c < 6000 ? (c - 3200) / 2800 : c < 7400 ? 1 : 1 - (c - 7400) / 2800;
      conv = Math.max(0, Math.min(1, conv));
      const e = conv < 0.5 ? 2*conv*conv : 1 - Math.pow(-2*conv+2, 2)/2;
      ctx.clearRect(0, 0, width, height);
      if (e > 0.6) {
        ctx.strokeStyle = `rgba(91,76,245,${(e - 0.6) * 0.4})`;
        ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, ringR, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.lineWidth = 0.6;
      for (let i = 0; i < dots.length; i++) for (let j = i + 1; j < dots.length; j++) {
        const a = dots[i], b = dots[j];
        const dx = a.x - b.x, dy = a.y - b.y, dist = Math.sqrt(dx*dx + dy*dy);
        const md = 60 + e * 40;
        if (dist < md) {
          const op = (1 - dist / md) * (0.08 + e * 0.18);
          ctx.strokeStyle = `rgba(91,76,245,${op})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      for (const d of dots) {
        d.vx += (Math.random() - 0.5) * 0.04; d.vy += (Math.random() - 0.5) * 0.04;
        d.vx *= 0.96; d.vy *= 0.96;
        let wx = d.x + d.vx, wy = d.y + d.vy;
        if (wx < 10 || wx > width - 10) d.vx *= -1;
        if (wy < 10 || wy > height - 10) d.vy *= -1;
        wx = Math.max(10, Math.min(width - 10, wx)); wy = Math.max(10, Math.min(height - 10, wy));
        d.x = wx * (1 - e) + d.targetX * e; d.y = wy * (1 - e) + d.targetY * e;
        ctx.fillStyle = d.color; ctx.globalAlpha = d.alpha;
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r + e * 0.8, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [width, height, count]);
  return <canvas ref={canvasRef} style={{ display: 'block' }} />;
};

window.BackgroundSwarm = BackgroundSwarm;
window.HeroSwarm = HeroSwarm;
window.Swarm = HeroSwarm; // back-compat alias
