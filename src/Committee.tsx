import { useScrollReveal } from './hooks'
import { Linkedin, Mail, Users, HardHat, Building2, UserCircle, Briefcase, GraduationCap, Mic } from 'lucide-react'

export default function Committee() {
  const ref = useScrollReveal()

  const committee = [
    {
      role: 'President',
      name: 'Dr Mark Simmons',
      icon: Building2,
    },
    {
      role: 'Chair',
      name: 'Dr Chris Dighton',
      icon: Users,
    },
    {
      role: 'Vice Chair',
      name: 'Dr Chris Hutson',
      icon: UserCircle,
    },
    {
      role: 'Secretary',
      name: 'Dr Konstantina Kanari',
      icon: Briefcase,
    },
    {
      role: 'Treasurer',
      name: 'Ms Jenny Goodall',
      icon: HardHat,
    },
    {
      role: 'Young Members Officer',
      name: 'Mr Matthew Smith',
      icon: GraduationCap,
    },
    {
      role: 'Communications Secretary',
      name: 'Dr Imad Ouachan',
      icon: Mic,
    },
    {
      role: 'Student Ambassador',
      name: 'Mr Benedict Brown',
      icon: UserCircle,
    },
    {
      role: 'Student Ambassador',
      name: 'Ms Yasmine Campbell',
      icon: UserCircle,
    },
  ]

  return (
    <div className="pt-24 pb-20 min-h-screen bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 pt-10">
          <p className="fade-up text-sm font-semibold text-brand-500 tracking-wide uppercase mb-3">
            Our Team
          </p>
          <h1 className="fade-up fade-up-delay-1 font-serif text-4xl sm:text-5xl lg:text-6xl text-slate-900 mb-6">
            Meet the Committee
          </h1>
          <p className="fade-up fade-up-delay-2 text-slate-500 text-lg leading-relaxed">
            WEMMA is run by a dedicated committee of professionals and academics
            elected at our Annual General Meeting to serve the local materials
            community.
          </p>
        </div>

        {/* Grid */}
        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {committee.map((member, i) => (
            <div
              key={member.role}
              className={`fade-up fade-up-delay-${(i % 5) + 1} bg-white rounded-2xl p-7 border border-slate-200 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-500/5 transition-all duration-300 group`}
            >
              <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mb-6 group-hover:bg-brand-500 group-hover:text-white transition-colors">
                <member.icon className="w-6 h-6" />
              </div>
              <p className="text-sm font-semibold tracking-wider uppercase text-slate-400 mb-1.5">
                {member.role}
              </p>
              <h3 className="text-xl font-semibold text-slate-800 mb-6">
                {member.name}
              </h3>
              
              <div className="flex gap-3 pt-6 border-t border-slate-100">
                <button
                  aria-label={`Email ${member.name}`}
                  className="w-9 h-9 rounded-lg bg-slate-50 text-slate-400 hover:bg-brand-50 hover:text-brand-600 flex items-center justify-center transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </button>
                <button
                  aria-label={`Connect with ${member.name} on LinkedIn`}
                  className="w-9 h-9 rounded-lg bg-slate-50 text-slate-400 hover:bg-brand-50 hover:text-brand-600 flex items-center justify-center transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Join CTA */}
        <div className="mt-20 fade-up fade-up-delay-3 max-w-3xl mx-auto bg-white rounded-2xl p-10 border border-brand-100 text-center shadow-lg shadow-brand-500/5">
          <h2 className="font-serif text-3xl text-slate-900 mb-4">Want to get involved?</h2>
          <p className="text-slate-500 mb-8 max-w-xl mx-auto text-lg">
            We're always looking for enthusiastic individuals to help organize events,
            lectures, and support the local materials science community.
          </p>
          <a
            href="/#contact"
            className="inline-flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-semibold px-8 py-3.5 rounded-xl transition-all hover:shadow-xl hover:shadow-brand-500/20 active:scale-[0.98]"
          >
            Contact the committee
          </a>
        </div>
      </div>
    </div>
  )
}
