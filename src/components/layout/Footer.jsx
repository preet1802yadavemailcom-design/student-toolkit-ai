import React from 'react'
import { Target, Mail } from 'lucide-react'
import Button from '../ui/Button.jsx'

// ⚠️ Update these before deploying — see README "Before You Deploy" section.
const AUTHOR_NAME = 'Preet Yadav'
const AUTHOR_EMAIL = 'preet1802yadavemailcom@gmail.com'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
        <div className="flex flex-col items-center text-center gap-6">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="flex items-center justify-center h-9 w-9 rounded-xl bg-focusamber-500/15 border border-focusamber-500/30">
              <Target size={18} className="text-focusamber-400" strokeWidth={2.25} />
            </span>
            <span className="font-display font-semibold tracking-tight">
              Student Toolkit <span className="text-focusamber-400">AI</span>
            </span>
          </a>

          <p className="text-sm text-current/50 max-w-md">
            Built solo, end to end — calculators, timers, and notes, all running locally in
            your browser. No accounts, no servers, no tracking.
          </p>

          <Button
            as="a"
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="md"
          >
            Built for Digital Heroes
          </Button>

          <div className="w-full max-w-md h-px bg-white/10" />

          <div className="flex flex-col items-center gap-2">
            <p className="font-display font-semibold text-base">{AUTHOR_NAME}</p>
            <a
              href={`mailto:${AUTHOR_EMAIL}`}
              className="text-sm text-current/60 hover:text-focusamber-400 transition-colors inline-flex items-center gap-1.5"
            >
              <Mail size={14} /> {AUTHOR_EMAIL}
            </a>
          </div>

          <p className="text-[11px] text-current/30 mt-2">
            © {new Date().getFullYear()} {AUTHOR_NAME}. Built with React, Vite &amp; Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  )
}
