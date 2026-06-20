import React from 'react'
import { motion } from 'framer-motion'

export default function ToolDock({ tools, active, onChange }) {
  return (
    <div
      role="tablist"
      aria-label="Toolkit sections"
      className="glass rounded-2xl p-1.5 flex flex-wrap sm:flex-nowrap items-center gap-1 sticky top-[68px] z-40 w-full sm:w-fit mx-auto"
    >
      {tools.map((tool) => {
        const isActive = tool.id === active
        return (
          <button
            key={tool.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tool.id)}
            className={`relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors duration-200 whitespace-nowrap ${
              isActive ? 'text-midnight-950' : 'text-current/60 hover:text-current'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="dock-active"
                className="absolute inset-0 bg-focusamber-500 rounded-xl shadow-amber-glow"
                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
              />
            )}
            <tool.icon size={15} className="relative z-10" strokeWidth={2.25} />
            <span className="relative z-10">{tool.label}</span>
          </button>
        )
      })}
    </div>
  )
}
