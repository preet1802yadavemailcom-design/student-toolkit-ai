import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Sparkles } from 'lucide-react'
import ProgressRing from './ui/ProgressRing.jsx'
import Button from './ui/Button.jsx'

const DEMO_SECONDS = 25 * 60

export default function Hero({ onStart }) {
  const [secondsLeft, setSecondsLeft] = useState(DEMO_SECONDS)

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((prev) => (prev <= 0 ? DEMO_SECONDS : prev - 1))
    }, 1000)
    return () => clearInterval(id)
  }, [])

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const secs = String(secondsLeft % 60).padStart(2, '0')
  const progress = ((DEMO_SECONDS - secondsLeft) / DEMO_SECONDS) * 100

  return (
    <section id="top" className="relative overflow-hidden pt-14 sm:pt-20 pb-16 sm:pb-24">
      <div className="focus-orbit-bg" aria-hidden="true">
        <div className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-focus-orbit rounded-full" />
        <div className="focus-orbit-ring animate-orbit-spin" style={{ width: 720, height: 720, left: '50%', top: '20%', transform: 'translate(-50%,-20%)' }} />
        <div className="focus-orbit-ring animate-orbit-spin" style={{ width: 480, height: 480, left: '50%', top: '20%', transform: 'translate(-50%,-20%)', animationDuration: '60s', animationDirection: 'reverse' }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-focusamber-400 bg-focusamber-500/10 border border-focusamber-500/20 px-3 py-1 rounded-full mb-5"
          >
            <Sparkles size={12} /> Five tools, zero sign-up, fully offline-capable
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display font-semibold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] tracking-tight"
          >
            One quiet workspace for the parts of student life
            <span className="text-focusamber-400"> that aren't studying.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-5 text-base sm:text-lg text-current/60 max-w-xl"
          >
            Your CGPA, attendance, exam dates, focus sessions, and quick notes — tracked in one
            place, saved to your device, gone the moment you close the tab on a shared computer.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Button onClick={onStart} icon={ArrowDown} size="lg">
              Start using the toolkit
            </Button>
            <Button as="a" href="#portfolio" variant="ghost" size="lg">
              Why this exists
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="glass rounded-3xl p-8 flex flex-col items-center justify-center gap-4 mx-auto"
        >
          <span className="text-xs uppercase tracking-[0.2em] text-current/40">Live preview · Focus session</span>
          <ProgressRing size={176} stroke={10} progress={progress} tone="amber">
            <div className="flex flex-col items-center">
              <span className="data-num text-3xl font-semibold">{mins}:{secs}</span>
              <span className="text-[10px] uppercase tracking-wider text-current/40 mt-1">remaining</span>
            </div>
          </ProgressRing>
          <p className="text-xs text-current/40 text-center max-w-[200px]">
            This is the same ring that powers the Pomodoro timer below — it's already running.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
