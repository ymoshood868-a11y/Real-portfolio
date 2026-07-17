import { Github, Linkedin, Twitter, Mail } from 'lucide-react'

const footerLinks = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#services', label: 'Services' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

const socialLinks = [
  { href: 'https://github.com/yusufmoshood', icon: Github, label: 'GitHub' },
  { href: 'https://linkedin.com/in/yusufmoshood', icon: Linkedin, label: 'LinkedIn' },
  { href: 'https://twitter.com', icon: Twitter, label: 'Twitter' },
  { href: 'mailto:yusufmoshood@email.com', icon: Mail, label: 'Email' },
]

export default function Footer() {
  const handleNav = (href) => {
    const el = document.querySelector(href)
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' })
  }

  return (
    <footer
      className="py-12 relative"
      style={{ background: 'var(--bg)', borderTop: '1px solid var(--glass-border)' }}
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Brand */}
          <div>
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); handleNav('#home') }}
              className="font-script text-3xl"
              style={{ color: 'var(--accent)' }}
              aria-label="Yusuf Moshood – go to top"
            >
              Yusuf
            </a>
            <p className="text-sm mt-3 italic" style={{ color: 'var(--muted)' }}>
              Full Stack Developer crafting scalable digital solutions with passion and precision.
            </p>
          </div>

          {/* Nav */}
          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNav(link.href) }}
                className="text-sm italic transition-colors duration-300 hover:text-[var(--accent)]"
                style={{ color: 'var(--muted)' }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex justify-center md:justify-end gap-4" role="list" aria-label="Social links">
            {socialLinks.map((s) => {
              const Icon = s.icon
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-[var(--surface-2)]"
                  style={{ border: '1px solid var(--glass-border)', color: 'var(--muted)' }}
                  aria-label={s.label}
                  role="listitem"
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              )
            })}
          </div>
        </div>

        <div
          className="mt-10 pt-8 text-center text-sm italic"
          style={{ borderTop: '1px solid var(--glass-border)', color: 'var(--muted)' }}
        >
          © {new Date().getFullYear()} Yusuf Moshood. All rights reserved. Built with{' '}
          <span style={{ color: 'var(--accent)' }} aria-hidden="true">♥</span>
          <span className="sr-only">love</span> and clean code.
        </div>
      </div>
    </footer>
  )
}
