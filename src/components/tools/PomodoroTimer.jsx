import React, { useState } from 'react'
import { Play, Pause, RotateCcw, SkipForward, Timer, Bell, BellOff, Settings2 } from 'lucide-react'
import GlassPanel from '../ui/GlassPanel.jsx'
import Button from '../ui/Button.jsx'
import { Input } from '../ui/Input.jsx'
import ProgressRing from '../ui/ProgressRing.jsx'
import { usePomodoro } from '../../hooks/usePomodoro.js'

const MODE_META = {
  focus: { label: 'Focus', tone: 'amber' },
  break: { label: 'Short break', tone: 'teal' },
  longBreak: { label: 'Long break', tone: 'violet' },
}

export default function PomodoroTimer() {
  const {
    mode,
    secondsLeft,
    isRunning,
    sessionsCompleted,
    settings,
    setSettings,
    progress,
    start,
    pause,
    reset,
    skip,
    switchMode,
  } = usePomodoro()
  const [showSettings, setShowSettings] = useState(false)

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const secs = String(secondsLeft % 60).padStart(2, '0')
  const meta = MODE_META[mode]
  const notifSupported = typeof Notification !== 'undefined'
  const notifGranted = notifSupported && Notification.permission === 'granted'

  return (
    <div className="space-y-6">
      <GlassPanel strong className="p-6 sm:p-8">
        <div className="flex items-center justify-between flex-wrap gap-3 mb-2">
          <h2 className="font-display text-xl sm:text-2xl font-semibold flex items-center gap-2.5">
            <Timer className="text-focusamber-400" size={24} /> Pomodoro Study Timer
          </h2>
          <div className="flex items-center gap-2">
            <span
              className="text-xs px-2.5 py-1 rounded-full border border-white/10 text-current/50 inline-flex items-center gap-1.5"
              title={notifGranted ? 'Browser notifications enabled' : 'Notifications off — allow them when prompted'}
            >
              {notifGranted ? <Bell size={12} /> : <BellOff size={12} />}
              {notifGranted ? 'Notifications on' : 'Notifications off'}
            </span>
            <button
              onClick={() => setShowSettings((v) => !v)}
              aria-expanded={showSettings}
              aria-label="Timer settings"
              className="p-2 rounded-lg hover:bg-white/5 text-current/50 hover:text-current transition-colors"
            >
              <Settings2 size={16} />
            </button>
          </div>
        </div>
        <p className="text-sm text-current/55">
          Default 25/5 cycle, fully customizable. A browser notification fires the moment a
          session ends — even if this tab isn't focused.
        </p>
      </GlassPanel>

      {showSettings && (
        <GlassPanel animate={false} className="p-5 sm:p-6 grid sm:grid-cols-4 gap-4">
          <Input
            type="number"
            min={1}
            max={120}
            label="Focus (min)"
            value={settings.focusMinutes}
            onChange={(e) => setSettings((s) => ({ ...s, focusMinutes: Number(e.target.value) || 1 }))}
          />
          <Input
            type="number"
            min={1}
            max={60}
            label="Short break (min)"
            value={settings.breakMinutes}
            onChange={(e) => setSettings((s) => ({ ...s, breakMinutes: Number(e.target.value) || 1 }))}
          />
          <Input
            type="number"
            min={1}
            max={60}
            label="Long break (min)"
            value={settings.longBreakMinutes}
            onChange={(e) => setSettings((s) => ({ ...s, longBreakMinutes: Number(e.target.value) || 1 }))}
          />
          <Input
            type="number"
            min={1}
            max={12}
            label="Sessions / long break"
            value={settings.sessionsBeforeLongBreak}
            onChange={(e) => setSettings((s) => ({ ...s, sessionsBeforeLongBreak: Number(e.target.value) || 1 }))}
          />
        </GlassPanel>
      )}

      <GlassPanel animate={false} className="p-8 sm:p-12 flex flex-col items-center gap-7">
        <div className="flex items-center gap-2">
          {Object.entries(MODE_META).map(([key, m]) => (
            <button
              key={key}
              onClick={() => switchMode(key)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                mode === key
                  ? 'border-focusamber-500/40 bg-focusamber-500/15 text-focusamber-400'
                  : 'border-white/10 text-current/40 hover:text-current/70'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <ProgressRing size={240} stroke={12} progress={progress} tone={meta.tone}>
          <div className="flex flex-col items-center">
            <span className="data-num text-5xl sm:text-6xl font-bold">
              {mins}:{secs}
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-current/40 mt-2">{meta.label}</span>
          </div>
        </ProgressRing>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="lg" icon={RotateCcw} onClick={reset} aria-label="Reset timer" />
          {isRunning ? (
            <Button size="lg" icon={Pause} onClick={pause} className="px-8">
              Pause
            </Button>
          ) : (
            <Button size="lg" icon={Play} onClick={start} className="px-8">
              Start
            </Button>
          )}
          <Button variant="ghost" size="lg" icon={SkipForward} onClick={skip} aria-label="Skip to next" />
        </div>

        <p className="text-xs text-current/40">
          <span className="data-num font-semibold text-current/60">{sessionsCompleted}</span> focus session
          {sessionsCompleted !== 1 ? 's' : ''} completed today
        </p>
      </GlassPanel>
    </div>
  )
}
