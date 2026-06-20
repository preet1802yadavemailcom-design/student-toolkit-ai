import React, { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GraduationCap, CalendarCheck, Timer, CalendarClock, StickyNote } from 'lucide-react'

import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import ToolDock from './components/layout/ToolDock.jsx'
import Hero from './components/Hero.jsx'
import Portfolio from './components/Portfolio.jsx'

import GpaCalculator from './components/tools/GpaCalculator.jsx'
import AttendanceCalculator from './components/tools/AttendanceCalculator.jsx'
import PomodoroTimer from './components/tools/PomodoroTimer.jsx'
import ExamCountdown from './components/tools/ExamCountdown.jsx'
import QuickNotes from './components/tools/QuickNotes.jsx'

const TOOLS = [
  { id: 'gpa', label: 'GPA / CGPA', icon: GraduationCap, Component: GpaCalculator },
  { id: 'attendance', label: 'Attendance', icon: CalendarCheck, Component: AttendanceCalculator },
  { id: 'pomodoro', label: 'Focus Timer', icon: Timer, Component: PomodoroTimer },
  { id: 'exams', label: 'Exam Countdown', icon: CalendarClock, Component: ExamCountdown },
  { id: 'notes', label: 'Quick Notes', icon: StickyNote, Component: QuickNotes },
]

export default function App() {
  const [active, setActive] = useState('gpa')
  const toolsRef = useRef(null)

  const ActiveTool = TOOLS.find((t) => t.id === active)?.Component

  function scrollToTools() {
    toolsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero onStart={scrollToTools} />

        <section ref={toolsRef} id="tools" className="max-w-6xl mx-auto px-4 sm:px-6 pb-8 scroll-mt-20">
          <ToolDock tools={TOOLS} active={active} onChange={setActive} />
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              {ActiveTool && <ActiveTool />}
            </motion.div>
          </AnimatePresence>
        </section>

        <Portfolio />
      </main>
      <Footer />
    </div>
  )
}
