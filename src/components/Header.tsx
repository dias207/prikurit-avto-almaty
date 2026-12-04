import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, X, Zap } from 'lucide-react'
import { CONFIG, nav, telLink, waLink } from '../config'
import WhatsAppIcon from './WhatsAppIcon'

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5">
      <div className="mx-auto max-w-6xl rounded-2xl border border-white/10 bg-[#1b1b1b]/85 shadow-2xl backdrop-blur-md">
        <div className="flex h-16 items-center justify-between gap-3 px-3 sm:px-5">
          <a href="#top" className="flex min-w-0 items-center gap-2.5" onClick={() => setOpen(false)}>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent text-white"><Zap size={22} fill="currentColor" /></span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-display text-sm font-black italic text-white">{CONFIG.brand}</span>
              <span className="block truncate text-[11px] text-white/60"><span className="text-emerald-400">{CONFIG.region}</span> · круглосуточно</span>
            </span>
          </a>
          <nav className="hidden items-center gap-6 xl:flex" aria-label="Основная навигация">
            {nav.map(n => <a key={n.id} href={`#${n.id}`} className="text-sm font-semibold text-white/70 transition hover:text-white">{n.label}</a>)}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <a href={telLink} className="hidden text-sm font-bold text-white lg:block">{CONFIG.phoneDisplay}</a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="hidden h-11 w-11 place-items-center rounded-xl bg-[#19D36B] text-[#06210F] sm:grid"><WhatsAppIcon size={20} /></a>
            <a href={telLink} className="btn btn-accent !px-4 !py-2.5 text-xs sm:text-sm"><Phone size={16} /><span className="hidden sm:inline">Позвонить сейчас</span><span className="sm:hidden">Позвонить</span></a>
            <button className="grid h-11 w-11 place-items-center rounded-xl text-white xl:hidden" onClick={() => setOpen(o => !o)} aria-label={open ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={open}>
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-white/10 xl:hidden" aria-label="Мобильная навигация">
              <div className="flex flex-col gap-1 p-3">
                {nav.map(n => <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-lg font-semibold text-white hover:bg-white/5">{n.label}</a>)}
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn mt-2 bg-[#25D366] text-white"><WhatsAppIcon size={18} />WhatsApp</a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
