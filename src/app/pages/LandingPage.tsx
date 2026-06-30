import { useNavigate } from 'react-router';
import { useTheme } from '@/contexts/ThemeContext';
import { PINK, CYAN, GREEN, YELLOW, FONT, glassCard } from '../components/shared';
import { useEffect, useRef } from 'react';
import {
  Search, Frown, Target, MessageCircle, Bell, ShieldCheck,
  Users, CheckCircle, ArrowRight, Moon, Sun,
  CreditCard, Key, Zap, Smartphone, Star, Trophy
} from 'lucide-react';

const FEATURES = [
  { icon: <Frown size={22} color={PINK} />, title: 'Report Lost Items', desc: 'Post a description, photo and location — your hostel-mates see it instantly.' },
  { icon: <Target size={22} color={CYAN} />, title: 'Report Found Items', desc: 'Found something? Report it so the owner can claim it safely.' },
  { icon: <MessageCircle size={22} color={GREEN} />, title: 'Anonymous Chat', desc: 'Communicate with finders/owners privately, without revealing personal info.' },
  { icon: <Bell size={22} color={YELLOW} />, title: 'Real-time Alerts', desc: 'Instant notifications when a matching item is posted in your hostel.' },
  { icon: <Users size={22} color={PINK} />, title: 'Hostel Group Chats', desc: 'Boys and Girls hostel group chats to spread the word fast.' },
  { icon: <ShieldCheck size={22} color={CYAN} />, title: 'Admin Verified Posts', desc: 'Every report is reviewed before going live to keep things safe.' },
];

const STEPS = [
  { step: '1', title: 'Sign Up', desc: 'Create your account with email or Google' },
  { step: '2', title: 'Set Your Hostel', desc: 'Tell us which hostel and room you\'re in' },
  { step: '3', title: 'Report or Search', desc: 'Post what you lost or browse found items' },
  { step: '4', title: 'Connect & Retrieve', desc: 'Chat anonymously and get your item back!' },
];

const FLOATING_ITEMS = [
  { icon: <CreditCard size={18} color={PINK} />, label: 'ID Card Found', color: PINK, delay: 0 },
  { icon: <Key size={18} color={CYAN} />, label: 'Keys Returned', color: CYAN, delay: 0.6 },
  { icon: <Zap size={18} color={YELLOW} />, label: 'Charger Lost', color: YELLOW, delay: 1.2 },
  { icon: <Smartphone size={18} color={GREEN} />, label: 'Phone Claimed', color: GREEN, delay: 1.8 },
];

function Hero3D({ isDark, theme }: { isDark: boolean; theme: any }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let t = 0;
    const W = canvas.width;
    const H = canvas.height;

    const particles: { x: number; y: number; vx: number; vy: number; r: number; alpha: number; color: string }[] = [];
    const COLORS = [PINK, CYAN, GREEN, YELLOW];
    for (let i = 0; i < 38; i++) {
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 2.5 + 1,
        alpha: Math.random() * 0.5 + 0.2,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      t += 0.012;

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color + Math.floor(p.alpha * 255).toString(16).padStart(2, '0');
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[j].x - p.x;
          const dy = particles[j].y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 90) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            const alpha = (1 - dist / 90) * 0.18;
            ctx.strokeStyle = PINK + Math.floor(alpha * 255).toString(16).padStart(2, '0');
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      });

      const cx = W / 2;
      const cy = H / 2;
      const rx = 110;
      const ry = 28;

      ctx.save();
      ctx.translate(cx, cy);

      const orbitItems = [
        { color: PINK, angle: t },
        { color: CYAN, angle: t + Math.PI * 0.66 },
        { color: YELLOW, angle: t + Math.PI * 1.33 },
      ];

      orbitItems.forEach(({ color, angle }) => {
        const bx = Math.cos(angle) * rx;
        const by = Math.sin(angle) * ry;
        const scale = 0.7 + 0.3 * ((by / ry + 1) / 2);

        ctx.beginPath();
        ctx.arc(bx, by - 6, 6 * scale, 0, Math.PI * 2);
        ctx.fillStyle = color + 'cc';
        ctx.shadowColor = color;
        ctx.shadowBlur = 12 * scale;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      ctx.restore();

      const bobY = Math.sin(t * 0.9) * 7;
      const tiltX = Math.sin(t * 0.5) * 0.04;
      const tiltY = Math.cos(t * 0.7) * 0.03;

      ctx.save();
      ctx.translate(cx, cy + bobY - 10);

      const pw = 72, ph = 120, pr = 12;
      ctx.transform(1, tiltY, tiltX, 1, 0, 0);

      const shadow = ctx.createRadialGradient(0, ph / 2 + 16, 4, 0, ph / 2 + 16, 48);
      shadow.addColorStop(0, 'rgba(255,77,109,0.22)');
      shadow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.beginPath();
      ctx.ellipse(0, ph / 2 + 16, 36, 12, 0, 0, Math.PI * 2);
      ctx.fillStyle = shadow;
      ctx.fill();

      const grad = ctx.createLinearGradient(-pw / 2, -ph / 2, pw / 2, ph / 2);
      if (isDark) {
        grad.addColorStop(0, '#2a1a2e');
        grad.addColorStop(1, '#1a0e22');
      } else {
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(1, '#f0f0f5');
      }

      ctx.beginPath();
      ctx.roundRect(-pw / 2, -ph / 2, pw, ph, pr);
      ctx.fillStyle = grad;
      ctx.shadowColor = 'rgba(255,77,109,0.28)';
      ctx.shadowBlur = 24;
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.beginPath();
      ctx.roundRect(-pw / 2, -ph / 2, pw, ph, pr);
      ctx.strokeStyle = isDark ? 'rgba(255,77,109,0.4)' : 'rgba(255,77,109,0.25)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.roundRect(-pw / 2 + 4, -ph / 2 + 4, pw - 8, ph - 8, pr - 2);
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, -ph / 2 + 10, 5, 0, Math.PI * 2);
      ctx.fillStyle = isDark ? '#3a2a3e' : '#e0e0e8';
      ctx.fill();

      ctx.fillStyle = PINK;
      ctx.font = 'bold 9px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('FoundIt', 0, -20);

      ctx.fillStyle = isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.35)';
      ctx.font = '7px sans-serif';
      ctx.fillText('Lost & Found', 0, -8);

      ctx.beginPath();
      ctx.roundRect(-pw / 2 + 8, 2, pw - 16, 32, 6);
      ctx.fillStyle = isDark ? 'rgba(255,77,109,0.15)' : 'rgba(255,77,109,0.1)';
      ctx.fill();

      ctx.fillStyle = PINK;
      ctx.font = '7px sans-serif';
      ctx.fillText('🔍 ID Card found!', 0, 18);
      ctx.fillStyle = isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.3)';
      ctx.font = '6px sans-serif';
      ctx.fillText('Peace Hostel • 2m ago', 0, 28);

      ctx.beginPath();
      ctx.roundRect(-pw / 2 + 8, 40, pw - 16, 24, 6);
      ctx.fillStyle = isDark ? 'rgba(0,245,255,0.12)' : 'rgba(0,245,255,0.1)';
      ctx.fill();
      ctx.fillStyle = CYAN;
      ctx.font = '7px sans-serif';
      ctx.fillText('✓ Keys returned', 0, 53);

      ctx.restore();

      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      width={340}
      height={280}
      style={{ display: 'block', margin: '0 auto', maxWidth: '100%' }}
    />
  );
}

export default function LandingPage() {
  const { theme, isDark, toggleTheme } = useTheme();
  const nav = useNavigate();

  const Section = ({ children, style = {} }: { children: React.ReactNode; style?: any }) => (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '0 20px', ...style }}>{children}</div>
  );

  return (
    <div style={{ minHeight: '100vh', background: theme.bg, fontFamily: FONT, overflowX: 'hidden' }}>

      {/* Nav */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: theme.headerBg, borderBottom: `1px solid ${theme.headerBorder}`,
        backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
        padding: '14px 20px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 12,
            background: `linear-gradient(135deg, ${PINK}, #c0392b)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 2px 12px rgba(255,77,109,0.4)`,
          }}>
            <Search size={18} color="white" />
          </div>
          <span style={{ color: theme.text, fontWeight: 900, fontSize: 18, letterSpacing: -0.4 }}>
            Found<span style={{ color: PINK }}>It</span> BIU
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button onClick={toggleTheme} style={{
            background: theme.card, border: `1px solid ${theme.cardBorder}`,
            borderRadius: 10, padding: '7px 9px', cursor: 'pointer',
            display: 'flex', color: theme.text,
          }}>
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button onClick={() => nav('/auth')} style={{
            padding: '8px 18px', borderRadius: 12,
            background: `linear-gradient(135deg, ${PINK}, #e0304a)`,
            border: 'none', color: 'white', fontWeight: 700, fontSize: 13,
            cursor: 'pointer', fontFamily: FONT,
          }}>
            Sign In
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        {isDark && (
          <>
            <div style={{ position: 'absolute', top: -120, left: -120, width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,77,109,0.14) 0%, transparent 70%)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', top: -80, right: -80, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,245,255,0.09) 0%, transparent 70%)', pointerEvents: 'none' }} />
          </>
        )}
        <Section style={{ paddingTop: 56, paddingBottom: 64, textAlign: 'center' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 7,
            padding: '6px 16px', borderRadius: 20, marginBottom: 20,
            background: `${PINK}14`, border: `1px solid ${PINK}30`,
          }}>
            <Star size={13} color={PINK} />
            <span style={{ color: PINK, fontSize: 12, fontWeight: 700, letterSpacing: 0.5 }}>
              Built for Benson Idahosa University
            </span>
          </div>

          <h1 style={{
            color: theme.text, fontSize: 'clamp(30px, 7vw, 54px)',
            fontWeight: 900, margin: '0 0 16px', lineHeight: 1.1, letterSpacing: -1.5,
          }}>
            Lost something on campus?<br />
            <span style={{ color: PINK }}>FoundIt</span> has you covered.
          </h1>

          <p style={{
            color: theme.subtext, fontSize: 'clamp(14px, 2.5vw, 17px)',
            margin: '0 0 28px', lineHeight: 1.6, maxWidth: 520, marginLeft: 'auto', marginRight: 'auto',
          }}>
            The smartest lost & found platform for BIU students. Report, search, chat anonymously — and get your stuff back.
          </p>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 40 }}>
            <button onClick={() => nav('/auth')} style={{
              padding: '14px 30px', borderRadius: 16,
              background: `linear-gradient(135deg, ${PINK}, #e0304a)`,
              border: 'none', color: 'white', fontWeight: 800, fontSize: 15,
              cursor: 'pointer', fontFamily: FONT,
              boxShadow: `0 6px 28px rgba(255,77,109,0.4)`,
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              Get Started Free <ArrowRight size={18} />
            </button>
            <button onClick={() => nav('/auth')} style={{
              padding: '14px 30px', borderRadius: 16,
              background: theme.card, border: `1.5px solid ${theme.cardBorder}`,
              color: theme.text, fontWeight: 700, fontSize: 15,
              cursor: 'pointer', fontFamily: FONT,
            }}>
              Sign In
            </button>
          </div>

          {/* 3D Animation */}
          <div style={{ position: 'relative', marginBottom: 36 }}>
            <Hero3D isDark={isDark} theme={theme} />

            {/* Floating notification cards */}
            {FLOATING_ITEMS.map((item, i) => (
              <div
                key={item.label}
                style={{
                  position: 'absolute',
                  ...([
                    { top: '10%', left: '2%' },
                    { top: '10%', right: '2%' },
                    { bottom: '12%', left: '2%' },
                    { bottom: '12%', right: '2%' },
                  ][i]),
                  display: 'flex', alignItems: 'center', gap: 7,
                  padding: '8px 12px', borderRadius: 12,
                  background: isDark ? 'rgba(30,18,40,0.85)' : 'rgba(255,255,255,0.9)',
                  border: `1px solid ${item.color}33`,
                  backdropFilter: 'blur(12px)',
                  boxShadow: `0 4px 20px rgba(0,0,0,0.15)`,
                  animation: `floatCard 3s ease-in-out ${item.delay}s infinite`,
                  pointerEvents: 'none',
                  whiteSpace: 'nowrap',
                }}>
                <div style={{
                  width: 28, height: 28, borderRadius: 8,
                  background: `${item.color}20`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {item.icon}
                </div>
                <span style={{ color: theme.text, fontSize: 11, fontWeight: 700 }}>{item.label}</span>
                <CheckCircle size={12} color={item.color} />
              </div>
            ))}
          </div>

          <style>{`
            @keyframes floatCard {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-8px); }
            }
          `}</style>

          {/* Stats strip */}
          <div style={{ display: 'flex', gap: 40, justifyContent: 'center', flexWrap: 'wrap' }}>
            {[
              { value: '100%', label: 'Free for BIU students' },
              { value: '30s', label: 'To report a lost item' },
              { value: '24/7', label: 'Real-time alerts' },
            ].map(s => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <div style={{ color: PINK, fontSize: 24, fontWeight: 900 }}>{s.value}</div>
                <div style={{ color: theme.dimtext, fontSize: 12 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* Category pills */}
      <div style={{ background: `${PINK}08`, borderTop: `1px solid ${theme.cardBorder}`, borderBottom: `1px solid ${theme.cardBorder}`, padding: '14px 0' }}>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', padding: '0 20px' }}>
          {['ID Card', 'Keys', 'Charger', 'Phone', 'Wallet', 'Laptop', 'Bag', 'Books', 'Earphones', 'Clothes'].map(c => (
            <span key={c} style={{
              padding: '5px 14px', borderRadius: 20,
              background: theme.card, border: `1px solid ${theme.cardBorder}`,
              color: theme.subtext, fontSize: 12, fontWeight: 600,
            }}>
              {c}
            </span>
          ))}
        </div>
      </div>

      {/* Features */}
      <Section style={{ paddingTop: 72, paddingBottom: 60 }}>
        <div style={{ textAlign: 'center', marginBottom: 44 }}>
          <h2 style={{ color: theme.text, fontSize: 30, fontWeight: 900, margin: '0 0 10px', letterSpacing: -0.6 }}>
            Everything you need to reunite with your stuff
          </h2>
          <p style={{ color: theme.subtext, fontSize: 15, margin: 0 }}>
            Built from the ground up for BIU's campus life.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
          {FEATURES.map(f => (
            <div key={f.title} style={{ ...glassCard(theme), padding: '20px' }}>
              <div style={{ marginBottom: 12 }}>{f.icon}</div>
              <div style={{ color: theme.text, fontSize: 14, fontWeight: 800, marginBottom: 5 }}>{f.title}</div>
              <div style={{ color: theme.subtext, fontSize: 12, lineHeight: 1.55 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* How it works */}
      <div style={{ background: `${CYAN}07`, borderTop: `1px solid ${theme.cardBorder}`, borderBottom: `1px solid ${theme.cardBorder}` }}>
        <Section style={{ paddingTop: 60, paddingBottom: 60 }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <h2 style={{ color: theme.text, fontSize: 28, fontWeight: 900, margin: '0 0 8px', letterSpacing: -0.5 }}>
              How it works
            </h2>
            <p style={{ color: theme.subtext, fontSize: 14, margin: 0 }}>From sign-up to reunion in under 5 minutes</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 20 }}>
            {STEPS.map(s => (
              <div key={s.step} style={{ textAlign: 'center' }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 16, margin: '0 auto 14px',
                  background: `linear-gradient(135deg, ${PINK}, #e0304a)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', fontSize: 20, fontWeight: 900,
                  boxShadow: `0 4px 16px rgba(255,77,109,0.3)`,
                }}>
                  {s.step}
                </div>
                <div style={{ color: theme.text, fontSize: 14, fontWeight: 800, marginBottom: 5 }}>{s.title}</div>
                <div style={{ color: theme.subtext, fontSize: 12, lineHeight: 1.5 }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* CTA */}
      <Section style={{ paddingTop: 72, paddingBottom: 72, textAlign: 'center' }}>
        <div style={{ ...glassCard(theme), padding: '48px 32px' }}>
          <Trophy size={40} color={YELLOW} style={{ margin: '0 auto 16px' }} />
          <h2 style={{ color: theme.text, fontSize: 26, fontWeight: 900, margin: '0 0 10px', letterSpacing: -0.5 }}>
            Ready to find what you lost?
          </h2>
          <p style={{ color: theme.subtext, fontSize: 14, margin: '0 0 28px' }}>
            Join BIU students already using FoundIt. It's completely free — always.
          </p>
          <button onClick={() => nav('/auth')} style={{
            padding: '15px 40px', borderRadius: 16,
            background: `linear-gradient(135deg, ${PINK}, #e0304a)`,
            border: 'none', color: 'white', fontWeight: 800, fontSize: 16,
            cursor: 'pointer', fontFamily: FONT,
            boxShadow: `0 6px 28px rgba(255,77,109,0.4)`,
            display: 'inline-flex', alignItems: 'center', gap: 8,
          }}>
            Create Free Account <ArrowRight size={18} />
          </button>
        </div>
      </Section>

      {/* Footer */}
      <footer style={{
        borderTop: `1px solid ${theme.cardBorder}`,
        padding: '24px 20px', textAlign: 'center',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 12 }}>
          <div style={{
            width: 28, height: 28, borderRadius: 9,
            background: `linear-gradient(135deg, ${PINK}, #c0392b)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Search size={13} color="white" />
          </div>
          <span style={{ color: theme.text, fontWeight: 800, fontSize: 14 }}>
            Found<span style={{ color: PINK }}>It</span> BIU
          </span>
        </div>
        <p style={{ color: theme.dimtext, fontSize: 12, margin: '0 0 10px' }}>
          Built exclusively for Benson Idahosa University students.
        </p>
        <div style={{ display: 'flex', gap: 20, justifyContent: 'center' }}>
          <button onClick={() => nav('/terms')} style={{
            background: 'none', border: 'none', color: theme.subtext,
            fontSize: 12, cursor: 'pointer', fontFamily: FONT, textDecoration: 'underline',
          }}>
            Terms & Conditions
          </button>
          <button onClick={() => nav('/auth')} style={{
            background: 'none', border: 'none', color: theme.subtext,
            fontSize: 12, cursor: 'pointer', fontFamily: FONT,
          }}>
            Sign In / Sign Up
          </button>
        </div>
        <p style={{ color: theme.dimtext, fontSize: 11, margin: '14px 0 0' }}>
          © {new Date().getFullYear()} FoundIt BIU. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
