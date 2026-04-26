# Bestty — Next.js

Mobile-first multilingual learning PWA prototype.

## Run locally

```bash
cd nextjs
npm install
npm run dev
```

Open `http://localhost:3000`.

- **Desktop**: shows an iPhone-shaped device frame (390×780) with the app inside.
- **Mobile / narrow screens (<480px)**: app fills the full viewport — install to home screen for a PWA-like feel.

## Structure

```
nextjs/
├── pages/
│   ├── _app.js           Global styles wrapper
│   └── index.js          Main page (renders PhoneShell + BesttyApp)
├── components/
│   ├── PhoneShell.js     Desktop-frame wrapper / mobile full-screen
│   ├── BesttyApp.js      App shell with screen routing + tab bar
│   ├── ios-frame.js      iPhone bezel + status bar + nav
│   ├── Mascot.js         Bestty (cute round creature) SVG
│   ├── primitives.js     Icons, header, tab bar, cards, buttons, chips
│   ├── screens-a.js      Home, Lessons path, Lesson hub, Content, Chat story
│   └── screens-b.js      Vocab, Quiz, Game, AI chat, Quests, Profile
├── lib/
│   └── tokens.js         Design tokens + sample lesson data
├── styles/globals.css
└── public/manifest.json  PWA manifest
```

## Notes
- All UI in English, learning content in EN/ZH/JA/KO simultaneously.
- AI chat / voice modes are mocked (no API keys included).
- For production: wire up a real AI endpoint, PostgreSQL, LINE Notify, and add a service worker for true offline PWA.
