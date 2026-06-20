import React, { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2, CalendarClock, AlarmClock } from 'lucide-react'
import GlassPanel from '../ui/GlassPanel.jsx'
import Button from '../ui/Button.jsx'
import { Input } from '../ui/Input.jsx'
import { useLocalStorage } from '../../hooks/useLocalStorage.js'
import { daysUntil, formatDate, urgencyTone } from '../../utils/dateUtils.js'

const TONE_STYLES = {
  past: 'border-current/10 text-current/30',
  critical: 'border-red-400/40 bg-red-400/10 text-red-400',
  soon: 'border-focusamber-500/40 bg-focusamber-500/10 text-focusamber-400',
  upcoming: 'border-focusviolet-400/30 bg-focusviolet-400/10 text-focusviolet-400',
  distant: 'border-focusteal-400/30 bg-focusteal-400/10 text-focusteal-400',
}

const TONE_LABEL = {
  past: 'Past',
  critical: 'Critical',
  soon: 'This week',
  upcoming: 'Upcoming',
  distant: 'On the calendar',
}

export default function ExamCountdown() {
  const [exams, setExams] = useLocalStorage('sta:exams', [])
  const [name, setName] = useState('')
  const [date, setDate] = useState('')

  const sorted = useMemo(
    () => [...exams].sort((a, b) => daysUntil(a.date) - daysUntil(b.date)),
    [exams],
  )

  function addExam(e) {
    e.preventDefault()
    if (!name.trim() || !date) return
    setExams((prev) => [...prev, { id: crypto.randomUUID(), name: name.trim(), date }])
    setName('')
    setDate('')
  }

  function removeExam(id) {
    setExams((prev) => prev.filter((x) => x.id !== id))
  }

  return (
    <div className="space-y-6">
      <GlassPanel strong className="p-6 sm:p-8">
        <h2 className="font-display text-xl sm:text-2xl font-semibold flex items-center gap-2.5 mb-2">
          <CalendarClock className="text-focusamber-400" size={24} /> Exam Countdown
        </h2>
        <p className="text-sm text-current/55 mb-5">
          Add every exam once and never do the date math again.
        </p>

        <form onSubmit={addExam} className="grid sm:grid-cols-[1fr_200px_auto] gap-3 items-end">
          <Input
            label="Exam name"
            placeholder="e.g. Linear Algebra Final"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Input
            type="date"
            label="Date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
          <Button type="submit" icon={Plus} className="h-[42px]">
            Add exam
          </Button>
        </form>
      </GlassPanel>

      {sorted.length === 0 ? (
        <GlassPanel animate={false} className="p-10 text-center text-current/40">
          <AlarmClock size={28} className="mx-auto mb-3 opacity-40" />
          No exams yet. Add your next one above.
        </GlassPanel>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence initial={false}>
            {sorted.map((exam) => {
              const days = daysUntil(exam.date)
              const tone = urgencyTone(days)
              return (
                <motion.div
                  key={exam.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.25 }}
                >
                  <GlassPanel animate={false} className="p-5 h-full flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display font-semibold text-sm leading-snug">{exam.name}</h3>
                      <button
                        onClick={() => removeExam(exam.id)}
                        aria-label={`Remove ${exam.name}`}
                        className="p-1 rounded-lg hover:bg-red-400/10 text-current/30 hover:text-red-400 transition-colors shrink-0"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <p className="text-xs text-current/40">{formatDate(exam.date)}</p>
                    <div className="mt-auto flex items-center justify-between">
                      <span className="data-num text-2xl font-bold">
                        {days < 0 ? 'Done' : days === 0 ? 'Today' : Math.abs(days)}
                      </span>
                      <span className={`text-[10px] px-2 py-1 rounded-full border font-medium ${TONE_STYLES[tone]}`}>
                        {days >= 0 ? TONE_LABEL[tone] : 'Past'}
                      </span>
                    </div>
                    {days > 0 && <p className="text-[11px] text-current/35">day{days !== 1 ? 's' : ''} remaining</p>}
                  </GlassPanel>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}
