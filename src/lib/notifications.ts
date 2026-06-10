import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';

export type NotifType = 'new_message' | 'post_approved' | 'new_item_in_hostel' | 'item_matched' | 'post_rejected';

export interface CreateNotifParams {
  userId: string;
  type: NotifType;
  title: string;
  body: string;
  link: string;
  itemId?: string;
}

export async function createNotification(params: CreateNotifParams) {
  try {
    await addDoc(collection(db, 'notifications', params.userId, 'items'), {
      type: params.type,
      title: params.title,
      body: params.body,
      link: params.link,
      itemId: params.itemId || null,
      read: false,
      createdAt: serverTimestamp(),
    });
  } catch (e) {
    console.error('Failed to create notification:', e);
  }
}
