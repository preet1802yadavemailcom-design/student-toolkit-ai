import React from 'react'
import { motion } from 'framer-motion'
import { Target } from 'lucide-react'
import ThemeToggle from '../ui/ThemeToggle.jsx'
import Button from '../ui/Button.jsx'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50">
      <div className="glass border-x-0 border-t-0 rounded-none">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5 group">
            <motion.span
              className="relative flex items-center justify-center h-9 w-9 rounded-xl bg-focusamber-500/15 border border-focusamber-500/30"
              whileHover={{ rotate: 8 }}
            >
              <Target size={18} className="text-focusamber-400" strokeWidth={2.25} />
            </motion.span>
            <span className="font-display font-semibold text-[15px] sm:text-base tracking-tight">
              Student Toolkit <span className="text-focusamber-400">AI</span>
            </span>
          </a>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <Button
              as="a"
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              size="sm"
              className="hidden sm:inline-flex"
            >
              Built for Digital Heroes
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
