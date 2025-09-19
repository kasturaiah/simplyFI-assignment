# User Profiles — Basic (Assignment 1)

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
user-profiles-basic/
├─ public/
│ └─ index.html
├─ src/
│ ├─ App.js
│ ├─ UserCard.js
│ ├─ App.css
│ └─ index.js
├─ package.json
└─ README.md

## Install Dependencies
npm install

## Start dev server
npm start

open http://localhost:3000

## Avatar (DiceBear) — recommended usage
const avatarUrl = username =>
  `https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(username)}&mood=happy`;

## Build & Deploy
npm run build

You can deploy the build/ directory to Vercel, Netlify, GitHub Pages, etc.

Vercel quick deploy

Install Vercel CLI (optional): npm i -g vercel

From project root: vercel deploy --prod and follow prompts.