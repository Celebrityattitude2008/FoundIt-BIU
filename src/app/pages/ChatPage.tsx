import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router';
import {
  doc, getDoc, collection, addDoc, query,
  orderBy, onSnapshot, serverTimestamp, Timestamp, updateDoc
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { PINK, CYAN, FONT, glassCard } from '../components/shared';
import AppHeader from '../components/AppHeader';

interface Message {
  id: string; text: string; senderId: string; senderName: string;
  createdAt: Timestamp;
}
interface Item {
  type: 'lost' | 'found'; category: string; description: string;
  userName: string; userId: string; status: string; photos: string[];
  hostel: string;
}

const CAT_ICONS: Record<string, string> = {
  'ID Card':'🪪','Keys':'🔑','Charger':'🔌','Phone':'📱','Wallet':'👜',
  'Clothes':'👕','Laptop':'💻','Bag':'🎒','Other':'📦',
};

export default function ChatPage() {
  const { chatId } = useParams<{ chatId: string }>();
  const { user, profile } = useAuth();
  const { theme } = useTheme();
  const [item, setItem] = useState<Item | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState('');
  const [resolved, setResolved] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chatId) return;
    getDoc(doc(db, 'items', chatId)).then(snap => {
      if (snap.exists()) setItem(snap.data() as Item);
    });
    const q = query(collection(db, 'items', chatId, 'messages'), orderBy('createdAt', 'asc'));
    const unsub = onSnapshot(q, snap => {
      setMessages(snap.docs.map(d => ({ id: d.id, ...d.data() } as Message)));
    });
    return unsub;
  }, [chatId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!text.trim() || !chatId || !user || !profile) return;
    const t = text.trim();
    setText('');
    await addDoc(collection(db, 'items', chatId, 'messages'), {
      text: t, senderId: user.uid,
      senderName: profile.name,
      createdAt: serverTimestamp(),
    });
  };

  const markResolved = async () => {
    if (!chatId) return;
    await updateDoc(doc(db, 'items', chatId), { status: 'resolved' });
    setResolved(true);
  };

  const color = item?.type === 'lost' ? PINK : CYAN;
  const isOwner = item?.userId === user?.uid;

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', background: theme.bg, fontFamily: FONT }}>
      <AppHeader back title={item ? `${CAT_ICONS[item.category] || '📦'} ${item.category}` : 'Chat'} />

      {item && (
        <div style={{
          ...glassCard(theme),
          margin: '12px 16px 0',
          padding: '12px 14px',
          borderLeft: `3px solid ${color}`,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {item.photos?.[0] && (
              <img src={item.photos[0]} style={{ width: 44, height: 44, borderRadius: 10, objectFit: 'cover' }} />
            )}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <span style={{
                  fontSize: 10, fontWeight: 800, padding: '2px 7px', borderRadius: 6,
                  background: `${color}18`, color,
                  textTransform: 'uppercase', letterSpacing: 0.5,
                }}>{item.type}</span>
                <span style={{ color: theme.subtext, fontSize: 11 }}>{item.hostel}</span>
              </div>
              <div style={{ color: theme.text, fontSize: 12, fontWeight: 600, marginTop: 2,
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {item.description}
              </div>
              <div style={{ color: theme.dimtext, fontSize: 11 }}>Posted by {item.userName}</div>
            </div>
            {isOwner && item.status === 'active' && (
              <button onClick={markResolved} style={{
                padding: '6px 10px', borderRadius: 10, border: 'none',
                background: 'rgba(48,209,88,0.15)', color: '#30d158',
                fontSize: 11, fontWeight: 700, cursor: 'pointer', fontFamily: FONT,
              }}>
                ✅ Returned
              </button>
            )}
          </div>
          {(item.status === 'resolved' || resolved) && (
            <div style={{ color: '#30d158', fontSize: 12, fontWeight: 700, marginTop: 8, textAlign: 'center' }}>
              🎉 Item marked as returned!
            </div>
          )}
        </div>
      )}

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {messages.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 0', color: theme.dimtext, fontSize: 13 }}>
            <div style={{ fontSize: 36, marginBottom: 10 }}>💬</div>
            <div>No messages yet.</div>
            <div style={{ fontSize: 12, marginTop: 4 }}>Chat is anonymous — be respectful!</div>
          </div>
        )}
        {messages.map(msg => {
          const isMine = msg.senderId === user?.uid;
          return (
            <div key={msg.id} style={{ display: 'flex', justifyContent: isMine ? 'flex-end' : 'flex-start' }}>
              <div style={{
                maxWidth: '75%',
                padding: '10px 14px', borderRadius: isMine ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                background: isMine
                  ? `linear-gradient(135deg, ${color}, ${color}bb)`
                  : theme.card,
                border: isMine ? 'none' : `1px solid ${theme.cardBorder}`,
              }}>
                {!isMine && (
                  <div style={{ color: color, fontSize: 10, fontWeight: 700, marginBottom: 3 }}>
                    {msg.senderName}
                  </div>
                )}
                <div style={{ color: isMine ? 'white' : theme.text, fontSize: 14 }}>{msg.text}</div>
                <div style={{ color: isMine ? 'rgba(255,255,255,0.6)' : theme.dimtext, fontSize: 10, marginTop: 4, textAlign: 'right' }}>
                  {msg.createdAt?.toDate?.()?.toLocaleTimeString?.([], { hour: '2-digit', minute: '2-digit' }) || ''}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      <div style={{
        padding: '12px 16px 24px',
        background: theme.navBg,
        borderTop: `1px solid ${theme.navBorder}`,
        backdropFilter: 'blur(24px)',
      }}>
        <div style={{ display: 'flex', gap: 8, maxWidth: 480, margin: '0 auto' }}>
          <input
            value={text} onChange={e => setText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
            placeholder="Type a message..."
            style={{
              flex: 1, padding: '12px 16px', borderRadius: 22,
              background: theme.inputBg, border: `1.5px solid ${theme.inputBorder}`,
              color: theme.text, fontSize: 14, fontFamily: FONT, outline: 'none',
            }}
          />
          <button onClick={sendMessage} disabled={!text.trim()} style={{
            width: 46, height: 46, borderRadius: 23, border: 'none',
            background: text.trim() ? `linear-gradient(135deg, ${color}, ${color}cc)` : theme.card,
            cursor: text.trim() ? 'pointer' : 'not-allowed',
            fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            ➤
          </button>
        </div>
      </div>
    </div>
  );
}
