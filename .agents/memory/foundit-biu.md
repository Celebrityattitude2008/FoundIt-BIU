---
name: FoundIt BIU Architecture
description: Key decisions for the FoundIt BIU Firebase React app
---

# FoundIt BIU

**Why:** Full-stack lost & found app for BIU students built from a Figma/design showcase.

## Critical decisions

- Admin email hardcoded in `src/lib/firebase.ts` as `ADMIN_EMAIL = 'pauladamu@gmail.com'`
- Google Sign-In only — no email/password auth
- Pro features are "Coming Soon" cards only in `PlanSelectPage.tsx` — no payment logic
- Auto dark/light: dark before 6am or after 6pm, light otherwise; saved to localStorage
- Group chat: boys_general / girls_general. Users auto-joined on onboarding based on gender
- Vite port is 5000 (required for Replit webview); server.allowedHosts: true
- Firebase env vars stored as Replit shared env vars (VITE_ prefix), NOT in .env file

## Firestore structure
- `users/{uid}` — profile incl. onboarded, planSelected flags
- `items/{itemId}` — posts; status: pending → active/rejected/archived/resolved
- `items/{itemId}/messages` — anonymous chat per item
- `hostels/{id}` — admin-managed hostel list
- `groupChats/{boys_general|girls_general}/messages`
- `groupChatMembers/{chatId}/members/{uid}`

**How to apply:** When adding features, check onboarded/planSelected flags drive the routing guard in App.tsx.
