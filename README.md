# Student Toolkit AI

A focused, offline-friendly workspace for the small arithmetic of student life — SGPA/CGPA,
attendance, focus sessions, exam countdowns, and notes — built as a portfolio piece for the
**Digital Heroes developer trial**.

**Live demo:** _add your Vercel URL here after deploying_

---

## What it does

| Tool | What it solves |
|---|---|
| **SGPA / CGPA Calculator** | Add unlimited semesters and subjects, pick a grade per subject, get an instant weighted CGPA and a qualitative rating. Everything persists to `localStorage`. |
| **Attendance Calculator** | Track attendance per subject. Instantly see whether you're above or below the 75% threshold, and exactly how many classes you need to attend (or can safely skip) to stay there. |
| **Pomodoro Study Timer** | A 25/5 focus cycle by default, fully customizable (focus length, break length, long-break cadence). Fires a real browser notification when a session ends, even in a background tab. |
| **Exam Countdown** | Add an exam name and date, see days remaining, sorted automatically by urgency. |
| **Quick Notes** | A lightweight notes board. Every keystroke auto-saves — closing the tab never loses anything. |

There is no backend, no account, and no analytics. Every feature is real, interactive, and backed
by genuine logic (not mocked data) — the calculators do real math, the timer runs a real interval
and requests real `Notification` permission, and everything persists through `localStorage`.

---

## Tech stack

- **React 18 + Vite** — fast dev server, small production bundle
- **Tailwind CSS** — utility-first styling, custom design tokens (see `tailwind.config.js`)
- **Framer Motion** — page-load choreography, layout transitions, micro-interactions
- **lucide-react** — icon set
- No paid APIs, no backend, no database — `localStorage` is the only persistence layer

## Design direction

The visual identity ("desk lamp at midnight") uses a midnight-indigo base with an amber "focus"
accent, glassmorphism panels, Space Grotesk for display type, Inter for body copy, and
**JetBrains Mono for every numeric output** (GPA, percentages, countdowns, timer digits) — a
deliberate choice, since the product's entire value is the numbers it produces. The recurring
circular progress ring (used in the hero, the Pomodoro timer, and attendance cards) is the
signature motif tying the "focus" and "time" themes together.

---

## Folder structure

```
student-toolkit-ai/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── ToolDock.jsx        # segmented tool switcher
│   │   ├── ui/                     # reusable primitives
│   │   │   ├── Button.jsx
│   │   │   ├── GlassPanel.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── ProgressRing.jsx
│   │   │   └── ThemeToggle.jsx
│   │   ├── tools/                  # one file per feature
│   │   │   ├── GpaCalculator.jsx
│   │   │   ├── AttendanceCalculator.jsx
│   │   │   ├── PomodoroTimer.jsx
│   │   │   ├── ExamCountdown.jsx
│   │   │   └── QuickNotes.jsx
│   │   ├── Hero.jsx
│   │   └── Portfolio.jsx
│   ├── context/
│   │   └── ThemeContext.jsx        # dark/light mode, persisted + system-aware
│   ├── hooks/
│   │   ├── useLocalStorage.js      # generic persistence hook
│   │   └── usePomodoro.js          # timer state machine + notifications
│   ├── utils/
│   │   ├── gpaUtils.js
│   │   └── dateUtils.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json
└── README.md
```

---

## Before you deploy

Author info is already set in `src/components/layout/Footer.jsx`:

```js
const AUTHOR_NAME = 'Preet Yadav'
const AUTHOR_EMAIL = 'preet1802yadavemailcom@gmail.com'
```

Double-check the email address is correct before submitting — it's wired up as a live `mailto:`
link in the footer.

---

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
```

## Build for production

```bash
npm run build      # outputs to /dist
npm run preview    # serve the production build locally to sanity-check it
```

---

## Deploy: GitHub

```bash
git init
git add .
git commit -m "feat: initial commit — Student Toolkit AI"
git branch -M main
git remote add origin https://github.com/<your-username>/student-toolkit-ai.git
git push -u origin main
```

## Deploy: Vercel (free plan)

**Option A — Vercel dashboard (no CLI needed)**
1. Push the repo to GitHub (above).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Framework preset: Vercel auto-detects **Vite** — leave build command as `npm run build` and
   output directory as `dist`.
4. Click **Deploy**. You'll have a live URL in under a minute.

**Option B — Vercel CLI**
```bash
npm i -g vercel
vercel login
vercel          # first deploy, follow the prompts
vercel --prod   # promote to production
```

The included `vercel.json` adds a SPA rewrite rule so client-side routing (if you add any later)
won't 404 on refresh.

---

## Suggested Git commit history

If you want a clean, readable commit log for this portfolio piece:

```
feat: scaffold Vite + React + Tailwind project structure
feat: add dark/light theme context and toggle
feat: build reusable UI primitives (GlassPanel, Button, ProgressRing, Input)
feat: implement SGPA/CGPA calculator with localStorage persistence
feat: implement attendance calculator with 75% threshold logic
feat: implement Pomodoro timer with browser notifications
feat: implement exam countdown with urgency sorting
feat: implement quick notes with auto-save
feat: build hero section and portfolio/about section
feat: wire up navbar, footer, and tool dock navigation
fix: correct classes-needed formula in attendance calculator
chore: add Vercel config and deployment docs
docs: write README
```

---

## Accessibility & quality notes

- All interactive controls have visible focus rings (`:focus-visible`) and `aria-label`s where
  there's no visible text label.
- Respects `prefers-reduced-motion` — animations are disabled for users who request it.
- Color contrast was chosen to stay readable in both themes, not just look good in screenshots.
- Cross-browser: tested against the Tailwind/Vite default support matrix (last 2 versions of
  major browsers); no vendor-specific APIs other than the optional `Notification` API, which
  degrades gracefully when unsupported or denied.

---

## License

MIT — feel free to fork and adapt for your own portfolio.
