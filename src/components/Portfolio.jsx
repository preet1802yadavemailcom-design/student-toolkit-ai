import React from 'react'
import { Code2, Layers3, ShieldCheck, Zap } from 'lucide-react'
import GlassPanel from './ui/GlassPanel.jsx'

const POINTS = [
  {
    icon: Layers3,
    title: 'Five real tools, one architecture',
    body: 'A GPA/CGPA calculator, attendance tracker, Pomodoro timer, exam countdown and notes app — built on shared, reusable primitives (glass panels, progress rings, inputs) rather than five one-off pages.',
  },
  {
    icon: ShieldCheck,
    title: 'No backend, no risk',
    body: 'Every byte of data — grades, attendance, exam dates, notes — lives in your browser\'s localStorage. Nothing is sent to a server, because there isn\'t one. Close the tab and it\'s still there next time.',
  },
  {
    icon: Zap,
    title: 'Built for speed',
    body: 'Vite for instant dev feedback and a tiny production bundle, Tailwind for zero-runtime styling, and no UI framework heavier than it needs to be. It should feel instant on a mid-range phone.',
  },
  {
    icon: Code2,
    title: 'Production-grade code, not a demo',
    body: 'Typed-feeling prop contracts, accessible labels and focus states, dark/light theming via context, and persistence abstracted into a single reusable hook — the same patterns I\'d use on a real team.',
  },
]

export default function Portfolio() {
  return (
    <section id="portfolio" className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
      <div className="max-w-2xl mb-12">
        <span className="text-xs uppercase tracking-[0.2em] text-focusamber-400 font-medium">About this build</span>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mt-3">
          Why this exists
        </h2>
        <p className="text-current/60 mt-4 leading-relaxed">
          Student Toolkit AI started from a simple frustration: the small, constant arithmetic of
          student life — "what CGPA do I need next semester," "can I afford to miss this class,"
          "how many days until finals" — kept living in scattered notes apps and spreadsheets. This
          project pulls all of it into one fast, offline-friendly workspace, built as a focused
          demonstration of frontend craft for the Digital Heroes developer trial.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {POINTS.map((p) => (
          <GlassPanel key={p.title} className="p-6">
            <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-focusamber-500/15 border border-focusamber-500/25 mb-4">
              <p.icon size={18} className="text-focusamber-400" />
            </div>
            <h3 className="font-display font-semibold text-base mb-1.5">{p.title}</h3>
            <p className="text-sm text-current/55 leading-relaxed">{p.body}</p>
          </GlassPanel>
        ))}
      </div>
    </section>
  )
}
