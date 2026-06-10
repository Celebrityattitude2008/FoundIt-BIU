import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import {
  collection, query, orderBy, onSnapshot,
  updateDoc, doc, writeBatch, getDocs
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { PINK, CYAN, GREEN, YELLOW, FONT, glassCard } from '../components/shared';
import AppHeader from '../components/AppHeader';
import BottomNav from '../components/BottomNav';
import {
  Bell, MessageCircle, CheckCircle, XCircle,
  Package, Home, ChevronRight, BellOff, Trash2
} from 'lucide-react';
import type { NotifType } from '@/lib/notifications';
import { Timestamp } from 'firebase/firestore';

interface Notif {
  id: string;
  type: NotifType;
  title: string;
  body: string;
  link: string;
  read: boolean;
  createdAt: Timestamp;
}

function notifIcon(type: NotifType) {
  switch (type) {
    case 'new_message': return <MessageCircle size={20} />;
    case 'post_approved': return <CheckCircle size={20} />;
    case 'post_rejected': return <XCircle size={20} />;
    case 'new_item_in_hostel': return <Package size={20} />;
    case 'item_matched': return <Home size={20} />;
    default: return <Bell size={20} />;
  }
}

function notifColor(type: NotifType) {
  switch (type) {
    case 'new_message': return CYAN;
    case 'post_approved': return GREEN;
    case 'post_rejected': return PINK;
    case 'new_item_in_hostel': return YELLOW;
    case 'item_matched': return '#a78bfa';
    default: return CYAN;
  }
}

function timeAgo(ts: Timestamp | null): string {
  if (!ts) return '';
  const d = ts.toDate();
  const diff = Date.now() - d.getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export default function NotificationsPage() {
  const { user } = useAuth();
  const { theme } = useTheme();
  const nav = useNavigate();
  const [notifs, setNotifs] = useState<Notif[]>([]);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  useEffect(() => {
    if (!user) return;
    const q = query(
      collection(db, 'notifications', user.uid, 'items'),
      orderBy('createdAt', 'desc')
    );
    const unsub = onSnapshot(q, snap => {
      setNotifs(snap.docs.map(d => ({ id: d.id, ...d.data() } as Notif)));
    });
    return unsub;
  }, [user]);

  const markRead = async (notif: Notif) => {
    if (!user || notif.read) return;
    await updateDoc(doc(db, 'notifications', user.uid, 'items', notif.id), { read: true });
  };

  const handleClick = async (notif: Notif) => {
    await markRead(notif);
    nav(notif.link);
  };

  const markAllRead = async () => {
    if (!user) return;
    const batch = writeBatch(db);
    notifs.filter(n => !n.read).forEach(n => {
      batch.update(doc(db, 'notifications', user.uid, 'items', n.id), { read: true });
    });
    await batch.commit();
  };

  const clearAll = async () => {
    if (!user) return;
    const snap = await getDocs(collection(db, 'notifications', user.uid, 'items'));
    const batch = writeBatch(db);
    snap.docs.forEach(d => batch.delete(d.ref));
    await batch.commit();
  };

  const displayed = filter === 'unread' ? notifs.filter(n => !n.read) : notifs;
  const unreadCount = notifs.filter(n => !n.read).length;

  return (
    <div style={{ minHeight: '100vh', background: theme.bg, fontFamily: FONT, paddingBottom: 90 }}>
      <AppHeader title="Notifications" back />

      <div style={{ maxWidth: 480, margin: '0 auto', padding: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div style={{ display: 'flex', gap: 8 }}>
            {(['all', 'unread'] as const).map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{
                padding: '7px 16px', borderRadius: 20, cursor: 'pointer',
                fontFamily: FONT, fontSize: 12, fontWeight: 700, textTransform: 'capitalize',
                border: `1.5px solid ${filter === f ? PINK : theme.cardBorder}`,
                background: filter === f ? `${PINK}18` : theme.card,
                color: filter === f ? PINK : theme.subtext,
              }}>
                {f}{f === 'unread' && unreadCount > 0 ? ` (${unreadCount})` : ''}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {unreadCount > 0 && (
              <button onClick={markAllRead} style={{
                padding: '6px 10px', borderRadius: 10, border: `1px solid ${CYAN}33`,
                background: 'none', color: CYAN, fontSize: 11, fontWeight: 700,
                cursor: 'pointer', fontFamily: FONT,
              }}>
                Mark all read
              </button>
            )}
            {notifs.length > 0 && (
              <button onClick={clearAll} style={{
                padding: '6px 10px', borderRadius: 10, border: `1px solid ${PINK}33`,
                background: 'none', cursor: 'pointer', color: PINK, display: 'flex', alignItems: 'center',
              }}>
                <Trash2 size={13} />
              </button>
            )}
          </div>
        </div>

        {displayed.length === 0 ? (
          <div style={{ ...glassCard(theme), padding: '60px 24px', textAlign: 'center' }}>
            <BellOff size={40} color={theme.dimtext} style={{ margin: '0 auto 14px' }} />
            <div style={{ color: theme.subtext, fontSize: 15, fontWeight: 600 }}>
              {filter === 'unread' ? 'No unread notifications' : 'No notifications yet'}
            </div>
            <div style={{ color: theme.dimtext, fontSize: 13, marginTop: 6 }}>
              You'll be notified about matches, messages, and more.
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {displayed.map(notif => {
              const color = notifColor(notif.type);
              return (
                <button key={notif.id} onClick={() => handleClick(notif)} style={{
                  ...glassCard(theme) as any,
                  padding: '14px 16px', cursor: 'pointer',
                  borderLeft: `3px solid ${color}`,
                  opacity: notif.read ? 0.65 : 1,
                  textAlign: 'left', width: '100%',
                  display: 'flex', alignItems: 'flex-start', gap: 12,
                  position: 'relative',
                }}>
                  {!notif.read && (
                    <div style={{
                      position: 'absolute', top: 12, right: 12,
                      width: 7, height: 7, borderRadius: 4,
                      background: PINK,
                      boxShadow: `0 0 6px ${PINK}`,
                    }} />
                  )}
                  <div style={{
                    width: 38, height: 38, borderRadius: 12, flexShrink: 0,
                    background: `${color}18`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color,
                  }}>
                    {notifIcon(notif.type)}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ color: theme.text, fontSize: 13, fontWeight: 700, marginBottom: 2 }}>
                      {notif.title}
                    </div>
                    <div style={{ color: theme.subtext, fontSize: 12, lineHeight: 1.4,
                      overflow: 'hidden', display: '-webkit-box',
                      WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' } as any}>
                      {notif.body}
                    </div>
                    <div style={{ color: theme.dimtext, fontSize: 11, marginTop: 4 }}>
                      {timeAgo(notif.createdAt)}
                    </div>
                  </div>
                  <ChevronRight size={16} color={theme.dimtext} style={{ flexShrink: 0, marginTop: 4 }} />
                </button>
              );
            })}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
