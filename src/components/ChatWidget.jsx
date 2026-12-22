import { useState, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

const WEBHOOK_URL = import.meta.env.VITE_CHAT_WEBHOOK_URL
const MAX_LENGTH = 500
const MAX_HISTORY = 12
const TIMEOUT_MS = 60000

const makeId = () =>
  globalThis.crypto?.randomUUID?.() ??
  `${Date.now()}-${Math.random().toString(16).slice(2)}`

const getSessionId = () => {
  try {
    let id = sessionStorage.getItem('lumiere-chat-session')
    if (!id) {
      id = makeId()
      sessionStorage.setItem('lumiere-chat-session', id)
    }
    return id
  } catch {
    return makeId()
  }
}

async function askBot({ sessionId, message, language, history }) {
  if (!WEBHOOK_URL) {
    // Local preview only: lets you test the widget before n8n is connected.
    if (import.meta.env.DEV) {
      await new Promise((resolve) => setTimeout(resolve, 700))
      return {
        reply:
          language === 'fr'
            ? '(Mode démo local) Le webhook n8n n’est pas encore configuré.'
            : '(Local demo mode) The n8n webhook is not configured yet.',
        leadSaved: false,
      }
    }
    throw new Error('VITE_CHAT_WEBHOOK_URL is not set')
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const res = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId, message, language, history }),
      signal: controller.signal,
    })
    if (!res.ok) throw new Error(`Chat request failed (${res.status})`)
    const data = await res.json()
    if (typeof data.reply !== 'string' || !data.reply.trim()) {
      throw new Error('Invalid chat response')
    }
    return { reply: data.reply, leadSaved: data.lead_saved === true }
  } finally {
    clearTimeout(timer)
  }
}

const ChatWidgetInner = () => {
  const { t, i18n } = useTranslation()
  const reduceMotion = useReducedMotion()
  const language = (i18n.language || 'en').startsWith('fr') ? 'fr' : 'en'

  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const [sessionId] = useState(getSessionId)

  const listRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  useEffect(() => {
    const el = listRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages, sending, open])

  const send = async (event) => {
    event.preventDefault()
    const text = input.trim()
    if (!text || sending) return

    const history = messages
      .filter((m) => !m.error)
      .slice(-MAX_HISTORY)
      .map(({ role, content }) => ({ role, content }))

    setMessages((prev) => [...prev, { id: makeId(), role: 'user', content: text }])
    setInput('')
    setSending(true)

    try {
      const { reply, leadSaved } = await askBot({
        sessionId,
        message: text,
        language,
        history,
      })
      setMessages((prev) => [
        ...prev,
        { id: makeId(), role: 'assistant', content: reply, leadSaved },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        { id: makeId(), role: 'assistant', content: t('chat.error'), error: true },
      ])
    } finally {
      setSending(false)
      inputRef.current?.focus()
    }
  }

  const bubble = 'max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap break-words'

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label={t('chat.title')}
            onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
            initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="fixed z-[60] bottom-24 left-4 right-4 sm:left-auto sm:right-6 sm:w-[380px] h-[min(560px,calc(100dvh-8rem))] flex flex-col overflow-hidden rounded-2xl border border-[#c8a96e]/30 bg-[#16213e] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#c8a96e]/20 bg-[#1a1a2e] px-4 py-3">
              <div>
                <p className="text-[#c8a96e] font-bold tracking-wider">☕ {t('chat.title')}</p>
                <p className="text-xs text-[#f9f5ee]/60">{t('chat.subtitle')}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t('chat.close')}
                className="grid h-8 w-8 place-items-center rounded-full text-[#f9f5ee]/70 transition-colors hover:text-[#c8a96e] focus-visible:outline-2 focus-visible:outline-[#c8a96e]"
              >
                ✕
              </button>
            </div>

            <div
              ref={listRef}
              role="log"
              aria-live="polite"
              className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            >
              <div className="flex justify-start">
                <p className={`${bubble} bg-[#1a1a2e] text-[#f9f5ee]`}>{t('chat.greeting')}</p>
              </div>

              {messages.map((m) => (
                <div key={m.id} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <p
                    className={`${bubble} ${
                      m.role === 'user'
                        ? 'bg-[#c8a96e] text-[#1a1a2e]'
                        : m.error
                          ? 'border border-[#c8a96e]/30 bg-transparent text-[#f9f5ee]/70'
                          : 'bg-[#1a1a2e] text-[#f9f5ee]'
                    }`}
                  >
                    {m.content}
                  </p>
                  {m.leadSaved && (
                    <p className="mt-1.5 px-1 text-xs text-[#c8a96e]">✓ {t('chat.lead_saved')}</p>
                  )}
                </div>
              ))}

              {sending && (
                <div className="flex justify-start" role="status" aria-label={t('chat.typing')}>
                  <div className="flex gap-1.5 rounded-2xl bg-[#1a1a2e] px-4 py-3.5">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        style={{ animationDelay: `${i * 150}ms` }}
                        className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#c8a96e] motion-reduce:animate-none"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={send} className="flex items-center gap-2 border-t border-[#c8a96e]/20 bg-[#1a1a2e] p-3">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={MAX_LENGTH}
                placeholder={t('chat.placeholder')}
                aria-label={t('chat.placeholder')}
                className="min-w-0 flex-1 rounded-full border border-[#c8a96e]/30 bg-[#16213e] px-4 py-2 text-sm text-[#f9f5ee] placeholder:text-[#f9f5ee]/40 focus:border-[#c8a96e] focus:outline-none"
              />
              <button
                type="submit"
                disabled={sending || !input.trim()}
                className="rounded-full bg-[#c8a96e] px-4 py-2 text-sm font-medium text-[#1a1a2e] transition-opacity hover:opacity-90 disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8a96e]"
              >
                {t('chat.send')}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? t('chat.close') : t('chat.open')}
        aria-expanded={open}
        className="fixed bottom-5 right-4 sm:right-6 z-[60] grid h-14 w-14 place-items-center rounded-full bg-[#c8a96e] text-2xl text-[#1a1a2e] shadow-xl transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8a96e] motion-reduce:transition-none"
      >
        {open ? '✕' : '☕'}
      </button>
    </>
  )
}

// Hidden on the live site until a public webhook URL is configured
const ChatWidget = () => (WEBHOOK_URL || import.meta.env.DEV ? <ChatWidgetInner /> : null)

export default ChatWidget