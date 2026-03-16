import { useState, useEffect } from 'react'
import emailjs from '@emailjs/browser'
import {
  Routes,
  Route,
  Link,
  useLocation
} from 'react-router-dom'
import {
  Mountain,
  Users,
  Calendar,
  BookOpen,
  Award,
  Globe,
  Mail,
  MapPin,
  ArrowRight,
  Menu,
  X,
  Linkedin,
  Twitter,
  Send,
  Atom,
} from 'lucide-react'
import { useScrollReveal, useNavScroll } from './hooks'
import Committee from './Committee'
import Presentations from './Presentations'

/* ─── Scroll To Top on Route Change ─── */
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

/* ─── Logo ─── */
function Logo({ className = '' }: { className?: string }) {
  return (
    <Link to="/" className={`flex items-center gap-2.5 group ${className}`}>
      <div className="w-9 h-9 bg-brand-500 rounded-lg flex items-center justify-center group-hover:bg-brand-600 transition-colors">
        <Mountain className="w-5 h-5 text-white" />
      </div>
      <span className="font-serif text-2xl tracking-tight text-slate-900">WEMMA</span>
    </Link>
  )
}

/* ─── Navbar ─── */
function Navbar() {
  const scrolled = useNavScroll()
  const [open, setOpen] = useState(false)
  
  const links = [
    { label: 'About', href: '/#about' },
    { label: 'Events', href: '/#events' },
    { label: 'Presentations', href: '/presentations' },
    { label: 'Committee', href: '/committee' },
    { label: 'Contact', href: '/#contact' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-lg shadow-sm border-b border-slate-200/60'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between">
        <Logo />
        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://www.eventbrite.com/e/imps-wemma-iom3-cpd-academic-and-industry-networking-symposium-tickets-1977910415296"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all hover:shadow-lg hover:shadow-brand-500/20 active:scale-[0.98]"
          >
            Next event <ArrowRight className="w-4 h-4" />
          </a>
        </div>
        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-slate-700"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-slate-100 px-6 py-6 flex flex-col gap-4 shadow-xl">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-base font-medium text-slate-700 hover:text-brand-600"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://www.eventbrite.com/e/imps-wemma-iom3-cpd-academic-and-industry-networking-symposium-tickets-1977910415296"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-brand-500 text-white font-semibold px-5 py-3 rounded-xl"
            onClick={() => setOpen(false)}
          >
            Next event <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </nav>
  )
}

/* ─── Hero ─── */
function Hero() {
  const ref = useScrollReveal()
  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-[60%] h-full bg-gradient-to-bl from-brand-50/80 via-transparent to-transparent -z-10 rounded-bl-[120px]" />
      <div className="absolute top-32 right-24 w-72 h-72 bg-amber-100/40 rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
          <div className="fade-up inline-flex items-center gap-2 bg-brand-50 border border-brand-200 text-brand-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            <Atom className="w-4 h-4" />
            West of England Metals and Materials Association
          </div>
          <h1 className="fade-up fade-up-delay-1 font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.08] text-slate-900 mb-6">
            Advancing Metals
            <span className="text-brand-500 italic"> & Materials</span>
          </h1>
          <p className="fade-up fade-up-delay-2 text-lg text-slate-500 leading-relaxed max-w-lg mb-8">
            WEMMA connects materials scientists, metallurgists, and engineering
            professionals across the West of England through workshops, symposia,
            and networking events.
          </p>
          <div className="fade-up fade-up-delay-3 flex flex-wrap gap-4">
            <a
              href="https://www.eventbrite.com/e/imps-wemma-iom3-cpd-academic-and-industry-networking-symposium-tickets-1977910415296"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-brand-500 hover:bg-brand-600 text-white font-semibold px-7 py-3.5 rounded-xl text-base transition-all hover:shadow-xl hover:shadow-brand-500/25 active:scale-[0.98]"
            >
              Next event <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 border-2 border-slate-200 hover:border-slate-300 text-slate-700 font-semibold px-7 py-3.5 rounded-xl text-base transition-all hover:bg-white"
            >
              Learn more
            </a>
          </div>
        </div>
        <div className="fade-up fade-up-delay-4 relative flex justify-center lg:justify-end">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-brand-200/30 to-amber-200/30 rounded-3xl blur-2xl" />
            <img
              src="/hero.png"
              alt="Metals and materials industry illustration"
              className="relative w-full max-w-md lg:max-w-lg rounded-2xl shadow-2xl shadow-slate-900/10"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Social Proof ─── */
function SocialProof() {
  const ref = useScrollReveal()
  const logos = [
    'University of Bristol',
    'IOM3',
    'UWE',
    'University of Exeter',
    'University of Bath',
  ]
  return (
    <section ref={ref} className="py-16 border-y border-slate-100 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="fade-up text-xs font-semibold tracking-widest uppercase text-slate-400 mb-8">
          Trusted by professionals from
        </p>
        <div className="fade-up fade-up-delay-1 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {logos.map((name) => (
            <span
              key={name}
              className="text-sm font-semibold text-slate-300 tracking-wide hover:text-slate-500 transition-colors cursor-default"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Features / About ─── */
function Features() {
  const ref = useScrollReveal()
  const features = [
    {
      icon: Calendar,
      title: 'Lectures & Events',
      desc: 'Regular talks, technical presentations, and symposia from leading professionals and academics across the sector.',
    },
    {
      icon: Users,
      title: 'Professional Network',
      desc: 'Connect with metallurgists, materials scientists, engineers, and academics across the West of England.',
    },
    {
      icon: BookOpen,
      title: 'Knowledge Sharing',
      desc: 'Access cutting-edge research and industry insights through our programme of lectures and workshops.',
    },
    {
      icon: Award,
      title: 'Career Development',
      desc: 'Earn CPD-accredited professional development certificates and advance your career through IOM3.',
    },
    {
      icon: Globe,
      title: 'Local Community',
      desc: 'Join a thriving local society with deep roots in the West of England\'s rich metals and materials heritage.',
    },
    {
      icon: Mountain,
      title: 'Young Persons\' Competition',
      desc: 'Supporting the next generation through the IOM3 Young Persons\' Lecture Competition regional heats.',
    },
  ]

  return (
    <section id="about" ref={ref} className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="fade-up text-sm font-semibold text-brand-500 tracking-wide uppercase mb-3">
            What we offer
          </p>
          <h2 className="fade-up fade-up-delay-1 font-serif text-4xl sm:text-5xl text-slate-900 mb-4">
            Built for materials professionals
          </h2>
          <p className="fade-up fade-up-delay-2 text-slate-500 text-lg leading-relaxed">
            WEMMA provides a space for professionals and academics to share
            knowledge, build connections, and stay at the forefront of metals
            and materials science.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`fade-up fade-up-delay-${(i % 3) + 1} group bg-white rounded-2xl p-7 border border-slate-100 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-500/5 transition-all duration-300`}
            >
              <div className="w-11 h-11 rounded-xl bg-brand-50 flex items-center justify-center mb-5 group-hover:bg-brand-100 transition-colors">
                <f.icon className="w-5 h-5 text-brand-500" />
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">{f.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Events ─── */
function Events() {
  const ref = useScrollReveal()

  // Helper for tag colors based on event type
  const getTagStyle = (tag: string) => {
    switch(tag.toLowerCase()) {
      case 'trip':
      case 'site visit':
        return 'text-emerald-600 bg-emerald-50'
      case 'workshop':
        return 'text-violet-600 bg-violet-50'
      case 'symposium':
      case 'competition':
        return 'text-amber-600 bg-amber-50'
      case 'talk':
      case 'lecture':
      default:
        return 'text-brand-600 bg-brand-50'
    }
  }

  const upcoming = [
    {
      date: 'Mar 12, 2026',
      title: 'Redefining Transparent Armour: Oriented Polymer Laminates with Advanced Impact Resistance',
      location: 'UWE, School of Engineering, Room 3Z015',
      tag: 'Talk',
    },
    {
      date: '2026',
      title: 'WEMMA Heat of the IOM3 Young Persons\' Lecture Competition',
      location: 'UWE, School of Engineering',
      tag: 'Competition',
    },
    {
      date: '2026',
      title: 'Academia & Industry Networking Symposium: Materials & Manufacturing',
      location: 'University of Bath, Faculty of Engineering',
      tag: 'Symposium',
    },
    {
      date: 'Mar 21, 2026',
      title: 'Family Visit: Aerospace Bristol',
      location: 'Aerospace Bristol, Patchway',
      tag: 'Trip',
    },
    {
      date: '2026',
      title: 'Interactive Workshop: Characterisation Techniques',
      location: 'University of Bristol',
      tag: 'Workshop',
    }
  ]

  const past = [
    { date: 'Feb 2026', title: 'Non-Intrusive Testing of Concrete & Masonry — UWE' },
    { date: '2025', title: 'Nanoparticles for Cancer Imaging and Treatment — Pablo Mart\u00ednez Pancorbo' },
    { date: '2024', title: 'Conservation of the Mary Rose — Prof Eleanor Schofield' },
    { date: '2024', title: 'Victorian CSI — Angela Buckley' },
  ]

  return (
    <section id="events" ref={ref} className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="fade-up text-sm font-semibold text-brand-500 tracking-wide uppercase mb-3">
            Events
          </p>
          <h2 className="fade-up fade-up-delay-1 font-serif text-4xl sm:text-5xl text-slate-900 mb-4">
            What's happening next
          </h2>
          <p className="fade-up fade-up-delay-2 text-slate-500 text-lg leading-relaxed">
            From technical lectures to networking symposia, our programme
            brings the materials community together throughout the year.
          </p>
        </div>

        {/* Upcoming */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {upcoming.map((e, i) => (
            <div
              key={e.title}
              className={`fade-up fade-up-delay-${i + 1} group relative bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:border-slate-200 hover:shadow-lg hover:shadow-slate-500/5 transition-all duration-300 cursor-pointer flex flex-col`}
            >
              <div>
                <span className={`inline-block text-xs font-semibold tracking-wider uppercase px-3 py-1 rounded-full mb-4 ${getTagStyle(e.tag)}`}>
                  {e.tag}
                </span>
                <p className="text-sm font-medium text-amber-500 mb-2">{e.date}</p>
                <h3 className="text-base font-semibold text-slate-800 mb-4 leading-snug group-hover:text-brand-700 transition-colors">
                  {e.title}
                </h3>
              </div>
              <div className="mt-auto flex items-center gap-1.5 text-xs text-slate-400 pt-3 border-t border-slate-200/50">
                <MapPin className="w-3.5 h-3.5" />
                {e.location}
              </div>
            </div>
          ))}
        </div>

        {/* Past */}
        <div className="fade-up flex flex-col sm:flex-row items-baseline justify-between mb-4 border-b border-slate-100 pb-2">
          <h3 className="text-sm font-semibold text-slate-400 tracking-wide uppercase">
            Past events
          </h3>
          <Link to="/presentations" className="text-sm font-medium text-brand-500 hover:text-brand-600 flex items-center gap-1">
            View full presentation archive <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="fade-up space-y-3">
          {past.map((e) => (
            <div
              key={e.title}
              className="flex items-center gap-4 p-4 bg-slate-50/60 rounded-xl hover:bg-slate-100/80 transition-colors"
            >
              <span className="text-sm text-slate-400 font-medium w-28 shrink-0">
                {e.date}
              </span>
              <span className="text-sm text-slate-600">{e.title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Newsletter ─── */
function Newsletter() {
  const ref = useScrollReveal()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setStatus('loading')

    emailjs
      .send(
        'service_uaf0l07',
        'template_448ss4d',
        { email },
        'L6hmhiMlZ2RhQWj2v'
      )
      .then(
        () => {
          setStatus('success')
          setEmail('')
        },
        (error) => {
          console.error('EmailJS error:', error)
          setStatus('error')
        }
      )
  }

  return (
    <section ref={ref} className="py-20 bg-slate-50 border-y border-slate-100">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <Mail className="fade-up w-10 h-10 text-brand-400 mx-auto mb-5" />
        <h2 className="fade-up fade-up-delay-1 font-serif text-3xl sm:text-4xl text-slate-900 mb-3">
          Stay in the loop
        </h2>
        <p className="fade-up fade-up-delay-2 text-slate-500 mb-8">
          Get event announcements and materials industry updates delivered
          straight to your inbox. No spam, just what matters.
        </p>
        <form
          className="fade-up fade-up-delay-3 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          onSubmit={handleSubmit}
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={status === 'loading' || status === 'success'}
            placeholder="your@email.com"
            className="flex-1 px-5 py-3.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition-shadow disabled:opacity-75"
          />
          <button
            type="submit"
            disabled={status === 'loading' || status === 'success'}
            className="inline-flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-semibold px-6 py-3.5 rounded-xl transition-all hover:shadow-lg hover:shadow-brand-500/20 active:scale-[0.98] text-sm disabled:opacity-75 disabled:hover:shadow-none"
          >
            {status === 'loading' ? 'Subscribing...' : status === 'success' ? 'Subscribed!' : <>Subscribe <Send className="w-4 h-4" /></>}
          </button>
        </form>
        {status === 'error' && (
          <p className="fade-up fade-up-delay-4 text-brand-500 text-sm mt-4 font-medium">
            Something went wrong. Please try again.
          </p>
        )}
      </div>
    </section>
  )
}

/* ─── Contact ─── */
function Contact() {
  const ref = useScrollReveal()
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) return
    setStatus('loading')

    emailjs
      .send(
        'service_uaf0l07',
        'template_ij977fp',
        {
          name: formData.name,
          from_name: formData.name,
          email: formData.email,
          reply_to: formData.email,
          message: formData.message,
          Message: formData.message,
          MESSAGE: formData.message,
        },
        'L6hmhiMlZ2RhQWj2v'
      )
      .then(
        () => {
          setStatus('success')
          setFormData({ name: '', email: '', message: '' })
          setTimeout(() => setStatus('idle'), 5000) // Reset after 5s
        },
        (error) => {
          console.error('EmailJS error:', error)
          setStatus('error')
        }
      )
  }

  return (
    <section id="contact" ref={ref} className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <p className="fade-up text-sm font-semibold text-brand-500 tracking-wide uppercase mb-3">
              Get in touch
            </p>
            <h2 className="fade-up fade-up-delay-1 font-serif text-4xl sm:text-5xl text-slate-900 mb-5">
              We'd love to hear from you
            </h2>
            <p className="fade-up fade-up-delay-2 text-slate-500 leading-relaxed mb-10">
              Whether you're interested in joining, speaking at an event, or
              partnering with WEMMA, drop us a line and we'll get back to you.
            </p>
            <div className="fade-up fade-up-delay-3 space-y-5">
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <div className="w-10 h-10 bg-brand-50 rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-brand-500" />
                </div>
                wemmasecretary@gmail.com
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <div className="w-10 h-10 bg-brand-50 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-brand-500" />
                </div>
                West of England
              </div>
            </div>
          </div>
          <form
            className="fade-up bg-slate-50 rounded-2xl p-8 border border-slate-100 space-y-5"
            onSubmit={handleSubmit}
          >
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-slate-700 mb-1.5">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                disabled={status === 'loading'}
                placeholder="Your name"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition-shadow disabled:opacity-75"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium text-slate-700 mb-1.5">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                disabled={status === 'loading'}
                placeholder="your@email.com"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition-shadow disabled:opacity-75"
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium text-slate-700 mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={formData.message}
                onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                disabled={status === 'loading'}
                placeholder="Tell us what's on your mind..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition-shadow resize-none disabled:opacity-75"
              />
            </div>
            <button
              type="submit"
              disabled={status === 'loading' || status === 'success'}
              className="w-full inline-flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-semibold px-6 py-3.5 rounded-xl transition-all hover:shadow-lg hover:shadow-brand-500/20 active:scale-[0.98] text-sm disabled:opacity-75 disabled:hover:shadow-none"
            >
              {status === 'loading' ? 'Sending...' : status === 'success' ? 'Message Sent!' : <>Send message <Send className="w-4 h-4" /></>}
            </button>
            {status === 'error' && (
              <p className="text-brand-500 text-sm font-medium text-center">
                Failed to send message. Please try again.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

/* ─── Bottom CTA ─── */
function BottomCTA() {
  const ref = useScrollReveal()
  return (
    <section ref={ref} className="py-24 bg-brand-500 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-brand-400/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <h2 className="fade-up font-serif text-4xl sm:text-5xl text-white mb-5">
          Join the WEMMA community
        </h2>
        <p className="fade-up fade-up-delay-1 text-brand-100 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
          Whether you're a seasoned professional or just starting your career in
          metals and materials — there's a place for you here.
        </p>
        <div className="fade-up fade-up-delay-2 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://www.eventbrite.com/e/imps-wemma-iom3-cpd-academic-and-industry-networking-symposium-tickets-1977910415296"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 bg-white text-brand-700 font-semibold px-8 py-4 rounded-xl text-base transition-all hover:shadow-2xl hover:shadow-black/10 active:scale-[0.98]"
          >
            Next event <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="/#contact"
            className="inline-flex items-center justify-center gap-2 border-2 border-white/30 hover:border-white/60 text-white font-semibold px-8 py-4 rounded-xl text-base transition-all"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  )
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-4 group">
              <div className="w-9 h-9 bg-brand-500 rounded-lg flex items-center justify-center">
                <Mountain className="w-5 h-5 text-white" />
              </div>
              <span className="font-serif text-2xl text-white tracking-tight">
                WEMMA
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              The West of England Metals and Materials Association.
              Connecting professionals and academics.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Navigate</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="/#about" className="hover:text-white transition-colors">About</a></li>
              <li><a href="/#events" className="hover:text-white transition-colors">Events</a></li>
              <li><a href="/#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="https://www.iom3.org/membership.html" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">IOM3 Membership</a></li>
              <li><Link to="/presentations" className="hover:text-white transition-colors">Past Presentations</Link></li>
              <li><Link to="/committee" className="hover:text-white transition-colors">Committee</Link></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Follow us</h4>
            <div className="flex gap-3">
              <a
                href="#"
                aria-label="LinkedIn"
                className="w-10 h-10 bg-slate-800 hover:bg-brand-500 rounded-xl flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="Twitter / X"
                className="w-10 h-10 bg-slate-800 hover:bg-brand-500 rounded-xl flex items-center justify-center transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="Email"
                className="w-10 h-10 bg-slate-800 hover:bg-brand-500 rounded-xl flex items-center justify-center transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} WEMMA. All rights reserved.
          </p>
          <p className="text-xs text-slate-600">
            Affiliated with the Institute of Materials, Minerals and Mining
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ─── Home Page ─── */
function Home() {
  return (
    <>
      <Hero />
      <SocialProof />
      <Features />
      <Events />
      <Newsletter />
      <Contact />
      <BottomCTA />
    </>
  )
}

/* ─── App Router ─── */
export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <div className="pt-2"> {/* Offset for sticking nav calculation if needed */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/committee" element={<Committee />} />
          <Route path="/presentations" element={<Presentations />} />
        </Routes>
      </div>
      <Footer />
    </>
  )
}
