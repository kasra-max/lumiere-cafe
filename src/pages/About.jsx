import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

const timeline = [
  { year: '2010', title: 'The Beginning', desc: 'Lumière opened its doors on a quiet street in the 6th arrondissement of Paris.' },
  { year: '2013', title: 'First Award', desc: 'Named "Best Café in Paris" by Le Figaro magazine.' },
  { year: '2016', title: 'Expansion', desc: 'Opened our roastery and began sourcing single-origin beans directly from farmers.' },
  { year: '2019', title: 'Live Music', desc: 'Launched our Friday Jazz Nights, now a beloved Paris tradition.' },
  { year: '2024', title: 'Today', desc: 'Serving over 500 happy customers daily with the same passion as day one.' },
]

const team = [
  { name: 'Marie Dubois', role: 'Head Chef & Founder', emoji: '👩‍🍳' },
  { name: 'Pierre Laurent', role: 'Master Barista', emoji: '☕' },
  { name: 'Sophie Martin', role: 'Pastry Chef', emoji: '🥐' },
]

const values = [
  { icon: '🌿', title: 'Quality', desc: 'We source only the finest ingredients from trusted local and international suppliers.' },
  { icon: '🤝', title: 'Community', desc: 'Lumière is more than a café — it\'s a gathering place for the neighborhood.' },
  { icon: '♻️', title: 'Sustainability', desc: 'From compostable cups to zero-waste baking, we care for our planet.' },
]

const About = () => {
  const { t } = useTranslation()

  return (
    <div className="pt-24 pb-16 min-h-screen">

      {/* ── HERO ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[#c8a96e] text-sm uppercase tracking-[0.3em] mb-3">Est. 2010 — Paris</p>
            <h1 className="text-4xl md:text-5xl font-bold text-[#f9f5ee] mb-6 leading-tight">
              {t('about.title')}
            </h1>
            <p className="text-[#888888] text-lg leading-relaxed mb-4">
              What started as a small corner café in Paris has grown into one of the city's most beloved institutions. Every morning we wake up early, not because we have to, but because we love what we do.
            </p>
            <p className="text-[#888888] leading-relaxed">
              Our philosophy is simple: use the best ingredients, treat every customer like family, and never compromise on taste.
            </p>
            <div className="w-16 h-0.5 bg-[#c8a96e] mt-8" />
          </motion.div>

          {/* Image placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-[#16213e] border border-[#c8a96e]/20 rounded-2xl h-80 flex items-center justify-center overflow-hidden">
              <div className="text-center">
                <div className="text-8xl mb-4">☕</div>
                <p className="text-[#c8a96e] text-sm uppercase tracking-wider">Lumière Café — Paris</p>
              </div>
              {/* Decorative corners */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-[#c8a96e]/40" />
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-[#c8a96e]/40" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-[#c8a96e]/40" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-[#c8a96e]/40" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="bg-[#16213e] py-24 mb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-[#f9f5ee] mb-4">Our Journey</h2>
            <div className="w-16 h-0.5 bg-[#c8a96e] mx-auto" />
          </motion.div>

          <div className="relative">
            {/* Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-[#c8a96e]/20" />

            <div className="flex flex-col gap-10">
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex gap-8 items-start pl-4"
                >
                  {/* Dot */}
                  <div className="relative z-10 w-8 h-8 rounded-full bg-[#c8a96e] flex items-center justify-center flex-shrink-0">
                    <div className="w-3 h-3 rounded-full bg-[#1a1a2e]" />
                  </div>
                  <div>
                    <span className="text-[#c8a96e] text-sm font-bold">{item.year}</span>
                    <h3 className="text-[#f9f5ee] font-semibold text-lg mt-1">{item.title}</h3>
                    <p className="text-[#888888] mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-[#f9f5ee] mb-4">Meet the Team</h2>
          <div className="w-16 h-0.5 bg-[#c8a96e] mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              className="bg-[#16213e] border border-[#c8a96e]/10 rounded-2xl p-8 text-center hover:border-[#c8a96e]/40 transition-colors"
            >
              <div className="text-6xl mb-4">{member.emoji}</div>
              <h3 className="text-[#f9f5ee] font-semibold text-lg">{member.name}</h3>
              <p className="text-[#c8a96e] text-sm mt-1">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="bg-[#16213e] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-[#f9f5ee] mb-4">Our Values</h2>
            <div className="w-16 h-0.5 bg-[#c8a96e] mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="text-center p-8"
              >
                <div className="text-5xl mb-4">{v.icon}</div>
                <h3 className="text-[#c8a96e] font-semibold text-xl mb-3">{v.title}</h3>
                <p className="text-[#888888] leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}

export default About