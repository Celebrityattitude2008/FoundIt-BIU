import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router';
import {
  doc, getDoc, collection, addDoc, query,
  orderBy, onSnapshot, serverTimestamp, Timestamp, updateDoc
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { PINK, CYAN, GREEN, FONT, glassCard } from '../components/shared';
import AppHeader from '../components/AppHeader';
import { createNotification } from '@/lib/notifications';
import {
  Send, CheckCircle, CreditCard, Key, Zap, Smartphone,
  ShoppingBag, Shirt, Laptop, Backpack, Headphones,
  BookOpen, Package, MessageCircle, MapPin
} from 'lucide-react';

interface Message {
  id: string; text: string; senderId: string; senderName: string; createdAt: Timestamp;
}
interface Item {
  type: 'lost' | 'found'; category: string; description: string;
  userName: string; userId: string; status: string; photos: string[]; hostel: string;
}

const CAT_ICON: Record<string, React.ReactNode> = {
  'ID Card': <CreditCard size={18} />, 'Keys': <Key size={18} />,
  'Charger': <Zap size={18} />, 'Phone': <Smartphone size={18} />,
  'Wallet': <ShoppingBag size={18} />, 'Clothes': <Shirt size={18} />,
  'Laptop': <Laptop size={18} />, 'Bag': <Backpack size={18} />,
  'Earphones': <Headphones size={18} />, 'Books': <BookOpen size={18} />,
  'Other': <Package size={18} />,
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
    return onSnapshot(q, snap => {
      setMessages(snap.docs.map(d => ({ id: d.id, ...d.data() } as Message)));
    });
  }, [chatId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!text.trim() || !chatId || !user || !profile || !item) return;
    const t = text.trim();
    setText('');
    await addDoc(collection(db, 'items', chatId, 'messages'), {
      text: t, senderId: user.uid,
      senderName: profile.name,
      createdAt: serverTimestamp(),
    });
    // Notify item owner if not the sender
    if (item.userId !== user.uid) {
      await createNotification({
        userId: item.userId,
        type: 'new_message',
        title: 'New message on your post',
        body: `${profile.name}: "${t.slice(0, 80)}"`,
        link: `/chat/${chatId}`,
        itemId: chatId,
      });
    }
  };

  const markResolved = async () => {
    if (!chatId || !item) return;
    await updateDoc(doc(db, 'items', chatId), { status: 'resolved' });
    setResolved(true);
    if (item.userId !== user?.uid && user) {
      await createNotification({
        userId: item.userId,
        type: 'post_approved',
        title: 'Item marked as returned!',
        body: `Your ${item.category} post has been marked as returned.`,
        link: `/chat/${chatId}`,
        itemId: chatId,
      });
    }
  };

  const color = item?.type === 'lost' ? PINK : CYAN;
  const isOwner = item?.userId === user?.uid;

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', background: theme.bg, fontFamily: FONT }}>
      <AppHeader back title={item ? item.category : 'Chat'} />

      {item && (
        <div style={{
          ...glassCard(theme), margin: '10px 16px 0',
          padding: '12px 14px', borderLeft: `3px solid ${color}`,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {item.photos?.[0] ? (
              <img src={item.photos[0]} style={{ width: 42, height: 42, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }} />
            ) : (
              <div style={{
                width: 42, height: 42, borderRadius: 10, flexShrink: 0,
                background: `${color}18`, display: 'flex', alignItems: 'center',
                justifyContent: 'center', color,
              }}>
                {CAT_ICON[item.category] || <Package size={18} />}
              </div>
            )}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 2 }}>
                <span style={{
                  fontSize: 10, fontWeight: 800, padding: '2px 7px', borderRadius: 6,
                  background: `${color}18`, color, textTransform: 'uppercase', letterSpacing: 0.5,
                }}>{item.type}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 3, color: theme.dimtext, fontSize: 11 }}>
                  <MapPin size={10} /> {item.hostel}
                </span>
              </div>
              <div style={{ color: theme.text, fontSize: 12, fontWeight: 600,
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {item.description}
              </div>
              <div style={{ color: theme.dimtext, fontSize: 11 }}>by {item.userName}</div>
            </div>
            {isOwner && item.status === 'active' && !resolved && (
              <button onClick={markResolved} style={{
                padding: '6px 10px', borderRadius: 10, border: 'none',
                background: `${GREEN}18`, color: GREEN,
                fontSize: 11, fontWeight: 700, cursor: 'pointer', fontFamily: FONT,
                display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0,
              }}>
                <CheckCircle size={13} /> Returned
              </button>
            )}
          </div>
          {(item.status === 'resolved' || resolved) && (
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              color: GREEN, fontSize: 12, fontWeight: 700, marginTop: 8,
            }}>
              <CheckCircle size={14} /> Item marked as returned!
            </div>
          )}
        </div>
      )}

      <div style={{ flex: 1, overflowY: 'auto', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {messages.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 0', color: theme.dimtext }}>
            <MessageCircle size={36} color={theme.dimtext} style={{ margin: '0 auto 10px' }} />
            <div style={{ fontSize: 14 }}>No messages yet.</div>
            <div style={{ fontSize: 12, marginTop: 4 }}>Chat is anonymous — be respectful!</div>
          </div>
        )}
        {messages.map(msg => {
          const isMine = msg.senderId === user?.uid;
          return (
            <div key={msg.id} style={{ display: 'flex', justifyContent: isMine ? 'flex-end' : 'flex-start' }}>
              <div style={{
                maxWidth: '75%', padding: '10px 14px',
                borderRadius: isMine ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                background: isMine ? `linear-gradient(135deg, ${color}, ${color}bb)` : theme.card,
                border: isMine ? 'none' : `1px solid ${theme.cardBorder}`,
              }}>
                {!isMine && (
                  <div style={{ color, fontSize: 10, fontWeight: 700, marginBottom: 3 }}>
                    {msg.senderName}
                  </div>
                )}
                <div style={{ color: isMine ? 'white' : theme.text, fontSize: 14 }}>{msg.text}</div>
                <div style={{ color: isMine ? 'rgba(255,255,255,0.55)' : theme.dimtext, fontSize: 10, marginTop: 3, textAlign: 'right' }}>
                  {msg.createdAt?.toDate?.()?.toLocaleTimeString?.([], { hour: '2-digit', minute: '2-digit' }) || ''}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      <div style={{
        padding: '10px 16px 24px',
        background: theme.navBg, borderTop: `1px solid ${theme.navBorder}`,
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
            width: 46, height: 46, borderRadius: 23, border: 'none', flexShrink: 0,
            background: text.trim() ? `linear-gradient(135deg, ${color}, ${color}cc)` : theme.card,
            cursor: text.trim() ? 'pointer' : 'not-allowed',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white',
          }}>
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
