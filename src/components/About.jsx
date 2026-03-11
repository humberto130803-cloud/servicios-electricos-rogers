import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function About() {
  return (
    <section id="nosotros" className="py-28 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
              <img
                src="/photo1.jpg"
                alt="Trabajo eléctrico profesional"
                className="w-full h-[420px] lg:h-[520px] object-cover"
              />
              {/* Gold frame overlay */}
              <div className="absolute inset-0 border border-[#C9A84C]/30 pointer-events-none" />
            </div>
            {/* Offset gold border decoration */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-[#C9A84C]/20 pointer-events-none hidden lg:block" />

            {/* Stats badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute -bottom-6 -left-6 bg-[#C9A84C] p-6 hidden lg:block"
            >
              <p className="font-heading text-[#0D0D0D] text-3xl font-bold">4.9★</p>
              <p className="font-body text-[#0D0D0D]/80 text-xs tracking-widest uppercase">Google Reviews</p>
            </motion.div>
          </motion.div>

          {/* Content column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-body text-[#C9A84C] text-xs tracking-[0.3em] uppercase mb-4">
              Sobre Nosotros
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl text-white mb-6 leading-tight">
              El Electricista que Resuelve
              <span className="text-[#C9A84C]"> Lo que Otros No Pueden</span>
            </h2>

            <div className="h-px w-16 bg-[#C9A84C]/60 mb-8" />

            <p className="font-body text-[#A8A8A8] text-base leading-relaxed mb-6">
              Roger es un técnico electricista con una reputación construida caso por caso. Su
              especialidad va más allá de las reparaciones convencionales — se destaca en la
              resolución de fallas crónicas y cortocircuitos que han puesto a prueba a otros
              profesionales.
            </p>
            <p className="font-body text-[#A8A8A8] text-base leading-relaxed mb-10">
              Con una calificación de <span className="text-[#C9A84C] font-semibold">4.9 estrellas en Google</span> y
              clientes que lo recomiendan de forma directa y personal, Roger ofrece algo que hoy
              escasea: un servicio eléctrico de confianza, puntual y orientado a resultados reales.
            </p>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {[
                'Diagnóstico preciso y confiable',
                'Soluciones para problemas complejos',
                'Servicio a domicilio en Panamá',
                'Garantía en todos los trabajos',
              ].map((feat, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-[#C9A84C] text-lg">✦</span>
                  <span className="font-body text-[#F5F0E8] text-sm">{feat}</span>
                </div>
              ))}
            </div>

            <a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-7 py-4 bg-transparent border border-[#C9A84C] text-[#C9A84C] font-body text-sm font-semibold tracking-widest uppercase hover:bg-[#C9A84C] hover:text-[#0D0D0D] transition-all duration-300"
            >
              Contactar a Roger
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
