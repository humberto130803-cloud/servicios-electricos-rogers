import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

function Stars({ count }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-[#C9A84C] text-sm">★</span>
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section
      id="resenas"
      className="relative py-28 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=60')`,
        }}
      />
      <div className="absolute inset-0 bg-[#0D0D0D]/93" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-body text-[#C9A84C] text-xs tracking-[0.3em] uppercase mb-4"
          >
            Lo Que Dicen Nuestros Clientes
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-3xl sm:text-4xl text-white mb-2"
          >
            <span className="text-[#C9A84C]">4.9★</span> en Google
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-body text-[#A8A8A8] text-sm"
          >
            Calificación promedio basada en reseñas reales de clientes panameños
          </motion.p>
        </div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-[#1A1A1A] border border-[#C9A84C]/15 p-8 relative"
            >
              {/* Quote mark */}
              <div className="absolute top-6 right-8 font-heading text-6xl text-[#C9A84C]/10 leading-none select-none">
                "
              </div>

              <Stars count={review.rating} />

              <blockquote className="font-body text-[#F5F0E8] text-sm leading-relaxed mt-4 mb-6 italic">
                "{review.text}"
              </blockquote>

              <div className="border-t border-[#C9A84C]/10 pt-4">
                <p className="font-heading text-[#C9A84C] text-sm font-semibold">{review.name}</p>
                <p className="font-body text-[#A8A8A8] text-xs mt-1">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="font-body text-[#A8A8A8] text-xs tracking-widest uppercase">
            Verificado en Google Business Profile
          </p>
        </motion.div>
      </div>
    </section>
  )
}
