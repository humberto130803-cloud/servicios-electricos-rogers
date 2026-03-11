import { motion } from 'framer-motion'
import {
  FaPlug,
  FaBolt,
  FaHome,
  FaWrench,
  FaTools,
  FaSearch,
} from 'react-icons/fa'
import siteConfig from '../siteConfig'

const iconMap = { FaPlug, FaBolt, FaHome, FaWrench, FaTools, FaSearch }

export default function Services() {
  return (
    <section
      id="servicios"
      className="relative py-28 bg-[#1A1A1A] overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-5 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=60')`,
        }}
      />
      <div className="absolute inset-0 bg-[#1A1A1A]/90" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-body text-[#C9A84C] text-xs tracking-[0.3em] uppercase mb-4"
          >
            Nuestros Servicios
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-3xl sm:text-4xl text-white mb-4"
          >
            Especialistas en <span className="text-[#C9A84C]">Cada Servicio</span>
          </motion.h2>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-[#C9A84C]/40" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]" />
            <div className="h-px w-16 bg-[#C9A84C]/40" />
          </div>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon]
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative bg-[#0D0D0D] border border-[#C9A84C]/10 p-8 hover:border-[#C9A84C]/40 transition-all duration-500"
              >
                {/* Top gold line */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="w-12 h-12 flex items-center justify-center border border-[#C9A84C]/30 mb-6 group-hover:border-[#C9A84C] group-hover:bg-[#C9A84C]/10 transition-all duration-300">
                  {Icon && <Icon className="text-[#C9A84C] text-xl" />}
                </div>
                <h3 className="font-heading text-white text-base font-semibold mb-3">
                  {service.title}
                </h3>
                <p className="font-body text-[#A8A8A8] text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-14"
        >
          <p className="font-body text-[#A8A8A8] text-sm mb-5">
            ¿No encuentras tu servicio? Contáctanos — resolvemos cualquier problema eléctrico.
          </p>
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#C9A84C] text-[#0D0D0D] font-body text-sm font-semibold tracking-widest uppercase hover:bg-[#E8C96A] transition-colors duration-300"
          >
            Solicitar Presupuesto
          </a>
        </motion.div>
      </div>
    </section>
  )
}
