import React, { useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2, CalendarCheck } from 'lucide-react'
import GlassPanel from '../ui/GlassPanel.jsx'
import Button from '../ui/Button.jsx'
import { Input } from '../ui/Input.jsx'
import ProgressRing from '../ui/ProgressRing.jsx'
import { useLocalStorage } from '../../hooks/useLocalStorage.js'

const TARGET = 75

function makeSubject() {
  return { id: crypto.randomUUID(), name: '', attended: 0, total: 0 }
}

function analyze(attended, total) {
  const a = Number(attended) || 0
  const t = Number(total) || 0
  if (t === 0) return { pct: 0, status: 'empty', figure: 0 }

  const pct = (a / t) * 100

  if (pct >= TARGET) {
    // how many classes can be skipped in a row while staying at/above target
    const skip = Math.max(0, Math.floor((a * 100) / TARGET - t))
    return { pct, status: 'safe', figure: skip }
  }

  // how many consecutive classes must be attended to reach target
  const denom = 1 - TARGET / 100
  const needed = Math.ceil(((TARGET / 100) * t - a) / denom)
  return { pct, status: 'short', figure: Math.max(0, needed) }
}

export default function AttendanceCalculator() {
  const [subjects, setSubjects] = useLocalStorage('sta:attendance', [makeSubject()])

  function addSubject() {
    setSubjects((prev) => [...prev, makeSubject()])
  }
  function removeSubject(id) {
    setSubjects((prev) => prev.filter((s) => s.id !== id))
  }
  function update(id, patch) {
    setSubjects((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)))
  }

  const overall = useMemo(() => {
    const totals = subjects.reduce(
      (acc, s) => ({ a: acc.a + (Number(s.attended) || 0), t: acc.t + (Number(s.total) || 0) }),
      { a: 0, t: 0 },
    )
    return totals.t === 0 ? 0 : (totals.a / totals.t) * 100
  }, [subjects])

  return (
    <div className="space-y-6">
      <GlassPanel strong className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-semibold flex items-center gap-2.5">
            <CalendarCheck className="text-focusamber-400" size={24} /> Attendance Calculator
          </h2>
          <p className="text-sm text-current/55 mt-1.5 max-w-md">
            Track attendance per subject against the standard {TARGET}% requirement. See exactly how
            many classes you need — or can safely skip.
          </p>
        </div>
        <div className="text-center shrink-0">
          <p className="data-num text-3xl sm:text-4xl font-bold text-focusamber-400">{overall.toFixed(1)}%</p>
          <p className="text-[11px] uppercase tracking-wide text-current/40 mt-1">Overall attendance</p>
        </div>
      </GlassPanel>

      <div className="grid sm:grid-cols-2 gap-5">
        <AnimatePresence initial={false}>
          {subjects.map((s) => {
            const { pct, status, figure } = analyze(s.attended, s.total)
            const tone = status === 'safe' ? 'teal' : status === 'short' ? 'red' : 'violet'
            return (
              <motion.div
                key={s.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
              >
                <GlassPanel animate={false} className="p-5 flex gap-5 items-center">
                  <ProgressRing size={88} stroke={7} progress={pct} tone={tone}>
                    <span className="data-num text-sm font-semibold">{pct ? pct.toFixed(0) : 0}%</span>
                  </ProgressRing>

                  <div className="flex-1 min-w-0 space-y-2.5">
                    <div className="flex items-center gap-2">
                      <input
                        value={s.name}
                        onChange={(e) => update(s.id, { name: e.target.value })}
                        placeholder="Subject name"
                        aria-label="Subject name"
                        className="bg-transparent font-display font-medium text-sm outline-none border-b border-transparent focus:border-focusamber-500/50 flex-1 min-w-0"
                      />
                      <button
                        onClick={() => removeSubject(s.id)}
                        disabled={subjects.length === 1}
                        aria-label="Remove subject"
                        className="p-1.5 rounded-lg hover:bg-red-400/10 text-current/40 hover:text-red-400 transition-colors disabled:opacity-20"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <Input
                        type="number"
                        min={0}
                        label="Attended"
                        value={s.attended}
                        onChange={(e) => update(s.id, { attended: e.target.value })}
                      />
                      <Input
                        type="number"
                        min={0}
                        label="Total"
                        value={s.total}
                        onChange={(e) => update(s.id, { total: e.target.value })}
                      />
                    </div>

                    {status === 'short' && (
                      <p className="text-xs text-red-400">
                        Attend the next <strong className="data-num">{figure}</strong> class
                        {figure !== 1 ? 'es' : ''} in a row to reach {TARGET}%.
                      </p>
                    )}
                    {status === 'safe' && (
                      <p className="text-xs text-focusteal-400">
                        You can skip up to <strong className="data-num">{figure}</strong> class
                        {figure !== 1 ? 'es' : ''} and stay at or above {TARGET}%.
                      </p>
                    )}
                    {status === 'empty' && <p className="text-xs text-current/30">Enter class counts above.</p>}
                  </div>
                </GlassPanel>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      <Button variant="ghost" icon={Plus} onClick={addSubject}>
        Add subject
      </Button>
    </div>
  )
}
