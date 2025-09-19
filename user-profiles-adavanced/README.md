# User Profiles — Advanced (Assignment 2)

Simple React app that fetches user data from `jsonplaceholder.typicode.com` and displays profile cards with DiceBear avatars. Built with **Create React App** + **Bootstrap**.

## Live demo
*(Add your Vercel/GitHub Pages URL here after deployment)*

## Features
- Fetches 10 users from `https://jsonplaceholder.typicode.com/users`
- Generates unique avatars using DiceBear (seeded by username)
- Loading indicator while data is being fetched
- Responsive card layout using Bootstrap
- Basic error handling and fallbacks

## Tech stack
- React (Create React App)
- Bootstrap 4 (CDN)
- DiceBear Avatars API (for avatars)

---

## Folder structure
user-profiles-advanced/
├─ public/
├─ src/
│ ├─ components/
│ │ ├─ UserCardAnt.js
│ │ └─ EditUserModal.js
│ ├─ App.js
│ ├─ App.css
│ └─ index.js
├─ package.json
└─ README.md

## Install Dependencies
npm install

## Start dev server
npm start

open http://localhost:3000

## Key files overview

src/App.js

Fetches users, holds main users state, handles openEdit, handleSave, handleDelete.

Passes onEdit and onDelete props to child UserCardAnt.

src/components/UserCardAnt.js

Ant Design Card UI for each user.

Displays DiceBear avatar and basic details.

Actions: Edit (opens modal) and Delete (Popconfirm).

src/components/EditUserModal.js

Ant Design Modal + Form.

Receives user prop and onSave callback. On submit, returns updated values to parent.

src/App.css

Simple layout and spinner styling.

## Avatar (DiceBear) — recommended usage
const avatarUrl = username =>
  `https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(username)}&mood=happy`;

## Build & Deploy
npm run build

You can deploy the build/ directory to Vercel, Netlify, GitHub Pages, etc.

Vercel quick deploy

Install Vercel CLI (optional): npm i -g vercel

From project root: vercel deploy --prod and follow prompts.