import { FadeUp, FloatingCard } from './animations'

// Integration logos (SVG-based)
const integrations = [
  { name: 'Slack', color: '#4A154B', bg: '#f2e8f5', letter: 'S' },
  { name: 'Google', color: '#4285F4', bg: '#e8f0fe', letter: 'G' },
  { name: 'Notion', color: '#191919', bg: '#f4f4f4', letter: 'N' },
  { name: 'GitHub', color: '#24292e', bg: '#f0f0f0', letter: 'GH' },
  { name: 'Zoom', color: '#2D8CFF', bg: '#e6f2ff', letter: 'Z' },
  { name: 'Stripe', color: '#635BFF', bg: '#eeeeff', letter: 'S' },
  { name: 'Jira', color: '#0052CC', bg: '#e6f0ff', letter: 'J' },
  { name: 'Workday', color: '#F5590B', bg: '#fff0e8', letter: 'W' },
]

const badges = [
  { label: 'GDPR', desc: 'EU Compliance' },
  { label: 'SOC 2', desc: 'Type II Certified' },
  { label: 'ISO 27001', desc: 'Info Security' },
]

function IntegrationsCard() {
  return (
    <FloatingCard className="bg-white rounded-3xl p-8 shadow-float border border-gray-100 h-full flex flex-col">
      <span className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Integraciones</span>
      <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight mb-2">
        Conecta tus herramientas favoritas
      </h3>
      <p className="text-sm text-gray-500 mb-8 leading-relaxed">
        TalentCore se integra nativamente con más de 40 plataformas. Sin importación manual, sin fricciones.
      </p>
      <div className="grid grid-cols-4 gap-3 mt-auto">
        {integrations.map((int) => (
          <div
            key={int.name}
            className="flex flex-col items-center gap-1.5 group"
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold shadow-card group-hover:scale-110 transition-transform duration-200"
              style={{ backgroundColor: int.bg, color: int.color }}
            >
              {int.letter}
            </div>
            <span className="text-[10px] text-gray-400 font-medium">{int.name}</span>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-5 border-t border-gray-100 flex items-center gap-2">
        <span className="text-xs text-gray-400">+32 integraciones más</span>
        <a href="#" className="text-xs font-semibold text-gray-800 ml-auto hover:text-black transition-colors">Ver todas →</a>
      </div>
    </FloatingCard>
  )
}

function SecurityCard() {
  return (
    <FloatingCard className="bg-gray-900 rounded-3xl p-8 shadow-float h-full flex flex-col" delay={0.1}>
      <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center mb-4">
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      </div>
      <span className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Seguridad</span>
      <h3 className="text-2xl font-extrabold text-white tracking-tight mb-2">
        Nivel Enterprise,<br />zero-trust por diseño
      </h3>
      <p className="text-sm text-gray-400 leading-relaxed mb-8">
        Tus datos están cifrados en reposo y en tránsito. Auditamos cada acceso. Tu privacidad, nuestra obsesión.
      </p>
      <div className="mt-auto space-y-3">
        {badges.map((b) => (
          <div key={b.label} className="flex items-center gap-3 bg-white/5 rounded-xl px-4 py-3 border border-white/10">
            <div className="w-7 h-7 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-white">{b.label}</p>
              <p className="text-[10px] text-gray-400">{b.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </FloatingCard>
  )
}

export default function BentoGrid() {
  return (
    <section className="py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp>
          <div className="text-center mb-16">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Ecosistema</p>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900 text-balance">
              Todo conectado. Todo seguro.
            </h2>
            <p className="mt-4 text-lg text-gray-500 max-w-xl mx-auto">
              Desde el day one hasta la gestión avanzada, TalentCore se adapta a la infraestructura que ya utilizas.
            </p>
          </div>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3">
              <IntegrationsCard />
            </div>
            <div className="lg:col-span-2">
              <SecurityCard />
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
