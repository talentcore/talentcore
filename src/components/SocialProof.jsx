import { FadeUp } from './animations'

const companies = [
  'Meridian', 'Flux Studio', 'Arcane', 'Helix', 'Kova', 'Stratum'
]

function G2Badge() {
  return (
    <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2 shadow-card">
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <svg key={i} className={`w-4 h-4 ${i < 5 ? 'text-amber-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <span className="text-sm font-semibold text-gray-900">4.8/5</span>
      <span className="text-xs text-gray-400 font-medium">en G2</span>
    </div>
  )
}

// Simple SVG logo mark for each company
function CompanyLogo({ name }) {
  return (
    <div className="flex items-center justify-center opacity-40 hover:opacity-70 transition-opacity">
      <span className="text-sm font-bold tracking-tight text-gray-700 select-none">{name}</span>
    </div>
  )
}

export default function SocialProof() {
  return (
    <section className="py-16 border-t border-b border-gray-100 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp>
          <p className="text-center text-xs font-semibold text-gray-400 uppercase tracking-widest mb-8">
            Empresas líderes confían en TalentCore
          </p>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="flex flex-wrap items-center justify-center gap-8 mb-10">
            {companies.map((name) => (
              <CompanyLogo key={name} name={name} />
            ))}
          </div>
        </FadeUp>

        <FadeUp delay={0.2}>
          <div className="flex justify-center">
            <G2Badge />
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
