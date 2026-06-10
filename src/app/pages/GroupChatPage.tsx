import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router';
import {
  collection, addDoc, query, orderBy,
  onSnapshot, serverTimestamp, Timestamp
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { PINK, CYAN, FONT, glassCard } from '../components/shared';
import AppHeader from '../components/AppHeader';
import BottomNav from '../components/BottomNav';
import { Send, Users, Lock, MessageCircle } from 'lucide-react';

interface Message {
  id: string; text: string; senderId: string;
  senderName: string; hostel?: string; createdAt: Timestamp;
}

export default function GroupChatPage() {
  const { type } = useParams<{ type: string }>();
  const { user, profile } = useAuth();
  const { theme } = useTheme();
  const nav = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState('');
  const [memberCount, setMemberCount] = useState(0);
  const bottomRef = useRef<HTMLDivElement>(null);

  const isBoys = type === 'boys' || type === 'male';
  const chatId = isBoys ? 'boys_general' : 'girls_general';
  const chatName = isBoys ? 'Boys Hostel Chat' : 'Girls Hostel Chat';
  const color = isBoys ? CYAN : PINK;
  const canChat = profile?.gender === (isBoys ? 'male' : 'female');

  useEffect(() => {
    const q = query(collection(db, 'groupChats', chatId, 'messages'), orderBy('createdAt', 'asc'));
    return onSnapshot(q, snap => {
      setMessages(snap.docs.map(d => ({ id: d.id, ...d.data() } as Message)));
    });
  }, [chatId]);

  useEffect(() => {
    return onSnapshot(collection(db, 'groupChatMembers', chatId, 'members'), snap => {
      setMemberCount(snap.size);
    });
  }, [chatId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!text.trim() || !user || !profile || !canChat) return;
    const t = text.trim(); setText('');
    await addDoc(collection(db, 'groupChats', chatId, 'messages'), {
      text: t, senderId: user.uid,
      senderName: profile.name,
      hostel: profile.hostel,
      createdAt: serverTimestamp(),
    });
  };

  const chatTabs = [
    { label: 'Boys', id: 'boys', path: '/group-chat/boys' },
    { label: 'Girls', id: 'girls', path: '/group-chat/girls' },
  ];

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', background: theme.bg, fontFamily: FONT }}>
      <AppHeader back title={chatName} right={
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: theme.dimtext }}>
          <Users size={13} />
          <span style={{ fontSize: 12, fontWeight: 600 }}>{memberCount}</span>
        </div>
      } />

      <div style={{ display: 'flex', gap: 8, padding: '10px 16px 0', maxWidth: 480, margin: '0 auto', width: '100%' }}>
        {chatTabs.map(tab => {
          const active = isBoys ? tab.id === 'boys' : tab.id === 'girls';
          return (
            <button key={tab.id} onClick={() => nav(tab.path)} style={{
              padding: '7px 18px', borderRadius: 20, cursor: 'pointer',
              fontFamily: FONT, fontSize: 12, fontWeight: 700,
              border: `1.5px solid ${active ? color : theme.cardBorder}`,
              background: active ? `${color}18` : theme.card,
              color: active ? color : theme.subtext,
            }}>
              {tab.id === 'boys' ? '♂ ' : '♀ '}{tab.label}
            </button>
          );
        })}
      </div>

      {!canChat && (
        <div style={{
          margin: '10px 16px 0', padding: '10px 14px',
          background: 'rgba(255,77,109,0.08)', borderRadius: 12,
          border: `1px solid ${PINK}33`,
          display: 'flex', alignItems: 'center', gap: 8,
          maxWidth: 480, alignSelf: 'center', width: 'calc(100% - 32px)',
        }}>
          <Lock size={14} color={PINK} style={{ flexShrink: 0 }} />
          <span style={{ color: PINK, fontSize: 12, fontWeight: 600 }}>
            You can only chat in your gender's group
          </span>
        </div>
      )}

      <div style={{ flex: 1, overflowY: 'auto', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 480, margin: '0 auto', width: '100%' }}>
        {messages.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <MessageCircle size={38} color={theme.dimtext} style={{ margin: '0 auto 12px' }} />
            <div style={{ color: theme.subtext, fontSize: 14, fontWeight: 600 }}>Welcome to {chatName}!</div>
            <div style={{ color: theme.dimtext, fontSize: 12, marginTop: 6 }}>All hostel students are here. Say hi!</div>
          </div>
        )}
        {messages.map((msg, i) => {
          const isMine = msg.senderId === user?.uid;
          const prevMsg = messages[i - 1];
          const showName = !isMine && (!prevMsg || prevMsg.senderId !== msg.senderId);
          return (
            <div key={msg.id} style={{ display: 'flex', justifyContent: isMine ? 'flex-end' : 'flex-start', alignItems: 'flex-end', gap: 6 }}>
              {!isMine && (
                <div style={{
                  width: 28, height: 28, borderRadius: 10, flexShrink: 0,
                  background: `${color}22`, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: 11, fontWeight: 800, color,
                }}>
                  {msg.senderName?.[0]?.toUpperCase() || '?'}
                </div>
              )}
              <div style={{ maxWidth: '72%' }}>
                {showName && (
                  <div style={{ color, fontSize: 10, fontWeight: 700, marginBottom: 3, paddingLeft: 4 }}>
                    {msg.senderName}{msg.hostel ? ` · ${msg.hostel}` : ''}
                  </div>
                )}
                <div style={{
                  padding: '10px 14px',
                  borderRadius: isMine ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                  background: isMine ? `linear-gradient(135deg, ${color}, ${color}bb)` : theme.card,
                  border: isMine ? 'none' : `1px solid ${theme.cardBorder}`,
                }}>
                  <div style={{ color: isMine ? 'white' : theme.text, fontSize: 14 }}>{msg.text}</div>
                  <div style={{ color: isMine ? 'rgba(255,255,255,0.55)' : theme.dimtext, fontSize: 9, marginTop: 3, textAlign: 'right' }}>
                    {msg.createdAt?.toDate?.()?.toLocaleTimeString?.([], { hour: '2-digit', minute: '2-digit' }) || ''}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      <div style={{
        padding: '10px 16px 88px',
        background: theme.navBg, borderTop: `1px solid ${theme.navBorder}`,
        backdropFilter: 'blur(24px)',
      }}>
        <div style={{ display: 'flex', gap: 8, maxWidth: 480, margin: '0 auto' }}>
          <input
            value={text} onChange={e => setText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
            placeholder={canChat ? 'Message the group...' : 'Read-only for you'}
            disabled={!canChat}
            style={{
              flex: 1, padding: '12px 16px', borderRadius: 22,
              background: theme.inputBg, border: `1.5px solid ${theme.inputBorder}`,
              color: theme.text, fontSize: 14, fontFamily: FONT, outline: 'none',
              opacity: canChat ? 1 : 0.5,
            }}
          />
          <button onClick={sendMessage} disabled={!text.trim() || !canChat} style={{
            width: 46, height: 46, borderRadius: 23, border: 'none', flexShrink: 0,
            background: text.trim() && canChat ? `linear-gradient(135deg, ${color}, ${color}cc)` : theme.card,
            cursor: text.trim() && canChat ? 'pointer' : 'not-allowed',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white',
          }}>
            <Send size={18} />
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
