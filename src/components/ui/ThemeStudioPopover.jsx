import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Sun, Moon, RotateCcw, Sparkles } from 'lucide-react'
import { STUDIO_PALETTES, useTheme } from '../../context/ThemeContext'

export default function ThemeStudioPopover({ open, onClose }) {
  const { isDark, toggleTheme, palette, setPalette, geometry, setGeometry } = useTheme()
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target) && !e.target.closest('[data-studio-trigger]')) {
        onClose()
      }
    }
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: -8, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.96 }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          role="dialog"
          aria-label="Design studio customizer"
          className="fixed right-4 sm:right-6 top-[72px] z-[60] w-72 rounded-2xl bg-white/95 dark:bg-[#111115]/95 backdrop-blur-xl border border-black/[0.1] dark:border-white/[0.12] shadow-2xl p-4 space-y-4 pointer-events-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-black/[0.06] dark:border-white/[0.08] pb-2.5">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--brand-1)' }} />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0e1422] dark:text-white">
                Design Studio
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setPalette('emerald')
                setGeometry('soft')
                if (isDark) toggleTheme()
              }}
              title="Reset to default style"
              className="inline-flex items-center gap-1 text-[10px] font-mono text-[#586375] dark:text-neutral-400 hover:text-[#0e1422] dark:hover:text-white transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          {/* Mode Toggle */}
          <div className="space-y-1.5">
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#586375] dark:text-neutral-400">
              Canvas Mode
            </div>
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#efede7] dark:bg-white/[0.05]">
              <button
                type="button"
                onClick={() => isDark && toggleTheme()}
                className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  !isDark
                    ? 'bg-white text-[#0e1422] shadow-sm'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                <span>Light Paper</span>
              </button>
              <button
                type="button"
                onClick={() => !isDark && toggleTheme()}
                className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  isDark
                    ? 'bg-[#23242b] text-white shadow-sm'
                    : 'text-[#586375] hover:text-[#0e1422]'
                }`}
              >
                <Moon className="w-3.5 h-3.5 text-sky-400" />
                <span>Dark Studio</span>
              </button>
            </div>
          </div>

          {/* Color Signature Swatches */}
          <div className="space-y-1.5">
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#586375] dark:text-neutral-400">
              Color Binding
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {Object.values(STUDIO_PALETTES).map((p) => {
                const active = palette === p.id
                const dot1 = isDark ? p.darkBrand1 : p.brand1
                const dot2 = isDark ? p.darkBrand3 : p.brand3
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPalette(p.id)}
                    className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl border text-left text-xs transition-all ${
                      active
                        ? 'border-black/25 dark:border-white/30 bg-[#faf9f6] dark:bg-white/[0.08] text-[#0e1422] dark:text-white font-semibold'
                        : 'border-black/[0.07] dark:border-white/[0.08] text-[#586375] dark:text-neutral-400 hover:border-black/20 dark:hover:border-white/20'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span
                        className="h-3.5 w-3.5 rounded-full shrink-0 shadow-sm"
                        style={{ background: `linear-gradient(135deg, ${dot1}, ${dot2})` }}
                      />
                      <span className="truncate text-[11px]">{p.label.split(' ')[1] || p.label}</span>
                    </span>
                    {active && <Check className="w-3 h-3 shrink-0" style={{ color: dot1 }} />}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Geometry Style */}
          <div className="space-y-1.5">
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#586375] dark:text-neutral-400">
              Corner Geometry
            </div>
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#efede7] dark:bg-white/[0.05]">
              <button
                type="button"
                onClick={() => setGeometry('soft')}
                className={`py-1.5 rounded-lg text-xs font-medium transition-all ${
                  geometry === 'soft'
                    ? 'bg-white dark:bg-[#23242b] text-[#0e1422] dark:text-white shadow-sm'
                    : 'text-[#586375] dark:text-neutral-400'
                }`}
              >
                Soft Atelier
              </button>
              <button
                type="button"
                onClick={() => setGeometry('sharp')}
                className={`py-1.5 rounded-md text-xs font-medium transition-all ${
                  geometry === 'sharp'
                    ? 'bg-white dark:bg-[#23242b] text-[#0e1422] dark:text-white shadow-sm'
                    : 'text-[#586375] dark:text-neutral-400'
                }`}
              >
                Sharp Swiss
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
