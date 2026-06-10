import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { collection, addDoc, serverTimestamp, Timestamp, doc, getDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { PINK, CYAN, FONT, glassCard } from '../components/shared';
import AppHeader from '../components/AppHeader';
import BottomNav from '../components/BottomNav';

const CATEGORIES = [
  'ID Card', 'Keys', 'Charger', 'Phone', 'Wallet', 'Clothes',
  'Laptop', 'Bag', 'Earphones', 'Books', 'Water Bottle', 'Glasses', 'Other',
];

const CATEGORY_ICONS: Record<string, string> = {
  'ID Card': '🪪', 'Keys': '🔑', 'Charger': '🔌', 'Phone': '📱',
  'Wallet': '👜', 'Clothes': '👕', 'Laptop': '💻', 'Bag': '🎒',
  'Earphones': '🎧', 'Books': '📚', 'Water Bottle': '🍶', 'Glasses': '👓', 'Other': '📦',
};

export default function ReportPage() {
  const [params] = useSearchParams();
  const { user, profile } = useAuth();
  const { theme } = useTheme();
  const nav = useNavigate();
  const [type, setType] = useState<'lost' | 'found'>(params.get('type') as any || 'lost');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoURL, setPhotoURL] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const inputStyle = {
    width: '100%', padding: '14px 16px', borderRadius: 14,
    background: theme.inputBg, border: `1.5px solid ${theme.inputBorder}`,
    color: theme.text, fontSize: 15, fontFamily: FONT,
    outline: 'none', boxSizing: 'border-box' as const,
  };
  const labelStyle = {
    display: 'block' as const, color: theme.subtext, fontSize: 12,
    fontWeight: 700, marginBottom: 6, letterSpacing: 0.5, textTransform: 'uppercase' as const,
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setPhoto(f);
      setPhotoURL(URL.createObjectURL(f));
    }
  };

  const handleSubmit = async () => {
    if (!user || !profile) return;
    if (!category || !description) { setError('Please fill category and description.'); return; }
    setSaving(true);
    setError('');
    try {
      let imgUrl = '';
      if (photo) {
        const r = ref(storage, `items/${user.uid}/${Date.now()}_${photo.name}`);
        await uploadBytes(r, photo);
        imgUrl = await getDownloadURL(r);
      }
      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + 30);
      await addDoc(collection(db, 'items'), {
        type, category, description,
        location: location || profile.hostel,
        hostel: profile.hostel,
        campus: 'BIU Main',
        userId: user.uid,
        userName: profile.name,
        userMatric: profile.matric,
        photos: imgUrl ? [imgUrl] : [],
        status: 'pending',
        createdAt: serverTimestamp(),
        expiresAt: Timestamp.fromDate(expiresAt),
        matchedWith: null,
      });
      nav('/');
    } catch (e: any) {
      setError(e.message || 'Failed to post. Try again.');
    } finally {
      setSaving(false);
    }
  };

  const color = type === 'lost' ? PINK : CYAN;

  return (
    <div style={{ minHeight: '100vh', background: theme.bg, fontFamily: FONT, paddingBottom: 90 }}>
      <AppHeader title="Report Item" back />

      <div style={{ maxWidth: 480, margin: '0 auto', padding: '20px 16px' }}>
        <div style={{ display: 'flex', gap: 10, marginBottom: 24 }}>
          {(['lost', 'found'] as const).map(t => (
            <button key={t} onClick={() => setType(t)} style={{
              flex: 1, padding: '13px', borderRadius: 14, cursor: 'pointer',
              border: `2px solid ${type === t ? (t === 'lost' ? PINK : CYAN) : theme.cardBorder}`,
              background: type === t ? `${t === 'lost' ? PINK : CYAN}15` : theme.card,
              color: type === t ? (t === 'lost' ? PINK : CYAN) : theme.subtext,
              fontWeight: 800, fontSize: 14, fontFamily: FONT, transition: 'all 0.2s',
            }}>
              {t === 'lost' ? '😟 I Lost Something' : '🎯 I Found Something'}
            </button>
          ))}
        </div>

        <div style={{ ...glassCard(theme), padding: '24px', display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div>
            <label style={labelStyle}>Category</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
              {CATEGORIES.map(c => (
                <button key={c} onClick={() => setCategory(c)} style={{
                  padding: '10px 4px', borderRadius: 12, cursor: 'pointer',
                  border: `1.5px solid ${category === c ? color : theme.cardBorder}`,
                  background: category === c ? `${color}15` : theme.card,
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                  transition: 'all 0.15s',
                }}>
                  <span style={{ fontSize: 20 }}>{CATEGORY_ICONS[c]}</span>
                  <span style={{ color: category === c ? color : theme.dimtext, fontSize: 9, fontWeight: 700, textAlign: 'center' }}>
                    {c}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label style={labelStyle}>Description</label>
            <textarea style={{ ...inputStyle, minHeight: 90, resize: 'vertical' } as any}
              placeholder={type === 'lost'
                ? "e.g. Black Oraimo charger with white tip, lost near the study hall..."
                : "e.g. Found a blue ID card near the cafeteria..."}
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
          </div>

          <div>
            <label style={labelStyle}>Where was it {type === 'lost' ? 'last seen' : 'found'}?</label>
            <input style={inputStyle}
              placeholder={`e.g. Library, Block A corridor... (defaults to ${profile?.hostel})`}
              value={location}
              onChange={e => setLocation(e.target.value)}
            />
          </div>

          <div>
            <label style={labelStyle}>Add Photo (optional)</label>
            <label style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '14px 16px', borderRadius: 14, cursor: 'pointer',
              background: theme.inputBg, border: `1.5px dashed ${theme.inputBorder}`,
            }}>
              <span style={{ fontSize: 24 }}>{photoURL ? '✅' : '📷'}</span>
              <span style={{ color: theme.subtext, fontSize: 13 }}>
                {photoURL ? 'Photo selected' : 'Tap to add a photo'}
              </span>
              <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handlePhotoChange} />
            </label>
            {photoURL && (
              <img src={photoURL} style={{ width: '100%', borderRadius: 14, marginTop: 8, maxHeight: 200, objectFit: 'cover' }} />
            )}
          </div>

          {error && (
            <div style={{ color: PINK, fontSize: 13, padding: '10px 14px', background: 'rgba(255,77,109,0.1)', borderRadius: 10 }}>
              {error}
            </div>
          )}

          <button onClick={handleSubmit} disabled={saving} style={{
            width: '100%', padding: '15px', borderRadius: 16,
            background: saving ? theme.card : `linear-gradient(135deg, ${color}, ${color}cc)`,
            border: 'none', color: 'white', fontWeight: 800, fontSize: 15, fontFamily: FONT,
            cursor: saving ? 'not-allowed' : 'pointer',
            boxShadow: saving ? 'none' : `0 4px 20px ${color}44`,
            transition: 'all 0.2s',
          }}>
            {saving ? 'Posting...' : `Post ${type === 'lost' ? 'Lost' : 'Found'} Report 🚀`}
          </button>

          <p style={{ color: theme.dimtext, fontSize: 11, textAlign: 'center', margin: 0 }}>
            Your post will be reviewed by admin before going live.
          </p>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
