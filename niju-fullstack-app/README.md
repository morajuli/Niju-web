
# NiJu - English Learning Platform

Modern fullstack English learning platform inspired by Duolingo + Anki.

## Stack
- React + Vite
- TypeScript
- TailwindCSS
- Appwrite
- Realtime Sync

## Features
- Authentication
- Dashboard
- Lessons
- Flashcards
- Spaced repetition
- Realtime leaderboard
- Admin panel
- Responsive UI
- Dark/light mode

## Installation

```bash
npm install
npm run dev
```

## Environment Variables

Create `.env`:

```env
VITE_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
VITE_APPWRITE_PROJECT_ID=YOUR_PROJECT_ID
VITE_APPWRITE_DATABASE_ID=YOUR_DATABASE_ID
```

## Appwrite Collections
- users
- lessons
- cards
- reviews
- progress
- achievements
- leaderboard
