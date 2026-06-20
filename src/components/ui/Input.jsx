import React from 'react'

export function Input({ label, hint, className = '', id, ...props }) {
  const inputId = id || `field-${Math.random().toString(36).slice(2, 9)}`
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-xs font-medium text-current/60 tracking-wide">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:border-focusamber-500/60 focus:bg-white/[0.07] transition-colors placeholder:text-current/30 ${className}`}
        {...props}
      />
      {hint && <span className="text-[11px] text-current/40">{hint}</span>}
    </div>
  )
}

export function Select({ label, className = '', id, children, ...props }) {
  const selectId = id || `field-${Math.random().toString(36).slice(2, 9)}`
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={selectId} className="text-xs font-medium text-current/60 tracking-wide">
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={`bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:border-focusamber-500/60 transition-colors ${className}`}
        {...props}
      >
        {children}
      </select>
    </div>
  )
}
