import React, { useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2, GraduationCap, Layers } from 'lucide-react'
import GlassPanel from '../ui/GlassPanel.jsx'
import Button from '../ui/Button.jsx'
import { Input, Select } from '../ui/Input.jsx'
import { useLocalStorage } from '../../hooks/useLocalStorage.js'
import { GRADE_POINTS, makeSemester, makeSubject, calcSGPA, calcCGPA, classify } from '../../utils/gpaUtils.js'

const TONE_TEXT = {
  teal: 'text-focusteal-400 bg-focusteal-400/10 border-focusteal-400/25',
  amber: 'text-focusamber-400 bg-focusamber-400/10 border-focusamber-400/25',
  violet: 'text-focusviolet-400 bg-focusviolet-400/10 border-focusviolet-400/25',
  red: 'text-red-400 bg-red-400/10 border-red-400/25',
}

export default function GpaCalculator() {
  const [semesters, setSemesters] = useLocalStorage('sta:semesters', [makeSemester(1)])

  const cgpa = useMemo(() => calcCGPA(semesters), [semesters])
  const totalCredits = useMemo(
    () => semesters.reduce((s, sem) => s + sem.subjects.reduce((a, b) => a + Number(b.credits || 0), 0), 0),
    [semesters],
  )
  const badge = classify(cgpa)

  function addSemester() {
    setSemesters((prev) => [...prev, makeSemester(prev.length + 1)])
  }

  function removeSemester(id) {
    setSemesters((prev) => prev.filter((s) => s.id !== id))
  }

  function updateSemesterLabel(id, label) {
    setSemesters((prev) => prev.map((s) => (s.id === id ? { ...s, label } : s)))
  }

  function addSubject(semId) {
    setSemesters((prev) => prev.map((s) => (s.id === semId ? { ...s, subjects: [...s.subjects, makeSubject()] } : s)))
  }

  function removeSubject(semId, subId) {
    setSemesters((prev) =>
      prev.map((s) => (s.id === semId ? { ...s, subjects: s.subjects.filter((sub) => sub.id !== subId) } : s)),
    )
  }

  function updateSubject(semId, subId, patch) {
    setSemesters((prev) =>
      prev.map((s) =>
        s.id === semId
          ? { ...s, subjects: s.subjects.map((sub) => (sub.id === subId ? { ...sub, ...patch } : sub)) }
          : s,
      ),
    )
  }

  return (
    <div className="space-y-6">
      <GlassPanel strong className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-semibold flex items-center gap-2.5">
            <GraduationCap className="text-focusamber-400" size={24} /> SGPA / CGPA Calculator
          </h2>
          <p className="text-sm text-current/55 mt-1.5">
            Add every semester, list each subject's credits and grade — your CGPA updates instantly.
          </p>
        </div>
        <div className="flex items-center gap-6 sm:gap-8 shrink-0">
          <div className="text-center">
            <p className="data-num text-3xl sm:text-4xl font-bold text-focusamber-400">{cgpa.toFixed(2)}</p>
            <p className="text-[11px] uppercase tracking-wide text-current/40 mt-1">Overall CGPA</p>
          </div>
          <div className={`px-3 py-1.5 rounded-lg border text-xs font-medium ${TONE_TEXT[badge.tone]}`}>
            {badge.label}
          </div>
        </div>
      </GlassPanel>

      <AnimatePresence initial={false}>
        {semesters.map((sem, semIndex) => {
          const sgpa = calcSGPA(sem.subjects)
          return (
            <motion.div
              key={sem.id}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <GlassPanel animate={false} className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
                  <div className="flex items-center gap-2.5 flex-1 min-w-[180px]">
                    <Layers size={16} className="text-current/40 shrink-0" />
                    <input
                      value={sem.label}
                      onChange={(e) => updateSemesterLabel(sem.id, e.target.value)}
                      aria-label={`Semester ${semIndex + 1} name`}
                      className="bg-transparent font-display font-semibold text-base outline-none border-b border-transparent focus:border-focusamber-500/50 w-full"
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="data-num text-sm font-semibold text-focusteal-400">
                      SGPA {sgpa.toFixed(2)}
                    </span>
                    {semesters.length > 1 && (
                      <button
                        onClick={() => removeSemester(sem.id)}
                        aria-label={`Remove ${sem.label}`}
                        className="p-1.5 rounded-lg hover:bg-red-400/10 text-current/40 hover:text-red-400 transition-colors"
                      >
                        <Trash2 size={15} />
                      </button>
                    )}
                  </div>
                </div>

                <div className="space-y-2.5">
                  {sem.subjects.map((sub) => (
                    <div
                      key={sub.id}
                      className="grid grid-cols-[1fr_70px_100px_32px] sm:grid-cols-[1fr_90px_140px_36px] gap-2 items-end"
                    >
                      <Input
                        placeholder="Subject name"
                        value={sub.name}
                        onChange={(e) => updateSubject(sem.id, sub.id, { name: e.target.value })}
                        aria-label="Subject name"
                      />
                      <Input
                        type="number"
                        min={0}
                        max={10}
                        placeholder="Credits"
                        value={sub.credits}
                        onChange={(e) => updateSubject(sem.id, sub.id, { credits: e.target.value })}
                        aria-label="Credits"
                      />
                      <Select
                        value={sub.grade}
                        onChange={(e) => updateSubject(sem.id, sub.id, { grade: Number(e.target.value) })}
                        aria-label="Grade"
                      >
                        {GRADE_POINTS.map((g) => (
                          <option key={g.label} value={g.value} className="bg-midnight-800">
                            {g.label} ({g.value})
                          </option>
                        ))}
                      </Select>
                      <button
                        onClick={() => removeSubject(sem.id, sub.id)}
                        disabled={sem.subjects.length === 1}
                        aria-label="Remove subject"
                        className="p-2 rounded-lg hover:bg-red-400/10 text-current/40 hover:text-red-400 transition-colors disabled:opacity-20 disabled:pointer-events-none mb-[1px]"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))}
                </div>

                <Button variant="subtle" size="sm" icon={Plus} className="mt-4" onClick={() => addSubject(sem.id)}>
                  Add subject
                </Button>
              </GlassPanel>
            </motion.div>
          )
        })}
      </AnimatePresence>

      <div className="flex items-center justify-between flex-wrap gap-3">
        <Button variant="ghost" icon={Plus} onClick={addSemester}>
          Add semester
        </Button>
        <p className="text-xs text-current/40">
          {semesters.length} semester{semesters.length !== 1 ? 's' : ''} · {totalCredits} total credits · saved
          automatically
        </p>
      </div>
    </div>
  )
}
