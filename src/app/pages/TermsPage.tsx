import { useNavigate } from 'react-router';
import { useTheme } from '@/contexts/ThemeContext';
import { PINK, FONT, glassCard } from '../components/shared';
import { Search, ArrowLeft, Shield, AlertTriangle, Lock, Users, CheckCircle } from 'lucide-react';

const SECTIONS = [
  {
    icon: <Shield size={18} />,
    title: '1. Acceptance of Terms',
    body: `By accessing or using FoundIt BIU ("the App"), you agree to be bound by these Terms and Conditions. If you do not agree, please do not use the App.\n\nFoundIt BIU is a campus lost-and-found platform available exclusively to students, staff, and authorised members of Benson Idahosa University (BIU).`,
  },
  {
    icon: <Users size={18} />,
    title: '2. Eligibility',
    body: `You must be a current student or staff member of Benson Idahosa University to create an account. By registering, you confirm that:\n\n• You are affiliated with BIU.\n• The information you provide (name, matric number, hostel) is accurate.\n• You are at least 16 years of age.\n\nAccounts found to be fraudulent or impersonating others will be permanently suspended.`,
  },
  {
    icon: <CheckCircle size={18} />,
    title: '3. Acceptable Use',
    body: `You agree to use FoundIt BIU only for its intended purpose — reporting and recovering lost or found items on campus. You must NOT:\n\n• Post false, misleading, or fabricated lost/found reports.\n• Use the platform for buying, selling, or trading items.\n• Harass, threaten, or abuse other users through the chat feature.\n• Post content that is offensive, discriminatory, or violates university policy.\n• Attempt to gain unauthorised access to the system or other users' data.\n\nViolations may result in immediate account suspension or permanent ban.`,
  },
  {
    icon: <Lock size={18} />,
    title: '4. Privacy & Data',
    body: `We take your privacy seriously:\n\n• Your name, matric number, hostel, and room are stored securely in Firebase Firestore.\n• Item chats are anonymous — your identity is not shown to other chatters.\n• We do not sell or share your personal data with third parties.\n• Photos you upload are stored in Firebase Storage and associated with your post.\n• You may request deletion of your account and data by contacting the admin.\n\nBy using the App you consent to the collection and processing of the above data.`,
  },
  {
    icon: <AlertTriangle size={18} />,
    title: '5. Content & Moderation',
    body: `All posts are subject to admin review before going live. The admin (pauladamu@gmail.com) has the authority to:\n\n• Approve, reject, or archive any post without prior notice.\n• Remove any message from group or item chats that violates these terms.\n• Suspend or permanently ban any account.\n\nReported items that remain unclaimed for 30 days are automatically archived.`,
  },
  {
    icon: <Shield size={18} />,
    title: '6. Limitation of Liability',
    body: `FoundIt BIU is provided "as is". We do not guarantee:\n\n• That a lost item will be returned.\n• That all posts are accurate or truthful.\n• Continuous, uninterrupted availability of the platform.\n\nFoundIt BIU and its administrators are not liable for any loss, theft, damage, or harm arising from the use of this platform. Transactions and exchanges between users are at the sole risk of the parties involved.`,
  },
  {
    icon: <Lock size={18} />,
    title: '7. Intellectual Property',
    body: `The FoundIt BIU name, logo, design, and codebase are proprietary. You may not copy, reproduce, or distribute any part of the platform without written permission.\n\nBy posting content (descriptions, photos), you grant FoundIt BIU a non-exclusive, royalty-free licence to display that content within the App for the purposes of the lost & found service.`,
  },
  {
    icon: <CheckCircle size={18} />,
    title: '8. Changes to Terms',
    body: `We may update these Terms at any time. Continued use of the App after changes constitutes acceptance of the revised Terms. Significant changes will be communicated via in-app notification.`,
  },
  {
    icon: <Users size={18} />,
    title: '9. Contact',
    body: `For questions, concerns, or account deletion requests, contact the platform administrator:\n\nEmail: pauladamu@gmail.com\nCampus: Benson Idahosa University, Benin City, Edo State, Nigeria.`,
  },
];

export default function TermsPage() {
  const { theme } = useTheme();
  const nav = useNavigate();

  return (
    <div style={{ minHeight: '100vh', background: theme.bg, fontFamily: FONT }}>
      {/* Header */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: theme.headerBg, borderBottom: `1px solid ${theme.headerBorder}`,
        backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
        padding: '14px 20px',
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <button onClick={() => nav(-1)} style={{
          background: theme.card, border: `1px solid ${theme.cardBorder}`,
          borderRadius: 10, padding: '7px 9px', cursor: 'pointer',
          display: 'flex', alignItems: 'center', color: theme.text,
        }}>
          <ArrowLeft size={18} />
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 10,
            background: `linear-gradient(135deg, ${PINK}, #c0392b)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Search size={15} color="white" />
          </div>
          <span style={{ color: theme.text, fontWeight: 900, fontSize: 16 }}>
            Found<span style={{ color: PINK }}>It</span> BIU — Terms
          </span>
        </div>
      </header>

      <div style={{ maxWidth: 640, margin: '0 auto', padding: '32px 20px 60px' }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 18, margin: '0 auto 16px',
            background: `${PINK}18`, border: `1.5px solid ${PINK}30`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Shield size={26} color={PINK} />
          </div>
          <h1 style={{ color: theme.text, fontSize: 26, fontWeight: 900, margin: '0 0 8px', letterSpacing: -0.5 }}>
            Terms & Conditions
          </h1>
          <p style={{ color: theme.subtext, fontSize: 13, margin: 0 }}>
            Last updated: June 2026 · Benson Idahosa University
          </p>
        </div>

        <div style={{ ...glassCard(theme), padding: '18px 20px', marginBottom: 24, borderLeft: `3px solid ${PINK}` }}>
          <p style={{ color: theme.subtext, fontSize: 13, margin: 0, lineHeight: 1.65 }}>
            Please read these Terms and Conditions carefully before using FoundIt BIU. By creating an account or using any feature of the platform, you agree to be bound by these terms.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {SECTIONS.map(sec => (
            <div key={sec.title} style={{ ...glassCard(theme), padding: '20px 22px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 12, color: PINK }}>
                {sec.icon}
                <h3 style={{ color: theme.text, fontSize: 14, fontWeight: 800, margin: 0 }}>{sec.title}</h3>
              </div>
              <div style={{ color: theme.subtext, fontSize: 13, lineHeight: 1.7, whiteSpace: 'pre-line' }}>
                {sec.body}
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 36 }}>
          <button onClick={() => nav('/auth')} style={{
            padding: '13px 32px', borderRadius: 14,
            background: `linear-gradient(135deg, ${PINK}, #e0304a)`,
            border: 'none', color: 'white', fontWeight: 800, fontSize: 14,
            cursor: 'pointer', fontFamily: FONT,
            boxShadow: `0 4px 20px rgba(255,77,109,0.35)`,
          }}>
            I Agree — Sign Up Now
          </button>
          <p style={{ color: theme.dimtext, fontSize: 11, margin: '12px 0 0' }}>
            By signing up you confirm you have read and accepted these terms.
          </p>
        </div>
      </div>
    </div>
  );
}
