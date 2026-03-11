import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function CTA() {
  return (
    <section
      className="relative py-28 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1600&q=70')`,
        }}
      />
      <div className="absolute inset-0 bg-[#0D0D0D]/88" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-body text-[#C9A84C] text-xs tracking-[0.3em] uppercase mb-4"
        >
          ¿Listo para resolver tu problema eléctrico?
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-heading text-3xl sm:text-5xl text-white mb-6 leading-tight"
        >
          Contáctanos Hoy
          <br />
          <span className="text-[#C9A84C]">Sin Compromiso</span>
        </motion.h2>

        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-16 bg-[#C9A84C]/60" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]" />
          <div className="h-px w-16 bg-[#C9A84C]/60" />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="font-body text-[#F5F0E8]/75 text-base mb-10 leading-relaxed"
        >
          Cuéntanos tu problema eléctrico y te damos un presupuesto rápido y transparente.
          Sin costos ocultos, sin sorpresas.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-3 px-10 py-4 bg-[#C9A84C] text-[#0D0D0D] font-body font-bold text-sm tracking-widest uppercase hover:bg-[#E8C96A] transition-all duration-300"
          >
            <span>Solicitar Servicio</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
          <a
            href="tel:64836212"
            className="inline-flex items-center justify-center gap-3 px-10 py-4 border border-[#F5F0E8]/30 text-[#F5F0E8] font-body text-sm tracking-widest uppercase hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all duration-300"
          >
            📞 {siteConfig.business.phone}
          </a>
        </motion.div>
      </div>
    </section>
  )
}
