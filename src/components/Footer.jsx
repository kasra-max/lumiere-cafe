import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const Footer = () => {
  const { t } = useTranslation()

  return (
    <footer className="bg-[#0d0d1a] border-t border-[#c8a96e]/20 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Col 1 — Logo & Description */}
          <div>
            <Link to="/" className="text-[#c8a96e] text-2xl font-bold">
              ☕ Lumière
            </Link>
            <p className="mt-3 text-[#888888] text-sm leading-relaxed">
              A taste of Paris in every cup. Artisan coffee, freshly baked pastries, and warm French hospitality.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4 mt-4">
              {['Instagram', 'Facebook', 'TripAdvisor'].map((s) => (
                <a key={s} href="#" className="text-[#888888] hover:text-[#c8a96e] text-xs transition-colors">
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <h3 className="text-[#c8a96e] font-semibold mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h3>
            <div className="flex flex-col gap-2">
              {[
                { path: '/', label: t('nav.home') },
                { path: '/menu', label: t('nav.menu') },
                { path: '/about', label: t('nav.about') },
                { path: '/reserve', label: t('nav.reserve') },
                { path: '/contact', label: t('nav.contact') },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-[#888888] hover:text-[#f9f5ee] text-sm transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Col 3 — Contact Info */}
          <div>
            <h3 className="text-[#c8a96e] font-semibold mb-4 text-sm uppercase tracking-wider">
              Contact
            </h3>
            <div className="flex flex-col gap-2 text-[#888888] text-sm">
              <p>📍 {t('contact.address')}</p>
              <p>🕐 {t('contact.hours')}</p>
              <p>📞 +33 1 23 45 67 89</p>
              <p>✉️ hello@lumiere-cafe.fr</p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#c8a96e]/10 mt-8 pt-6 text-center text-[#888888] text-xs">
          © 2024 Lumière Café. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer