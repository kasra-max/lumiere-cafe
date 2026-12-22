import { useState } from 'react'
import { motion } from 'framer-motion'
import { createReservation } from '../services/api'
import { useTranslation } from 'react-i18next'

const timeSlots = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
  '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
  '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
  '17:00', '17:30', '18:00', '18:30', '19:00', '19:30',
  '20:00', '20:30', '21:00', '21:30', '22:00',
]

const Reserve = () => {
  const { t } = useTranslation()
  const [form, setForm] = useState({
    name: '', email: '', phone: '', date: '', time: '', party: '2', special: ''
  })
  const [status, setStatus] = useState(null) // null | 'loading' | 'success' | 'error'

  const today = new Date().toISOString().split('T')[0]

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      await createReservation({
        name: form.name,
        email: form.email,
        phone: form.phone,
        date: form.date,
        time: form.time + ':00',
        party_size: parseInt(form.party),
        special_req: form.special,
      })
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="pt-24 pb-16 min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-md mx-auto px-4"
        >
          <div className="text-7xl mb-6">✅</div>
          <h2 className="text-3xl font-bold text-[#f9f5ee] mb-4">{t('reserve.confirmed')}</h2>
          <p className="text-[#888888] mb-4">{t('reserve.success')}</p>
          <div className="bg-[#16213e] border border-[#c8a96e]/20 rounded-2xl p-6 text-left mb-8">
            <p className="text-[#c8a96e] text-sm uppercase tracking-wider mb-3">{t('reserve.details')}</p>
            <div className="flex flex-col gap-2 text-sm">
              <p className="text-[#f9f5ee]">👤 {form.name}</p>
              <p className="text-[#888888]">📅 {form.date} {t('reserve.at')} {form.time}</p>
              <p className="text-[#888888]">👥 {t('reserve.guests', { count: Number(form.party) })}</p>
              <p className="text-[#888888]">✉️ {form.email}</p>
            </div>
          </div>
          <button
            onClick={() => { setStatus(null); setForm({ name: '', email: '', phone: '', date: '', time: '', party: '2', special: '' }) }}
            className="px-8 py-3 bg-[#c8a96e] text-[#1a1a2e] font-semibold rounded-full hover:bg-[#d4b97e] transition-all"
          >
            {t('reserve.another')}
          </button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-[#c8a96e] text-sm uppercase tracking-[0.3em] mb-3">{t('reserve.eyebrow')}</p>
          <h1 className="text-4xl md:text-5xl font-bold text-[#f9f5ee] mb-4">{t('reserve.title')}</h1>
          <div className="w-16 h-0.5 bg-[#c8a96e] mx-auto" />
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="bg-[#16213e] border border-[#c8a96e]/10 rounded-2xl p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Name */}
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

            {/* Email */}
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

            {/* Phone */}
            <div>
              <label className="block text-[#c8a96e] text-sm uppercase tracking-wider mb-2">
                {t('reserve.phone')}
              </label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+33 1 23 45 67 89"
                className="w-full bg-[#1a1a2e] border border-[#c8a96e]/20 rounded-xl px-4 py-3 text-[#f9f5ee] placeholder-[#555] focus:outline-none focus:border-[#c8a96e] transition-colors"
              />
            </div>

            {/* Party Size */}
            <div>
              <label className="block text-[#c8a96e] text-sm uppercase tracking-wider mb-2">
                {t('reserve.party')}
              </label>
              <select
                name="party"
                value={form.party}
                onChange={handleChange}
                className="w-full bg-[#1a1a2e] border border-[#c8a96e]/20 rounded-xl px-4 py-3 text-[#f9f5ee] focus:outline-none focus:border-[#c8a96e] transition-colors"
              >
                {[1,2,3,4,5,6,7,8].map(n => (
                  <option key={n} value={n}>{t('reserve.person', { count: n })}</option>
                ))}
              </select>
            </div>

            {/* Date */}
            <div>
              <label className="block text-[#c8a96e] text-sm uppercase tracking-wider mb-2">
                {t('reserve.date')}
              </label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                min={today}
                required
                className="w-full bg-[#1a1a2e] border border-[#c8a96e]/20 rounded-xl px-4 py-3 text-[#f9f5ee] focus:outline-none focus:border-[#c8a96e] transition-colors"
              />
            </div>

            {/* Time */}
            <div>
              <label className="block text-[#c8a96e] text-sm uppercase tracking-wider mb-2">
                {t('reserve.time')}
              </label>
              <select
                name="time"
                value={form.time}
                onChange={handleChange}
                required
                className="w-full bg-[#1a1a2e] border border-[#c8a96e]/20 rounded-xl px-4 py-3 text-[#f9f5ee] focus:outline-none focus:border-[#c8a96e] transition-colors"
              >
                <option value="">{t('reserve.select_time')}</option>
                {timeSlots.map(slot => (
                  <option key={slot} value={slot}>{slot}</option>
                ))}
              </select>
            </div>

          </div>

          {/* Special Requests */}
          <div className="mt-6">
            <label className="block text-[#c8a96e] text-sm uppercase tracking-wider mb-2">
              {t('reserve.special')}
            </label>
            <textarea
              name="special"
              value={form.special}
              onChange={handleChange}
              rows={4}
              placeholder={t('reserve.special_placeholder')}
              className="w-full bg-[#1a1a2e] border border-[#c8a96e]/20 rounded-xl px-4 py-3 text-[#f9f5ee] placeholder-[#555] focus:outline-none focus:border-[#c8a96e] transition-colors resize-none"
            />
          </div>

          {/* Submit */}
          <div className="mt-8 text-center">
            <button
              type="submit"
              disabled={status === 'loading'}
              className="px-12 py-4 bg-[#c8a96e] text-[#1a1a2e] font-bold rounded-full hover:bg-[#d4b97e] transition-all duration-300 hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {status === 'loading' ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                  </svg>
                  Processing...
                </span>
              ) : t('reserve.submit')}
            </button>
          </div>

        </motion.form>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          {[
            { icon: '📍', title: t('reserve.card_location'), desc: t('contact.address') },
            { icon: '🕐', title: t('reserve.card_hours'), desc: t('contact.hours') },
            { icon: '📞', title: t('reserve.card_phone'), desc: '+33 1 23 45 67 89' },
          ].map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="bg-[#16213e] border border-[#c8a96e]/10 rounded-xl p-4 text-center"
            >
              <div className="text-2xl mb-2">{card.icon}</div>
              <p className="text-[#c8a96e] text-xs uppercase tracking-wider mb-1">{card.title}</p>
              <p className="text-[#888888] text-sm">{card.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default Reserve