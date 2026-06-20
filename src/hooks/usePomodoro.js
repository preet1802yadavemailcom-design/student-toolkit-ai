import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocalStorage } from './useLocalStorage.js'

const DEFAULT_SETTINGS = { focusMinutes: 25, breakMinutes: 5, longBreakMinutes: 15, sessionsBeforeLongBreak: 4 }

function notify(title, body) {
  if (typeof Notification === 'undefined') return
  if (Notification.permission === 'granted') {
    new Notification(title, { body, icon: '/favicon.svg' })
  }
}

function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.frequency.value = 880
    gain.gain.setValueAtTime(0.0001, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.5)
    osc.start()
    osc.stop(ctx.currentTime + 0.5)
  } catch {
    // AudioContext may be blocked before first user gesture — ignore.
  }
}

export function usePomodoro() {
  const [settings, setSettings] = useLocalStorage('sta:pomodoro-settings', DEFAULT_SETTINGS)
  const [mode, setMode] = useState('focus') // 'focus' | 'break' | 'longBreak'
  const [secondsLeft, setSecondsLeft] = useState(settings.focusMinutes * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [sessionsCompleted, setSessionsCompleted] = useLocalStorage('sta:pomodoro-sessions', 0)
  const intervalRef = useRef(null)

  const durationFor = useCallback(
    (m) =>
      m === 'focus'
        ? settings.focusMinutes * 60
        : m === 'break'
        ? settings.breakMinutes * 60
        : settings.longBreakMinutes * 60,
    [settings],
  )

  // Keep the displayed time in sync if settings change while idle.
  useEffect(() => {
    if (!isRunning) setSecondsLeft(durationFor(mode))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settings])

  useEffect(() => {
    if (!isRunning) return undefined
    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          handleCycleComplete()
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(intervalRef.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning, mode, settings])

  function handleCycleComplete() {
    beep()
    if (mode === 'focus') {
      const nextCompleted = sessionsCompleted + 1
      setSessionsCompleted(nextCompleted)
      const isLong = nextCompleted % settings.sessionsBeforeLongBreak === 0
      const nextMode = isLong ? 'longBreak' : 'break'
      notify('Focus session complete', isLong ? 'Time for a longer break.' : 'Take a short break.')
      switchMode(nextMode)
    } else {
      notify('Break over', 'Ready for another focus session?')
      switchMode('focus')
    }
  }

  function switchMode(nextMode) {
    setMode(nextMode)
    setSecondsLeft(durationFor(nextMode))
    setIsRunning(false)
  }

  function start() {
    if (typeof Notification !== 'undefined' && Notification.permission === 'default') {
      Notification.requestPermission()
    }
    setIsRunning(true)
  }
  function pause() {
    setIsRunning(false)
  }
  function reset() {
    setIsRunning(false)
    setSecondsLeft(durationFor(mode))
  }
  function skip() {
    handleCycleComplete()
  }

  const total = durationFor(mode)
  const progress = total === 0 ? 0 : ((total - secondsLeft) / total) * 100

  return {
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
  }
}
