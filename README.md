# Habbit Tracker

An app to create and track daily habits. The front-end (what you see and
use) and the back-end (where the data is stored) are already connected,
with real login and sign-up — each user has their own account and their
own habits.

```
├── backend/    -> where data is saved and processed
└── frontend/   -> the screen you use in the browser
```

## What the app does

- Sign up, log in, and stay logged in even after refreshing the page
- Create, edit, pause, and delete habits
- Mark a habit as done for the day
- Show your streak (how many days in a row you haven't missed)
- Statistics with charts (progress per habit, per category, etc.)
- Notifications: a daily reminder for pending habits and a little
  celebration when you hit a good streak (7, 14, 30 days...)
- Change your name and password in Settings

## Before you start

You'll need to have installed:

- [Node.js](https://nodejs.org/)
- [Docker](https://www.docker.com/) — only needed for the backend's database

## How to run it

### 1. Start the backend

Open a terminal and run:

```bash
cd backend
npm install
docker compose up -d
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
npm run dev
```

That's it, the backend is running now (keep this terminal open).

### 2. Start the frontend

Open **another** terminal:

```bash
cd frontend
npm install
npm run dev
```

A link will show up in the terminal (something like `http://localhost:5173`).
Open that link in your browser.

## How to test it

1. Click **"Get started"** and create an account.
2. Create a habit (name, category, icon, and weekly goal).
3. Mark the habit as done — your streak starts counting.
4. Open the habit card to edit, pause, or delete it.
5. Check the notification bell and the Statistics page at the top.
6. Reload the page: you stay logged in.
7. Go to Settings to change your name or password.
8. Log out and back in to confirm login is working.

## Good to know

- All data (users, habits, completions, goals) is genuinely saved in the
  database — it's not a simulation.
- Light/dark theme and browser notifications are just local preferences;
  everything else is saved and synced for real.
- If deleting a habit throws an error, it's because it already has history
  linked to it — the app warns you in that case.
