import { useState, useRef, useEffect, useCallback, useId } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Mail, Phone, MapPin, Github, Linkedin,
  Loader2, AlertCircle, ChevronDown, Check,
  Code2, LayoutTemplate, ServerCog, Palette,
  Plug, Gauge, ShoppingCart, HelpCircle,
  Wallet, DollarSign, TrendingUp, Gem, Crown,
  MessageCircleQuestion,
} from 'lucide-react'
import Swal from 'sweetalert2'
import SectionHeader from './SectionHeader'

/* ─── Config ─────────────────────────────────────────────────── */
const WHATSAPP_NUMBER = '+2349117321160'
const MESSAGE_MAX     = 500

/* ─── Dropdown data ─────────────────────────────────────────── */
const SERVICES = [
  { value: 'Full Stack Development',       label: 'Full Stack Development',       icon: Code2 },
  { value: 'Frontend Development',         label: 'Frontend Development',         icon: LayoutTemplate },
  { value: 'Backend Development',          label: 'Backend Development',          icon: ServerCog },
  { value: 'UI/UX Implementation',         label: 'UI/UX Implementation',         icon: Palette },
  { value: 'API Development & Integration',label: 'API Development & Integration',icon: Plug },
  { value: 'Performance Optimization',     label: 'Performance Optimization',     icon: Gauge },
  { value: 'E-Commerce Development',       label: 'E-Commerce Development',       icon: ShoppingCart },
  { value: 'Other',                        label: 'Other',                        icon: HelpCircle },
]

const BUDGETS = [
  { value: 'Under $500',       label: 'Under $500',       icon: Wallet,              note: 'Starter' },
  { value: '$500 – $1,000',    label: '$500 – $1,000',    icon: DollarSign,          note: 'Basic' },
  { value: '$1,000 – $2,000',  label: '$1,000 – $2,000',  icon: DollarSign,          note: 'Standard' },
  { value: '$2,000 – $5,000',  label: '$2,000 – $5,000',  icon: TrendingUp,          note: 'Professional' },
  { value: '$5,000 – $10,000', label: '$5,000 – $10,000', icon: Gem,                 note: 'Premium' },
  { value: '$10,000+',         label: '$10,000+',         icon: Crown,               note: 'Enterprise' },
  { value: "Let's Discuss",    label: "Let's Discuss",    icon: MessageCircleQuestion,note: 'Flexible' },
]

/* ─── Contact sidebar data ───────────────────────────────────── */
const CONTACT_ITEMS = [
  {
    icon: Mail,
    label: 'Email',
    value: 'ymoshood868@gmail.com',
    href: 'mailto:ymoshood868@gmail.com',
    color: { bg: 'var(--accent-glow)', border: 'rgba(212,175,55,0.15)', iconColor: 'var(--accent)' },
  },
  {
    icon: Phone,
    label: 'Phone / WhatsApp',
    value: '+2349117321160',
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    color: { bg: 'rgba(37,211,102,0.12)', border: 'rgba(37,211,102,0.2)', iconColor: '#25D366' },
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Lagos, Nigeria',
    href: null,
    color: { bg: 'rgba(16,185,129,0.12)', border: 'rgba(16,185,129,0.15)', iconColor: '#10B981' },
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/yusufmoshood',
    href: 'https://github.com/yusufmoshood',
    color: { bg: 'rgba(168,85,247,0.12)', border: 'rgba(168,85,247,0.15)', iconColor: '#A855F7' },
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/yusufmoshood',
    href: 'https://linkedin.com/in/yusufmoshood',
    color: { bg: 'rgba(56,189,248,0.12)', border: 'rgba(56,189,248,0.15)', iconColor: '#38BDF8' },
  },
]

/* ─── SweetAlert2 helpers ───────────────────────────────────── */
const swalBase = {
  background: 'var(--surface)',
  color: 'var(--text)',
  confirmButtonColor: 'var(--accent)',
  customClass: {
    popup:         'swal-glass-popup',
    title:         'swal-title',
    htmlContainer: 'swal-text',
    confirmButton: 'swal-confirm-btn',
  },
}
const fireSuccess = () =>
  Swal.fire({ ...swalBase, icon: 'success', iconColor: '#25D366',
    title: 'Message Sent Successfully',
    text:  'Thank you for contacting me. I will respond shortly.',
    confirmButtonText: 'Awesome!' })
const fireError = () =>
  Swal.fire({ ...swalBase, icon: 'error', iconColor: '#F87171',
    title: 'Submission Failed',
    text:  'Something went wrong. Please try again.',
    confirmButtonText: 'Try Again' })

/* ─── WhatsApp URL builder ───────────────────────────────────── */
function buildWhatsAppUrl(data) {
  const lines = [
    'Hello Yusuf,',
    'A new client inquiry has been received.',
    '',
    `*Name:* ${data.name}`,
    `*Email:* ${data.email}`,
    `*Phone:* ${data.phone}`,
    data.company ? `*Company:* ${data.company}` : null,
    `*Service:* ${data.service}`,
    `*Budget:* ${data.budget}`,
    '',
    '*Message:*',
    data.message,
    '',
    'Please contact the client as soon as possible.',
  ].filter((l) => l !== null).join('\n')
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`
}

/* ─── Validation ─────────────────────────────────────────────── */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE  = /^\+?[\d\s\-().]{7,20}$/
function validate(form) {
  const e = {}
  if (!form.name.trim())   e.name    = 'Full name is required.'
  if (!form.email.trim())  e.email   = 'Email address is required.'
  else if (!EMAIL_RE.test(form.email)) e.email = 'Enter a valid email address.'
  if (!form.phone.trim())  e.phone   = 'Phone number is required.'
  else if (!PHONE_RE.test(form.phone)) e.phone = 'Enter a valid phone number.'
  if (!form.service)       e.service = 'Please select a service.'
  if (!form.budget)        e.budget  = 'Please select a budget range.'
  if (!form.message.trim()) e.message = 'Message is required.'
  return e
}

/* ─── Field wrapper ─────────────────────────────────────────── */
function Field({ label, required, error, children, id }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium mb-2 italic" style={{ color: 'var(--text)' }}>
        {label}
        {required
          ? <span style={{ color: 'var(--accent)', marginLeft: 3 }} aria-hidden="true">*</span>
          : <span className="text-xs ml-1" style={{ color: 'var(--muted)' }}>(Optional)</span>
        }
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            className="flex items-center gap-1 text-xs mt-1.5"
            style={{ color: '#F87171' }}
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
          >
            <AlertCircle size={12} aria-hidden="true" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ─── Custom Dropdown ───────────────────────────────────────── */
/**
 * props:
 *  id, name, placeholder, options [{value,label,icon,note?}],
 *  value, onChange(name,value), error, disabled, accentColor
 */
function Dropdown({ id, name, placeholder, options, value, onChange, error, disabled, accentColor = 'var(--accent)' }) {
  const [open, setOpen]       = useState(false)
  const [focused, setFocused] = useState(-1)
  const containerRef          = useRef(null)
  const listId                = useId()
  const selected              = options.find((o) => o.value === value) || null

  /* close on outside click */
  useEffect(() => {
    if (!open) return
    const handler = (e) => {
      if (!containerRef.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  /* keyboard nav */
  const handleKeyDown = (e) => {
    if (disabled) return
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      if (!open) { setOpen(true); setFocused(selected ? options.findIndex(o => o.value === value) : 0) }
      else if (focused >= 0) { pick(options[focused]) }
    }
    if (e.key === 'Escape') { setOpen(false); containerRef.current?.querySelector('[role="combobox"]')?.focus() }
    if (e.key === 'ArrowDown') { e.preventDefault(); if (!open) setOpen(true); setFocused((f) => Math.min(f + 1, options.length - 1)) }
    if (e.key === 'ArrowUp')   { e.preventDefault(); setFocused((f) => Math.max(f - 1, 0)) }
  }

  const pick = useCallback((opt) => {
    onChange(name, opt.value)
    setOpen(false)
    setFocused(-1)
    containerRef.current?.querySelector('[role="combobox"]')?.focus()
  }, [name, onChange])

  const hasError = Boolean(error)

  return (
    <div ref={containerRef} className="relative" onKeyDown={handleKeyDown}>
      {/* Trigger */}
      <button
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-required="true"
        aria-describedby={hasError ? `${id}-error` : undefined}
        aria-label={placeholder}
        disabled={disabled}
        onClick={() => !disabled && setOpen((o) => !o)}
        className="form-input w-full flex items-center justify-between gap-2 text-left"
        style={{
          cursor: disabled ? 'not-allowed' : 'pointer',
          borderColor: hasError ? '#F87171' : open ? accentColor : undefined,
          boxShadow: hasError
            ? '0 0 0 3px rgba(248,113,113,0.15)'
            : open
            ? `0 0 0 3px color-mix(in srgb, ${accentColor} 20%, transparent)`
            : undefined,
          transition: 'border-color 0.25s, box-shadow 0.25s',
          userSelect: 'none',
        }}
      >
        <span className="flex items-center gap-2.5 min-w-0">
          {selected ? (
            <>
              <span
                className="flex-shrink-0 w-6 h-6 rounded-md flex items-center justify-center"
                style={{ background: `color-mix(in srgb, ${accentColor} 15%, transparent)` }}
                aria-hidden="true"
              >
                <selected.icon size={13} style={{ color: accentColor }} />
              </span>
              <span className="italic truncate" style={{ color: 'var(--text)' }}>{selected.label}</span>
            </>
          ) : (
            <span className="italic" style={{ color: 'var(--muted)' }}>{placeholder}</span>
          )}
        </span>

        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          className="flex-shrink-0"
          aria-hidden="true"
        >
          <ChevronDown size={16} style={{ color: open ? accentColor : 'var(--muted)' }} />
        </motion.span>
      </button>

      {/* Dropdown panel */}
      <AnimatePresence>
        {open && (
          <motion.ul
            id={listId}
            role="listbox"
            aria-label={placeholder}
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0,  scale: 1 }}
            exit={{    opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-0 right-0 z-50 mt-2 py-1.5 overflow-hidden"
            style={{
              background:    'var(--glass-bg)',
              backdropFilter:'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              border:        `1px solid color-mix(in srgb, ${accentColor} 25%, var(--glass-border))`,
              borderRadius:  '0.875rem',
              boxShadow:     `0 16px 48px rgba(0,0,0,0.35), 0 0 0 1px color-mix(in srgb, ${accentColor} 10%, transparent)`,
              maxHeight:     '260px',
              overflowY:     'auto',
              scrollbarWidth: 'thin',
              scrollbarColor: `${accentColor} transparent`,
            }}
          >
            {/* Decorative top accent line */}
            <div
              style={{
                position: 'absolute', top: 0, left: '12%', right: '12%',
                height: '1px',
                background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
              }}
              aria-hidden="true"
            />

            {options.map((opt, i) => {
              const isSelected = opt.value === value
              const isFocused  = focused === i
              return (
                <motion.li
                  key={opt.value}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => pick(opt)}
                  onMouseEnter={() => setFocused(i)}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03, duration: 0.18 }}
                  className="flex items-center gap-3 px-3 py-2.5 mx-1.5 rounded-lg cursor-pointer select-none"
                  style={{
                    background: isSelected
                      ? `color-mix(in srgb, ${accentColor} 15%, transparent)`
                      : isFocused
                      ? 'var(--surface-2)'
                      : 'transparent',
                    transition: 'background 0.15s ease',
                  }}
                >
                  {/* icon badge */}
                  <span
                    className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{
                      background: isSelected
                        ? `color-mix(in srgb, ${accentColor} 25%, transparent)`
                        : 'var(--surface-3)',
                      transition: 'background 0.15s ease',
                    }}
                    aria-hidden="true"
                  >
                    <opt.icon
                      size={14}
                      style={{ color: isSelected ? accentColor : 'var(--muted)', transition: 'color 0.15s' }}
                    />
                  </span>

                  {/* label + note */}
                  <span className="flex flex-col min-w-0 flex-1">
                    <span
                      className="text-sm italic leading-tight"
                      style={{ color: isSelected ? accentColor : 'var(--text)', transition: 'color 0.15s' }}
                    >
                      {opt.label}
                    </span>
                    {opt.note && (
                      <span className="text-xs" style={{ color: 'var(--muted)' }}>{opt.note}</span>
                    )}
                  </span>

                  {/* check mark */}
                  <AnimatePresence>
                    {isSelected && (
                      <motion.span
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                        className="flex-shrink-0"
                        aria-hidden="true"
                      >
                        <Check size={14} style={{ color: accentColor }} strokeWidth={2.5} />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.li>
              )
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ─── WhatsApp icon ──────────────────────────────────────────── */
function WhatsAppIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

/* ─── Main component ─────────────────────────────────────────── */
const INITIAL_FORM = { name:'', email:'', phone:'', company:'', service:'', budget:'', message:'' }

export default function Contact() {
  const [form,    setForm]    = useState(INITIAL_FORM)
  const [errors,  setErrors]  = useState({})
  const [loading, setLoading] = useState(false)
  const nameRef = useRef(null)

  useEffect(() => {
    // Focus without scrolling so the page stays at the Hero section on load
    nameRef.current?.focus({ preventScroll: true })
  }, [])

  const charLeft = MESSAGE_MAX - form.message.length

  const handleChange = (e) => {
    const { name, value } = e.target
    if (name === 'message' && value.length > MESSAGE_MAX) return
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: '' }))
  }

  /* used by Dropdown */
  const handleDropdownChange = useCallback((name, value) => {
    setForm((f) => ({ ...f, [name]: value }))
    setErrors((er) => ({ ...er, [name]: '' }))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      document.getElementById(Object.keys(errs)[0])?.focus()
      return
    }
    setLoading(true)
    try {
      await new Promise((res) => setTimeout(res, 1400))
      window.open(buildWhatsAppUrl(form), '_blank', 'noopener,noreferrer')
      setForm(INITIAL_FORM)
      setErrors({})
      await fireSuccess()
    } catch {
      await fireError()
    } finally {
      setLoading(false)
    }
  }

  const fadeUp = (delay = 0) => ({
    hidden:  { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] } },
  })

  const inputCls = (field) => `form-input${errors[field] ? ' input-error' : ''}`

  return (
    <>
      <style>{`
        /* ── SweetAlert2 glass theme ── */
        .swal-glass-popup {
          border: 1px solid var(--glass-border) !important;
          backdrop-filter: blur(24px) !important;
          -webkit-backdrop-filter: blur(24px) !important;
          border-radius: 1.25rem !important;
          font-family: 'Lora', serif !important;
        }
        .swal-title {
          font-family: 'Playfair Display', serif !important;
          font-style: italic !important;
          font-size: 1.4rem !important;
        }
        .swal-text  { font-style: italic !important; font-size: 0.95rem !important; }
        .swal-confirm-btn {
          font-family: 'Lora', serif !important;
          font-weight: 600 !important;
          border-radius: 0.65rem !important;
          padding: 0.6rem 1.6rem !important;
          letter-spacing: 0.03em !important;
        }
        /* ── error state ── */
        .form-input.input-error {
          border-color: #F87171 !important;
          box-shadow: 0 0 0 3px rgba(248,113,113,0.15) !important;
        }
        /* ── dropdown scrollbar ── */
        [role="listbox"]::-webkit-scrollbar { width: 4px; }
        [role="listbox"]::-webkit-scrollbar-track { background: transparent; }
        [role="listbox"]::-webkit-scrollbar-thumb {
          background: var(--accent);
          border-radius: 2px;
        }
        /* ── char counter ── */
        .char-counter {
          font-family: 'Lora', serif;
          font-style: italic;
          font-size: 0.75rem;
          transition: color 0.3s ease;
          pointer-events: none;
        }
        /* ── submit glow pulse ── */
        @keyframes submitPulse {
          0%,100% { box-shadow: 0 0 0 0 rgba(212,175,55,0.4); }
          50%      { box-shadow: 0 0 0 10px rgba(212,175,55,0); }
        }
        .submit-idle:not(:disabled):hover {
          animation: submitPulse 1.8s ease-in-out infinite;
        }
      `}</style>

      <section
        id="contact"
        className="py-24 relative"
        style={{ background: 'var(--surface)' }}
        aria-label="Contact section"
      >
        <div className="max-w-7xl mx-auto px-6">

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <SectionHeader
              label="Get In Touch"
              title="Let's Build Something"
              highlight="Amazing"
              description="Have a project in mind? I'd love to hear about it. Fill in the form and I'll reply via WhatsApp within 24 hours."
              center
            />
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-12 mt-16">

            {/* ── Form ─────────────────────────────────────── */}
            <motion.div
              className="lg:col-span-3"
              variants={fadeUp(0)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
            >
              <form className="glass-card p-8" onSubmit={handleSubmit} noValidate aria-label="Contact form">

                {/* Row 1 — Name + Email */}
                <div className="grid md:grid-cols-2 gap-6">
                  <Field label="Full Name" required id="name" error={errors.name}>
                    <input
                      ref={nameRef}
                      id="name" name="name" type="text"
                      className={inputCls('name')}
                      placeholder="John Doe"
                      value={form.name} onChange={handleChange}
                      autoComplete="name" aria-required="true"
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      disabled={loading}
                    />
                  </Field>
                  <Field label="Email Address" required id="email" error={errors.email}>
                    <input
                      id="email" name="email" type="email"
                      className={inputCls('email')}
                      placeholder="john@example.com"
                      value={form.email} onChange={handleChange}
                      autoComplete="email" aria-required="true"
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      disabled={loading}
                    />
                  </Field>
                </div>

                {/* Row 2 — Phone + Company */}
                <div className="grid md:grid-cols-2 gap-6 mt-6">
                  <Field label="Phone Number" required id="phone" error={errors.phone}>
                    <input
                      id="phone" name="phone" type="tel"
                      className={inputCls('phone')}
                      placeholder="+1 234 567 890"
                      value={form.phone} onChange={handleChange}
                      autoComplete="tel" aria-required="true"
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      disabled={loading}
                    />
                  </Field>
                  <Field label="Company Name" required={false} id="company" error={errors.company}>
                    <input
                      id="company" name="company" type="text"
                      className="form-input"
                      placeholder="ABC Company"
                      value={form.company} onChange={handleChange}
                      autoComplete="organization"
                      disabled={loading}
                    />
                  </Field>
                </div>

                {/* Row 3 — Service + Budget (custom dropdowns) */}
                <div className="grid md:grid-cols-2 gap-6 mt-6">
                  <Field label="Service Needed" required id="service" error={errors.service}>
                    <Dropdown
                      id="service"
                      name="service"
                      placeholder="Select a service…"
                      options={SERVICES}
                      value={form.service}
                      onChange={handleDropdownChange}
                      error={errors.service}
                      disabled={loading}
                      accentColor="var(--accent)"
                    />
                  </Field>
                  <Field label="Budget Range" required id="budget" error={errors.budget}>
                    <Dropdown
                      id="budget"
                      name="budget"
                      placeholder="Select a budget…"
                      options={BUDGETS}
                      value={form.budget}
                      onChange={handleDropdownChange}
                      error={errors.budget}
                      disabled={loading}
                      accentColor="var(--secondary)"
                    />
                  </Field>
                </div>

                {/* Message */}
                <div className="mt-6">
                  <Field label="Message" required id="message" error={errors.message}>
                    <div className="relative">
                      <textarea
                        id="message" name="message"
                        className={inputCls('message')}
                        placeholder="Tell me about your project…"
                        rows={5}
                        value={form.message} onChange={handleChange}
                        aria-required="true"
                        aria-describedby={`message-counter${errors.message ? ' message-error' : ''}`}
                        disabled={loading}
                      />
                      <span
                        id="message-counter"
                        className="char-counter absolute bottom-3 right-3"
                        style={{
                          color: charLeft <= 50
                            ? charLeft <= 20 ? '#F87171' : '#FBBF24'
                            : 'var(--muted)',
                        }}
                        aria-live="polite"
                      >
                        {charLeft} / {MESSAGE_MAX}
                      </span>
                    </div>
                  </Field>
                </div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  className="btn-primary submit-idle mt-8 w-full justify-center gap-3"
                  disabled={loading}
                  whileTap={!loading ? { scale: 0.97 } : {}}
                  style={{
                    opacity: loading ? 0.8 : 1,
                    cursor: loading ? 'not-allowed' : 'pointer',
                    fontSize: '0.95rem',
                    padding: '1rem 2rem',
                  }}
                  aria-label={loading ? 'Sending message…' : 'Send message via WhatsApp'}
                >
                  {loading ? (
                    <><Loader2 size={18} className="animate-spin" aria-hidden="true" /><span>Sending…</span></>
                  ) : (
                    <><WhatsAppIcon size={18} /><span>Send via WhatsApp</span></>
                  )}
                </motion.button>

                <p className="text-center text-xs mt-4 italic" style={{ color: 'var(--muted)' }}>
                  Your message will open in WhatsApp for instant delivery.
                </p>
              </form>
            </motion.div>

            {/* ── Contact sidebar ───────────────────────────── */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              {CONTACT_ITEMS.map((item, i) => {
                const Icon = item.icon
                const card = (
                  <motion.div
                    key={item.label}
                    className="glass-card p-5 flex items-center gap-4 group"
                    variants={fadeUp(i * 0.1 + 0.1)}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                    style={{ cursor: item.href ? 'pointer' : 'default' }}
                    whileHover={item.href ? { x: 4 } : {}}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                      style={{ background: item.color.bg, border: `1px solid ${item.color.border}` }}
                      aria-hidden="true"
                    >
                      <Icon size={20} style={{ color: item.color.iconColor }} />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-heading font-semibold text-sm mb-0.5 italic">{item.label}</h4>
                      <p
                        className="text-sm italic truncate transition-colors duration-200"
                        style={{ color: item.href ? item.color.iconColor : 'var(--muted)', opacity: item.href ? 0.9 : 1 }}
                      >
                        {item.value}
                      </p>
                    </div>
                  </motion.div>
                )
                return item.href ? (
                  <a key={item.label} href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="block no-underline" aria-label={`${item.label}: ${item.value}`}>
                    {card}
                  </a>
                ) : <div key={item.label}>{card}</div>
              })}

              {/* WhatsApp CTA */}
              <motion.a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank" rel="noopener noreferrer"
                className="mt-2 flex items-center justify-center gap-3 rounded-xl py-4 font-semibold text-sm italic"
                style={{
                  background: 'rgba(37,211,102,0.12)',
                  border: '1px solid rgba(37,211,102,0.25)',
                  color: '#25D366',
                  textDecoration: 'none',
                }}
                whileHover={{ background: 'rgba(37,211,102,0.2)', scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                variants={fadeUp(0.6)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                aria-label="Chat directly on WhatsApp"
              >
                <WhatsAppIcon size={20} />
                Chat on WhatsApp directly
              </motion.a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
