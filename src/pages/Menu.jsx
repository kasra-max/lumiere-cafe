import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { getMenuItems } from '../services/api'

const menuDataFallback = {
  breakfast: [
    { id: 1, name_en: 'Croissant au Beurre', name_fr: 'Croissant au Beurre', description_en: 'Flaky, buttery, baked fresh every morning', description_fr: 'Feuilleté, beurré, cuit frais chaque matin', price: '3.50', emoji: '🥐' },
    { id: 2, name_en: 'Pain au Chocolat', name_fr: 'Pain au Chocolat', description_en: 'Dark chocolate wrapped in golden pastry', description_fr: 'Chocolat noir enveloppé dans une pâte dorée', price: '4.00', emoji: '🍫' },
    { id: 3, name_en: 'Eggs Benedict', name_fr: 'Œufs Bénédicte', description_en: 'Poached eggs, hollandaise, toasted brioche', description_fr: 'Œufs pochés, hollandaise, brioche grillée', price: '12.00', emoji: '🍳' },
    { id: 4, name_en: 'Avocado Toast', name_fr: 'Tartine Avocat', description_en: 'Sourdough toast with avocado and herbs', description_fr: 'Toast au levain avec avocat et herbes', price: '9.50', emoji: '🥑' },
  ],
  lunch: [
    { id: 5, name_en: 'Salade Niçoise', name_fr: 'Salade Niçoise', description_en: 'Tuna, olives, eggs, green beans', description_fr: 'Thon, olives, œufs, haricots verts', price: '14.00', emoji: '🥗' },
    { id: 6, name_en: 'Croque Monsieur', name_fr: 'Croque Monsieur', description_en: 'Ham and gruyère on toasted sourdough', description_fr: 'Jambon et gruyère sur pain au levain grillé', price: '11.00', emoji: '🥪' },
    { id: 7, name_en: 'French Onion Soup', name_fr: 'Soupe à l\'Oignon', description_en: 'Classic French onion soup with croutons', description_fr: 'Soupe à l\'oignon classique avec croûtons', price: '9.00', emoji: '🍲' },
    { id: 8, name_en: 'Quiche Lorraine', name_fr: 'Quiche Lorraine', description_en: 'Bacon, cream and gruyère tart', description_fr: 'Tarte au bacon, crème et gruyère', price: '13.00', emoji: '🥧' },
  ],
  drinks: [
    { id: 9, name_en: 'Café au Lait', name_fr: 'Café au Lait', description_en: 'Equal parts espresso and steamed milk', description_fr: 'Parts égales d\'espresso et de lait vapeur', price: '4.50', emoji: '☕' },
    { id: 10, name_en: 'Vanilla Latte', name_fr: 'Latte Vanille', description_en: 'Our signature vanilla oat latte', description_fr: 'Notre latte à l\'avoine et à la vanille', price: '5.50', emoji: '🥛' },
    { id: 11, name_en: 'Fresh Lemonade', name_fr: 'Citron Pressé', description_en: 'Fresh-squeezed lemonade with mint', description_fr: 'Limonade fraîche pressée avec menthe', price: '4.00', emoji: '🍋' },
    { id: 12, name_en: 'Hot Chocolate', name_fr: 'Chocolat Chaud', description_en: 'Rich hot chocolate with whipped cream', description_fr: 'Chocolat chaud riche avec crème fouettée', price: '5.00', emoji: '🍫' },
  ],
  desserts: [
    { id: 13, name_en: 'Crème Brûlée', name_fr: 'Crème Brûlée', description_en: 'Classic vanilla custard with caramel crust', description_fr: 'Crème vanille classique avec croûte caramel', price: '8.00', emoji: '🍮' },
    { id: 14, name_en: 'Tarte Tatin', name_fr: 'Tarte Tatin', description_en: 'Upside-down caramelized apple tart', description_fr: 'Tarte aux pommes caramélisées renversée', price: '9.00', emoji: '🥧' },
    { id: 15, name_en: 'French Macarons', name_fr: 'Macaron Assortis', description_en: 'Six assorted French macarons', description_fr: 'Six macarons français assortis', price: '12.00', emoji: '🍪' },
    { id: 16, name_en: 'Chocolate Mousse', name_fr: 'Mousse au Chocolat', description_en: 'Light and airy dark chocolate mousse', description_fr: 'Mousse au chocolat noir légère et aérée', price: '7.50', emoji: '🍫' },
  ],
}

const emojis = { breakfast: '🥐', lunch: '🥗', drinks: '☕', desserts: '🍮' }

const MenuCard = ({ item, lang }) => {
  const [flipped, setFlipped] = useState(false)
  const name = lang === 'fr' ? item.name_fr : item.name_en
  const desc = lang === 'fr' ? item.description_fr : item.description_en
  const emoji = item.emoji || emojis[item.category_name?.toLowerCase()] || '🍽️'

  return (
    <div className="relative h-64 cursor-pointer" style={{ perspective: '1000px' }}
      onMouseEnter={() => setFlipped(true)} onMouseLeave={() => setFlipped(false)}>
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative w-full h-full"
      >
        <div className="absolute inset-0 bg-[#16213e] border border-[#c8a96e]/10 rounded-2xl p-6 flex flex-col justify-between hover:border-[#c8a96e]/40 transition-colors"
          style={{ backfaceVisibility: 'hidden' }}>
          <div>
            <div className="text-4xl mb-3">{emoji}</div>
            <h3 className="text-[#f9f5ee] font-semibold text-lg mb-2">{name}</h3>
            <p className="text-[#888888] text-sm leading-relaxed">{desc}</p>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#c8a96e] font-bold text-xl">€{item.price}</span>
            <span className="text-[#888888] text-xs">Hover →</span>
          </div>
        </div>
        <div className="absolute inset-0 bg-[#c8a96e]/10 border border-[#c8a96e]/40 rounded-2xl p-6 flex flex-col justify-between"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
          <div>
            <h3 className="text-[#c8a96e] font-bold text-lg mb-4">{name}</h3>
            <p className="text-[#f9f5ee] text-sm leading-relaxed">{desc}</p>
          </div>
          <span className="text-[#c8a96e] font-bold text-2xl">€{item.price}</span>
        </div>
      </motion.div>
    </div>
  )
}

const Menu = () => {
  const { t, i18n } = useTranslation()
  const [activeTab, setActiveTab] = useState('breakfast')
  const [apiItems, setApiItems] = useState([])
  const [loading, setLoading] = useState(true)
  const lang = i18n.language

  useEffect(() => {
    getMenuItems()
      .then(res => setApiItems(res.data))
      .catch(() => setApiItems([]))
      .finally(() => setLoading(false))
  }, [])

  const tabs = ['breakfast', 'lunch', 'drinks', 'desserts']

  const getItems = () => {
    if (apiItems.length > 0) {
      return apiItems.filter(item =>
        item.category_name?.toLowerCase() === activeTab
      )
    }
    return menuDataFallback[activeTab] || []
  }

  const items = getItems()

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }} className="text-center mb-12">
          <p className="text-[#c8a96e] text-sm uppercase tracking-[0.3em] mb-3">Crafted with passion</p>
          <h1 className="text-4xl md:text-5xl font-bold text-[#f9f5ee] mb-4">{t('menu.title')}</h1>
          <div className="w-16 h-0.5 bg-[#c8a96e] mx-auto" />
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {tabs.map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === tab ? 'bg-[#c8a96e] text-[#1a1a2e]' : 'border border-[#c8a96e]/30 text-[#888888] hover:border-[#c8a96e] hover:text-[#c8a96e]'
              }`}>
              {t(`menu.categories.${tab}`)}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center text-[#c8a96e] text-xl py-20">Loading...</div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div key={activeTab}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {items.map((item, i) => (
                <motion.div key={item.id}
                  initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}>
                  <MenuCard item={item} lang={lang} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  )
}

export default Menu