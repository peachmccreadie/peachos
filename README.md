# 🍑 Peach OS: Luca's Instruction Manual

A playful, romantic, and interactive web experience designed as Peach's unofficial instruction manual for Luca. It combines an operating-system-style interface with relationship guidance, date ideas, communication scenarios, achievements, and hidden surprises.

## Features

- Animated Peach OS welcome screen
- Interactive dashboard
- Heart Settings
- Flower Protocol
- Date Planner
- Peach's Favorites
- Communication Simulator
- Emergency Troubleshooting
- Weekly Quests
- Achievement System
- Hidden Easter Eggs
- Final Mission Unlock
- Local progress saving
- Responsive design

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide Icons
- Local Storage

## Installation

```bash
git clone https://github.com/peachmccreadie/peachos.git
cd peachos
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Build

```bash
npm run build
npm run start
```

## Deployment

This project can be deployed through [Vercel](https://vercel.com) by importing the repository:

```
peachmccreadie/peachos
```

Vercel will detect the Next.js framework automatically — no additional configuration or environment variables are required.

**Live site:** _coming soon_

## Project Structure

```
app/
  layout.tsx        Root layout — fonts, metadata
  page.tsx           Renders <PeachOSApp />
  globals.css        Design tokens (colors), global styles

components/
  PeachOSApp.tsx      Top-level shell: welcome → dashboard → module panel flow
  WelcomeScreen.tsx    Boot sequence + "Enter Peach OS" button
  Dashboard.tsx        OS-style grid of module cards, progress bar, footer easter eggs
  Panel.tsx            Modal shell used to open every module
  modules/             The 8 dashboard modules + the Final Unlock finale

lib/
  content.ts          All copy — flower messages, favorites, dialogue, quests, achievements
  useProgress.tsx      React context + localStorage-backed progress store
  types.ts             Shared TypeScript types
```

Editing the copy only requires touching `lib/content.ts`. Editing the color theme
only requires touching the CSS custom properties at the top of `app/globals.css`.

## Privacy

Peach OS does not use a backend, a database, or any third-party analytics. All
progress — explored modules, unlocked achievements, quest completion, and
easter eggs found — is stored entirely in the visitor's own browser via
`localStorage`. Nothing is ever sent to a server. Clearing the browser's site
data (or using the in-app "Reset progress" link) erases it completely.

## License

MIT — see [LICENSE](LICENSE).
