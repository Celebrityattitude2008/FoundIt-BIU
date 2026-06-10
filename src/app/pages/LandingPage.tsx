import { useNavigate } from 'react-router';
import { useTheme } from '@/contexts/ThemeContext';
import { PINK, CYAN, GREEN, YELLOW, FONT, glassCard } from '../components/shared';
import {
  Search, Frown, Target, MessageCircle, Bell, ShieldCheck,
  Users, Clock, CheckCircle, ArrowRight, Moon, Sun,
  CreditCard, Key, Zap, Smartphone, Lock, Star, Trophy
} from 'lucide-react';

const FEATURES = [
  { icon: <Frown size={22} color={PINK} />, title: 'Report Lost Items', desc: 'Post a description, photo and location — your hostel-mates see it instantly.' },
  { icon: <Target size={22} color={CYAN} />, title: 'Report Found Items', desc: 'Found something? Report it so the owner can claim it safely.' },
  { icon: <MessageCircle size={22} color={GREEN} />, title: 'Anonymous Chat', desc: 'Communicate with finders/owners privately, without revealing personal info.' },
  { icon: <Bell size={22} color={YELLOW} />, title: 'Real-time Alerts', desc: 'Instant notifications when a matching item is posted in your hostel.' },
  { icon: <Users size={22} color={PINK} />, title: 'Hostel Group Chats', desc: 'Boys and Girls hostel group chats to spread the word fast.' },
  { icon: <ShieldCheck size={22} color={CYAN} />, title: 'Admin Verified Posts', desc: 'Every report is reviewed before going live to keep things safe.' },
];

const CATEGORIES = [
  { icon: <CreditCard size={16} />, label: 'ID Card' },
  { icon: <Key size={16} />, label: 'Keys' },
  { icon: <Zap size={16} />, label: 'Charger' },
  { icon: <Smartphone size={16} />, label: 'Phone' },
];

const STEPS = [
  { step: '1', title: 'Sign Up', desc: 'Create your account with email or Google' },
  { step: '2', title: 'Set Your Hostel', desc: 'Tell us which hostel and room you\'re in' },
  { step: '3', title: 'Report or Search', desc: 'Post what you lost or browse found items' },
  { step: '4', title: 'Connect & Retrieve', desc: 'Chat anonymously and get your item back!' },
];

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
        <Section style={{ paddingTop: 72, paddingBottom: 80, textAlign: 'center' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 7,
            padding: '6px 16px', borderRadius: 20, marginBottom: 24,
            background: `${PINK}14`, border: `1px solid ${PINK}30`,
          }}>
            <Star size={13} color={PINK} />
            <span style={{ color: PINK, fontSize: 12, fontWeight: 700, letterSpacing: 0.5 }}>
              Built for Benson Idahosa University
            </span>
          </div>

          <h1 style={{
            color: theme.text, fontSize: 'clamp(32px, 7vw, 58px)',
            fontWeight: 900, margin: '0 0 18px', lineHeight: 1.1, letterSpacing: -1.5,
          }}>
            Lost something on campus?<br />
            <span style={{ color: PINK }}>FoundIt</span> has you covered.
          </h1>

          <p style={{
            color: theme.subtext, fontSize: 'clamp(15px, 2.5vw, 18px)',
            margin: '0 0 36px', lineHeight: 1.6, maxWidth: 520, marginLeft: 'auto', marginRight: 'auto',
          }}>
            The smartest lost & found platform for BIU students. Report, search, chat anonymously — and get your stuff back.
          </p>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 48 }}>
            <button onClick={() => nav('/auth')} style={{
              padding: '15px 32px', borderRadius: 16,
              background: `linear-gradient(135deg, ${PINK}, #e0304a)`,
              border: 'none', color: 'white', fontWeight: 800, fontSize: 16,
              cursor: 'pointer', fontFamily: FONT,
              boxShadow: `0 6px 28px rgba(255,77,109,0.4)`,
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              Get Started Free <ArrowRight size={18} />
            </button>
            <button onClick={() => nav('/auth')} style={{
              padding: '15px 32px', borderRadius: 16,
              background: theme.card, border: `1.5px solid ${theme.cardBorder}`,
              color: theme.text, fontWeight: 700, fontSize: 16,
              cursor: 'pointer', fontFamily: FONT,
            }}>
              Sign In
            </button>
          </div>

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
