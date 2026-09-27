import { useState } from 'react'
import { motion } from 'framer-motion'
import { createContact } from '../services/api'
import { useTranslation } from 'react-i18next'

const Contact = () => {
  const { t } = useTranslation()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      await createContact({
        name: form.name,
        email: form.email,
        message: form.message,
      })
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      setStatus('error')
    }
  }

  const info = [
    { icon: '📍', label: 'Address', value: t('contact.address') },
    { icon: '🕐', label: 'Hours', value: t('contact.hours') },
    { icon: '📞', label: 'Phone', value: '+33 1 23 45 67 89' },
    { icon: '✉️', label: 'Email', value: 'hello@lumiere-cafe.fr' },
  ]

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#c8a96e] text-sm uppercase tracking-[0.3em] mb-3">Get in touch</p>
          <h1 className="text-4xl md:text-5xl font-bold text-[#f9f5ee] mb-4">{t('contact.title')}</h1>
          <div className="w-16 h-0.5 bg-[#c8a96e] mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {info.map((item, i) => (
                <div key={i} className="bg-[#16213e] border border-[#c8a96e]/10 rounded-xl p-5 hover:border-[#c8a96e]/40 transition-colors">
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <p className="text-[#c8a96e] text-xs uppercase tracking-wider mb-1">{item.label}</p>
                  <p className="text-[#f9f5ee] text-sm">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="bg-[#16213e] border border-[#c8a96e]/10 rounded-2xl overflow-hidden h-64">
              <iframe
                title="Lumiere Cafe"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.9914406081493!2d2.3354330156740835!3d48.87456360866172!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e1f06e2b70f%3A0x40b82c3688c9460!2sParis%2C%20France!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen=""
                loading="lazy"
              />
            </div>

            <div className="flex gap-4 mt-6">
              {['Instagram', 'Facebook', 'TripAdvisor'].map((s) => (
                <a key={s} href="#" className="px-4 py-2 border border-[#c8a96e]/30 text-[#888888] hover:border-[#c8a96e] hover:text-[#c8a96e] text-sm rounded-full transition-all">
                  {s}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="bg-[#16213e] border border-[#c8a96e]/10 rounded-2xl p-8">
              <h2 className="text-[#f9f5ee] font-semibold text-xl mb-6">{t('contact.message')}</h2>

              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 mb-6 text-green-400 text-sm"
                >
                  Message sent! We will get back to you within 24 hours.
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <label className="block text-[#c8a96e] text-sm uppercase tracking-wider mb-2">
                    {t('reserve.name')}
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Jean Dupont"
                    className="w-full bg-[#1a1a2e] border border-[#c8a96e]/20 rounded-xl px-4 py-3 text-[#f9f5ee] placeholder-[#555] focus:outline-none focus:border-[#c8a96e] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[#c8a96e] text-sm uppercase tracking-wider mb-2">
                    {t('reserve.email')}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="jean@example.com"
                    className="w-full bg-[#1a1a2e] border border-[#c8a96e]/20 rounded-xl px-4 py-3 text-[#f9f5ee] placeholder-[#555] focus:outline-none focus:border-[#c8a96e] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[#c8a96e] text-sm uppercase tracking-wider mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder="How can we help you?"
                    className="w-full bg-[#1a1a2e] border border-[#c8a96e]/20 rounded-xl px-4 py-3 text-[#f9f5ee] placeholder-[#555] focus:outline-none focus:border-[#c8a96e] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full py-4 bg-[#c8a96e] text-[#1a1a2e] font-bold rounded-xl hover:bg-[#d4b97e] transition-all duration-300 hover:scale-[1.02] disabled:opacity-70"
                >
                  {status === 'loading' ? 'Sending...' : t('contact.send')}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Contact