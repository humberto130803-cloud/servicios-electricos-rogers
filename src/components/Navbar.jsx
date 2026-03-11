import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'Servicios', href: '#servicios' },
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Reseñas', href: '#resenas' },
    { label: 'Contacto', href: '#contacto' },
  ]

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0D0D0D]/95 backdrop-blur-md border-b border-[#C9A84C]/20 shadow-lg shadow-black/50'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-20">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-3">
          <img src="/logo.jpg" alt="Logo" className="h-12 w-12 rounded-full object-cover border border-[#C9A84C]/40" />
          <div className="hidden sm:block">
            <p className="font-heading text-[#C9A84C] text-sm font-semibold leading-tight tracking-widest uppercase">
              Servicios Eléctricos
            </p>
            <p className="font-heading text-white text-xs tracking-widest uppercase opacity-70">
              Roger's
            </p>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-sm text-[#A8A8A8] hover:text-[#C9A84C] transition-colors duration-300 tracking-widest uppercase"
            >
              {link.label}
            </a>
          ))}
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-[#C9A84C] text-[#0D0D0D] font-body text-xs font-semibold tracking-widest uppercase rounded-none hover:bg-[#E8C96A] transition-colors duration-300"
          >
            WhatsApp
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Menú"
        >
          <span className={`block w-6 h-px bg-[#C9A84C] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-px bg-[#C9A84C] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-px bg-[#C9A84C] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2.5' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#0D0D0D]/98 border-t border-[#C9A84C]/20 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-body text-sm text-[#A8A8A8] hover:text-[#C9A84C] transition-colors tracking-widest uppercase"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={siteConfig.business.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 text-center px-5 py-3 bg-[#C9A84C] text-[#0D0D0D] font-body text-xs font-semibold tracking-widest uppercase"
              >
                Solicitar por WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
