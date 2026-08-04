# FoundIt BIU

A lost & found app for Benson Idahosa University students. Built with React + Firebase.

## Tech Stack
- **Frontend**: React 18, React Router, Tailwind CSS, TypeScript
- **Backend**: Firebase (Auth, Firestore, Storage)
- **Design**: Glassmorphism, auto dark/light theme (dark after 6pm, light before 6pm), manual toggle

## Firebase Project
- **Project ID**: foundit-71117
- **Auth**: Google Sign-In only
- **Admin**: pauladamu@gmail.com (full admin access via Google Sign-In)

## App Flow
1. `/auth` — Google sign-in landing page
2. `/onboarding` — Profile setup (name, matric, gender, hostel, room)
3. `/plan` — Free vs Pro plan selection (Pro features shown as "Coming Soon" cards)
4. `/` — Home feed (items in user's hostel)
5. `/feed` — All items with category/type filters
6. `/report` — Report lost or found item
7. `/chat/:itemId` — Anonymous chat on a lost/found item
8. `/group-chat/:type` — Boys/Girls hostel group chat
9. `/profile` — User profile, stats, reputation badge
10. `/admin` — Admin panel (pauladamu@gmail.com only)

## Key Features
- Auto day/night glassmorphism theme + manual toggle
- Google sign-in
- Admin (pauladamu@gmail.com) can add hostels, approve/reject posts, view stats
- Auto-join group chat (Boys or Girls) based on gender on signup
- Lost/Found reporting with photo upload
- Admin approval before posts go live
- Anonymous in-app chat per item
- 30-day expiry timer on posts
- Free vs Pro plan cards shown after registration (Pro = Coming Soon)

## Firestore Collections
- `users/{uid}` — user profiles
- `items/{itemId}` — lost/found posts, messages subcollection
- `hostels/{hostelId}` — hostel list (managed by admin)
- `groupChats/{chatId}/messages` — group chat messages (boys_general, girls_general)
- `groupChatMembers/{chatId}/members/{uid}` — group membership

## Vercel Deployment

### Steps
1. Push to GitHub (or connect this repo directly in Vercel)
2. In Vercel → Project Settings → Environment Variables, add **all** of the following:

| Variable | Value |
|---|---|
| `VITE_FIREBASE_API_KEY` | AIzaSyCsLCTMznH5eIEKnEPzOqRCldNCmIrYOcw |
| `VITE_FIREBASE_AUTH_DOMAIN` | foundit-71117.firebaseapp.com |
| `VITE_FIREBASE_PROJECT_ID` | foundit-71117 |
| `VITE_FIREBASE_STORAGE_BUCKET` | foundit-71117.firebasestorage.app |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | 756814160883 |
| `VITE_FIREBASE_APP_ID` | 1:756814160883:web:3553e81766c17458ad2886 |
| `VITE_FLUTTERWAVE_CLIENT_ID` | your V4 Live Client ID from Flutterwave → Settings → API keys |

3. After first deploy, copy your production domain (e.g. `foundit.vercel.app`) and add it to:
   - Firebase Console → Authentication → Settings → Authorized domains
   - Flutterwave Dashboard → Settings → Webhooks/Allowed domains (optional but recommended)

### Build settings (already in vercel.json)
- Build command: `npm run build`
- Output directory: `dist`
- Framework: Vite

## Flutterwave Payment
- V4 Live Client ID stored in `VITE_FLUTTERWAVE_CLIENT_ID`
- Pro plan price: ₦3,000/month
- On successful payment, user's Firestore doc is updated: `plan: 'pro'`, `proTxRef`, `proFlwRef`, `proSince`
- Secret key is NOT used in the frontend — only needed if you add server-side payment verification later

## User Preferences
- Admin email is hardcoded as pauladamu@gmail.com
- Pro plan payment live via Flutterwave (₦3,000/month)
