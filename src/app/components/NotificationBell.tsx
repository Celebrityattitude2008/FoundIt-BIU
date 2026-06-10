import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { PINK } from './shared';
import { Bell } from 'lucide-react';

export default function NotificationBell() {
  const { user } = useAuth();
  const { theme } = useTheme();
  const nav = useNavigate();
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    if (!user) return;
    const q = query(
      collection(db, 'notifications', user.uid, 'items'),
      where('read', '==', false)
    );
    const unsub = onSnapshot(q, snap => setUnread(snap.size));
    return unsub;
  }, [user]);

  return (
    <button onClick={() => nav('/notifications')} style={{
      position: 'relative', background: theme.card,
      border: `1px solid ${theme.cardBorder}`,
      borderRadius: 12, padding: '7px 10px',
      cursor: 'pointer', display: 'flex', alignItems: 'center',
      color: theme.text,
    }}>
      <Bell size={18} color={theme.text} />
      {unread > 0 && (
        <span style={{
          position: 'absolute', top: -4, right: -4,
          width: 18, height: 18, borderRadius: 9,
          background: PINK,
          boxShadow: `0 0 8px ${PINK}88`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 9, fontWeight: 900, color: 'white',
        }}>
          {unread > 9 ? '9+' : unread}
        </span>
      )}
    </button>
  );
}
