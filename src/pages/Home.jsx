import Particles from '../components/Particles'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

const Home = () => {
  const { t } = useTranslation()

  const features = [
    { icon: '🥐', title: 'Fresh Daily', desc: 'Baked every morning with love and the finest ingredients.' },
    { icon: '🎷', title: 'Live Jazz', desc: 'Every Friday and Saturday evening, live jazz fills the air.' },
    { icon: '☕', title: 'Artisan Roast', desc: 'Single-origin beans, roasted in-house every week.' },
  ]

  return (
    <div className="pt-16">

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0d0d1a]" />
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #c8a96e 0%, transparent 50%), radial-gradient(circle at 80% 20%, #c8a96e 0%, transparent 40%)' }}
        />
      <Particles />
        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[#c8a96e] text-sm uppercase tracking-[0.3em] mb-4 font-medium">
              Paris · Since 2010
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold text-[#f9f5ee] leading-tight mb-6"
          >
            {t('hero.title')}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-[#888888] text-lg md:text-xl mb-10 max-w-2xl mx-auto"
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/menu"
              className="px-8 py-3 bg-[#c8a96e] text-[#1a1a2e] font-semibold rounded-full hover:bg-[#d4b97e] transition-all duration-300 hover:scale-105"
            >
              {t('hero.cta_menu')}
            </Link>
            <Link
              to="/reserve"
              className="px-8 py-3 border border-[#c8a96e] text-[#c8a96e] font-semibold rounded-full hover:bg-[#c8a96e]/10 transition-all duration-300 hover:scale-105"
            >
              {t('hero.cta_reserve')}
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#c8a96e]/50 text-2xl"
        >
          ↓
        </motion.div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-24 bg-[#16213e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#f9f5ee] mb-4">
              Why Lumière?
            </h2>
            <div className="w-16 h-0.5 bg-[#c8a96e] mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="bg-[#1a1a2e] border border-[#c8a96e]/10 rounded-2xl p-8 hover:border-[#c8a96e]/40 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="text-[#c8a96e] font-semibold text-xl mb-3">{f.title}</h3>
                <p className="text-[#888888] leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA SECTION ── */}
      <section className="py-24 bg-[#1a1a2e]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#f9f5ee] mb-4">
              Ready for a table?
            </h2>
            <p className="text-[#888888] mb-8">
              Book your spot and let us take care of the rest.
            </p>
            <Link
              to="/reserve"
              className="px-10 py-4 bg-[#c8a96e] text-[#1a1a2e] font-semibold rounded-full hover:bg-[#d4b97e] transition-all duration-300 hover:scale-105 inline-block"
            >
              {t('hero.cta_reserve')}
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  )
}

export default Home