import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2, StickyNote, Check } from 'lucide-react'
import GlassPanel from '../ui/GlassPanel.jsx'
import Button from '../ui/Button.jsx'
import { useLocalStorage } from '../../hooks/useLocalStorage.js'

function timeAgo(ts) {
  const diff = Date.now() - ts
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  return `${days}d ago`
}

export default function QuickNotes() {
  const [notes, setNotes] = useLocalStorage('sta:notes', [])
  const [savedFlash, setSavedFlash] = useState(null)

  function addNote() {
    const note = { id: crypto.randomUUID(), title: '', body: '', updatedAt: Date.now() }
    setNotes((prev) => [note, ...prev])
  }

  function updateNote(id, patch) {
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, ...patch, updatedAt: Date.now() } : n)))
    setSavedFlash(id)
    window.clearTimeout(updateNote._t)
    updateNote._t = window.setTimeout(() => setSavedFlash(null), 900)
  }

  function deleteNote(id) {
    setNotes((prev) => prev.filter((n) => n.id !== id))
  }

  return (
    <div className="space-y-6">
      <GlassPanel strong className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-semibold flex items-center gap-2.5">
            <StickyNote className="text-focusamber-400" size={24} /> Quick Notes
          </h2>
          <p className="text-sm text-current/55 mt-1.5">
            Jot something down mid-lecture. Every keystroke saves automatically — nothing to lose.
          </p>
        </div>
        <Button icon={Plus} onClick={addNote} className="shrink-0">
          New note
        </Button>
      </GlassPanel>

      {notes.length === 0 ? (
        <GlassPanel animate={false} className="p-10 text-center text-current/40">
          <StickyNote size={28} className="mx-auto mb-3 opacity-40" />
          No notes yet — click "New note" to start.
        </GlassPanel>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence initial={false}>
            {notes.map((note) => (
              <motion.div
                key={note.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.25 }}
              >
                <GlassPanel animate={false} className="p-4 flex flex-col h-full min-h-[180px]">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <input
                      value={note.title}
                      onChange={(e) => updateNote(note.id, { title: e.target.value })}
                      placeholder="Untitled note"
                      aria-label="Note title"
                      className="bg-transparent font-display font-semibold text-sm outline-none flex-1 min-w-0 placeholder:text-current/30"
                    />
                    <button
                      onClick={() => deleteNote(note.id)}
                      aria-label="Delete note"
                      className="p-1 rounded-lg hover:bg-red-400/10 text-current/30 hover:text-red-400 transition-colors shrink-0"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <textarea
                    value={note.body}
                    onChange={(e) => updateNote(note.id, { body: e.target.value })}
                    placeholder="Start typing…"
                    aria-label="Note content"
                    className="bg-transparent text-sm outline-none flex-1 resize-none placeholder:text-current/25 leading-relaxed"
                  />
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/5">
                    <span className="text-[10px] text-current/30">{timeAgo(note.updatedAt)}</span>
                    <AnimatePresence>
                      {savedFlash === note.id && (
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="text-[10px] text-focusteal-400 inline-flex items-center gap-1"
                        >
                          <Check size={10} /> Saved
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                </GlassPanel>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}
