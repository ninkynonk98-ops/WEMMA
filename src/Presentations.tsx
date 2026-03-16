import { useScrollReveal } from './hooks'
import { PlayCircle, Presentation, FileText } from 'lucide-react'

export default function Presentations() {
  const ref = useScrollReveal()

  const presentations = [
    {
      title: 'Victorian CSI',
      speaker: 'Angela Buckley',
      type: 'video',
      url: 'https://wemma.org/vid/supersleuth.mp4',
      date: 'Archived',
    },
    {
      title: 'Conservation of the Mary Rose',
      speaker: 'Prof Eleanor Schofield',
      type: 'video',
      url: 'https://wemma.org/vid/conservationMaryRose.mp4',
      date: 'Archived',
    },
    {
      title: 'Synthetic biological material',
      speaker: 'Prof Adam Perriman',
      type: 'video',
      url: 'https://wemma.org/vid/engineeringBiology.mp4',
      date: 'Archived',
    },
    {
      title: 'REACH ! (Alternatives to hexavalent chromium)',
      speaker: 'Terry Rees-Peddlar, BAE Systems',
      type: 'both',
      url: 'https://wemma.org/vid/chemicalsREACH.mp4',
      slidesUrl: 'https://wemma.org/slides/greenIsTheNewYellow.pdf',
      date: 'Archived',
    },
    {
      title: 'In space no one can hear the materials engineer scream...',
      speaker: 'Dr Robin Oakley',
      type: 'video',
      url: 'https://wemma.org/vid/inSpace.mp4',
      date: 'Archived',
    },
    {
      title: 'The seismic testing facilities at Bristol University',
      speaker: 'Prof Adam Crewe',
      type: 'video',
      url: 'https://wemma.org/vid/seismicTesting.mp4',
      date: 'Archived',
    },
    {
      title: 'Sunflower science',
      speaker: 'Dr Peter Morgan & Dr Jeff Sargent',
      type: 'both',
      url: 'https://wemma.org/vid/sunflowerScience.mp4',
      slidesUrl: 'https://wemma.org/slides/sunflowerScience.pdf',
      date: 'Archived',
    },
    {
      title: 'The People\'s Mosquito',
      speaker: 'David Peter Smith',
      type: 'video',
      url: 'https://wemma.org/vid/peoplesMosquito.mp4',
      date: 'Archived',
    },
    {
      title: 'Nanoparticles for cancer imaging and treatment',
      speaker: 'Pablo Martínez Pancorbo',
      type: 'video',
      url: 'https://wemma.org/vid/nanoparticlesForCancerPablo.mp4',
      date: 'Archived',
    },
  ]

  return (
    <div className="pt-24 pb-20 min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 pt-10">
          <p className="fade-up text-sm font-semibold text-brand-500 tracking-wide uppercase mb-3">
            Knowledge Archive
          </p>
          <h1 className="fade-up fade-up-delay-1 font-serif text-4xl sm:text-5xl lg:text-6xl text-slate-900 mb-6">
            Past Presentations
          </h1>
          <p className="fade-up fade-up-delay-2 text-slate-500 text-lg leading-relaxed">
            Recordings and slides from some of our most popular technical talks,
            lectures, and symposiums over the years.
          </p>
        </div>

        {/* List */}
        <div ref={ref} className="space-y-4 max-w-4xl mx-auto">
          {presentations.map((item, i) => (
            <div
              key={item.title}
              className={`fade-up fade-up-delay-${(i % 5) + 1} flex flex-col md:flex-row md:items-center justify-between gap-6 bg-slate-50 border border-slate-100 rounded-2xl p-6 lg:p-8 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-500/5 transition-all duration-300 group`}
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center shrink-0 mt-1 group-hover:bg-brand-100 group-hover:text-brand-600 transition-colors">
                  <Presentation className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-2 group-hover:text-brand-700 transition-colors">
                    {item.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500">
                    <span className="font-medium">{item.speaker}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300 hidden sm:block"></span>
                    <span className="uppercase tracking-wider text-xs font-semibold text-slate-400">
                      {item.date}
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pl-14 md:pl-0 shrink-0">
                {(item.type === 'video' || item.type === 'both') && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-medium px-5 py-2.5 rounded-xl transition-all shadow-sm active:scale-[0.98] text-sm"
                  >
                    <PlayCircle className="w-4 h-4" /> Watch
                  </a>
                )}
                {(item.type === 'slides' || item.type === 'both') && item.slidesUrl && (
                  <a
                    href={item.slidesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 font-medium px-5 py-2.5 rounded-xl transition-all active:scale-[0.98] text-sm"
                  >
                    <FileText className="w-4 h-4" /> Slides
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
