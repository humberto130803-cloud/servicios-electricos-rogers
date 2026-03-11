import siteConfig from '../siteConfig'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#0A0A0A] border-t border-[#C9A84C]/10 py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.jpg" alt="Logo" className="h-10 w-10 rounded-full object-cover border border-[#C9A84C]/30" />
              <div>
                <p className="font-heading text-[#C9A84C] text-sm tracking-widest uppercase">Servicios Eléctricos</p>
                <p className="font-heading text-white text-xs tracking-widest uppercase opacity-60">Roger's</p>
              </div>
            </div>
            <p className="font-body text-[#A8A8A8] text-sm leading-relaxed max-w-xs">
              Electricista profesional en Ciudad de Panamá. Soluciones confiables para hogares y negocios.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="font-heading text-[#C9A84C] text-xs tracking-[0.25em] uppercase mb-4">Navegación</p>
            <ul className="space-y-2">
              {['Servicios', 'Nosotros', 'Reseñas', 'Contacto'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace('ñ', 'n').replace('é', 'e')}`}
                    className="font-body text-[#A8A8A8] text-sm hover:text-[#C9A84C] transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-heading text-[#C9A84C] text-xs tracking-[0.25em] uppercase mb-4">Contacto</p>
            <ul className="space-y-2">
              <li>
                <a href="tel:64836212" className="font-body text-[#A8A8A8] text-sm hover:text-[#C9A84C] transition-colors">
                  📞 {siteConfig.business.phone}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.business.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-[#A8A8A8] text-sm hover:text-[#C9A84C] transition-colors"
                >
                  💬 WhatsApp
                </a>
              </li>
              <li>
                <p className="font-body text-[#A8A8A8] text-sm">
                  📍 {siteConfig.business.address.city}
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#C9A84C]/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-[#A8A8A8] text-xs">
            © {year} {siteConfig.business.name}. Todos los derechos reservados.
          </p>
          <a
            href="https://axiomsais.org"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-[#A8A8A8]/60 text-xs hover:text-[#C9A84C] transition-colors"
          >
            Desarrollado por Axiom Software & AI Solutions
          </a>
        </div>
      </div>
    </footer>
  )
}
