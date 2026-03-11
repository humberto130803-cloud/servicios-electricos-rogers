import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function Location() {
  return (
    <section id="contacto" className="py-28 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Info column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-body text-[#C9A84C] text-xs tracking-[0.3em] uppercase mb-4">
              Ubicación & Contacto
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl text-white mb-8 leading-tight">
              Visítanos o
              <span className="text-[#C9A84C]"> Contáctanos</span>
            </h2>

            <div className="space-y-6">
              {/* Address */}
              <div className="flex gap-4">
                <div className="w-10 h-10 flex-shrink-0 border border-[#C9A84C]/30 flex items-center justify-center">
                  <span className="text-[#C9A84C]">📍</span>
                </div>
                <div>
                  <p className="font-heading text-[#C9A84C] text-xs tracking-widest uppercase mb-1">Dirección</p>
                  <p className="font-body text-[#F5F0E8] text-sm leading-relaxed">
                    {siteConfig.business.address.full}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="w-10 h-10 flex-shrink-0 border border-[#C9A84C]/30 flex items-center justify-center">
                  <span className="text-[#C9A84C]">📞</span>
                </div>
                <div>
                  <p className="font-heading text-[#C9A84C] text-xs tracking-widest uppercase mb-1">Teléfono</p>
                  <a
                    href={`tel:${siteConfig.business.phone.replace('-', '')}`}
                    className="font-body text-[#F5F0E8] text-sm hover:text-[#C9A84C] transition-colors"
                  >
                    {siteConfig.business.phone}
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <div className="w-10 h-10 flex-shrink-0 border border-[#C9A84C]/30 flex items-center justify-center">
                  <span className="text-[#C9A84C]">🕐</span>
                </div>
                <div>
                  <p className="font-heading text-[#C9A84C] text-xs tracking-widest uppercase mb-2">Horario</p>
                  <div className="space-y-1">
                    {siteConfig.hours.map((h, i) => (
                      <div key={i} className="flex justify-between gap-8">
                        <span className="font-body text-[#A8A8A8] text-sm">{h.day}</span>
                        <span className="font-body text-[#F5F0E8] text-sm">{h.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp button */}
            <div className="mt-10">
              <a
                href={siteConfig.business.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] text-white font-body text-sm font-semibold tracking-wide hover:bg-[#22c55e] transition-colors duration-300"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Escribir por WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Map column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="border border-[#C9A84C]/20 overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125587.60553897437!2d-79.5796!3d8.9938!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca8f5f7d5e445%3A0x8cd2b95ba2f25a10!2sCiudad%20Jard%C3%ADn%2C%20Panam%C3%A1!5e0!3m2!1ses!2spa!4v1700000000000!5m2!1ses!2spa"
                width="100%"
                height="400"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Servicios Eléctricos Roger's"
              />
            </div>
            <p className="font-body text-[#A8A8A8] text-xs mt-3 text-center">
              Ciudad Jardín, Panamá · Servicio a domicilio disponible
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
