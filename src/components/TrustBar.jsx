import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function TrustBar() {
  return (
    <section className="bg-[#C9A84C] py-6">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 divide-x-0 md:divide-x divide-[#0D0D0D]/20">
          {siteConfig.trustPoints.map((point, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center md:px-8"
            >
              <p className="font-heading text-[#0D0D0D] text-2xl font-bold">{point.value}</p>
              <p className="font-body text-[#0D0D0D]/70 text-xs tracking-widest uppercase mt-1">{point.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
