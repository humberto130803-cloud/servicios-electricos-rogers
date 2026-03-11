import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1600&q=80')`,
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#0D0D0D]/85" />
      {/* Gold vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/60 via-transparent to-[#0D0D0D]/90" />

      {/* Decorative gold line left */}
      <div className="absolute left-8 top-1/4 bottom-1/4 w-px bg-gradient-to-b from-transparent via-[#C9A84C]/60 to-transparent hidden lg:block" />
      {/* Decorative gold line right */}
      <div className="absolute right-8 top-1/4 bottom-1/4 w-px bg-gradient-to-b from-transparent via-[#C9A84C]/60 to-transparent hidden lg:block" />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-body text-[#C9A84C] text-xs tracking-[0.3em] uppercase mb-6"
        >
          ⭐ 4.9 en Google · Panamá
        </motion.p>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-heading text-4xl sm:text-5xl md:text-7xl text-white leading-tight mb-6"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          Soluciones Eléctricas
          <br />
          <span className="text-[#C9A84C]">de Confianza</span>
        </motion.h1>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex items-center justify-center gap-4 mb-6"
        >
          <div className="h-px w-16 bg-[#C9A84C]/60" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]" />
          <div className="h-px w-16 bg-[#C9A84C]/60" />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="font-body text-[#F5F0E8]/80 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Electricista profesional especializado en resolver problemas complejos
          que otros técnicos no han podido solucionar. Servicio a domicilio en
          Ciudad de Panamá.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#C9A84C] text-[#0D0D0D] font-body font-semibold text-sm tracking-widest uppercase hover:bg-[#E8C96A] transition-all duration-300"
          >
            <span>Solicitar Servicio</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
          <a
            href="tel:64836212"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 border border-[#C9A84C]/50 text-[#C9A84C] font-body font-semibold text-sm tracking-widest uppercase hover:border-[#C9A84C] hover:bg-[#C9A84C]/10 transition-all duration-300"
          >
            📞 6483-6212
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-body text-[#A8A8A8] text-xs tracking-widest uppercase">Explorar</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-px h-8 bg-gradient-to-b from-[#C9A84C] to-transparent"
          />
        </motion.div>
      </div>
    </section>
  )
}
