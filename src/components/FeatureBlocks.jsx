import { motion } from 'framer-motion'
import { FadeUp, FloatingCard } from './animations'

// ─── UI Mockup 1: AI Chat ─────────────────────────────
function AIChatMockup() {
  return (
    <FloatingCard className="bg-white rounded-2xl shadow-float border border-gray-100 w-full max-w-sm overflow-hidden">
      {/* Window chrome */}
      <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-red-400" />
        <div className="w-2 h-2 rounded-full bg-amber-400" />
        <div className="w-2 h-2 rounded-full bg-green-400" />
        <div className="flex items-center gap-2 ml-3">
          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span className="text-xs font-semibold text-gray-700">TalentCore AI</span>
          <span className="text-[10px] bg-green-50 text-green-600 font-semibold px-2 py-0.5 rounded-full">activo</span>
        </div>
      </div>

      <div className="p-4 space-y-3 bg-gray-50">
        {/* User message */}
        <div className="flex justify-end">
          <div className="bg-black text-white text-xs font-medium px-3 py-2 rounded-2xl rounded-tr-sm max-w-[70%]">
            ¿Cuáles son nuestras políticas de vacaciones?
          </div>
        </div>
        {/* AI thinking */}
        <div className="flex items-start gap-2">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex-shrink-0 flex items-center justify-center mt-0.5">
            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" />
            </svg>
          </div>
          <div className="bg-white text-gray-700 text-xs leading-relaxed px-3 py-2.5 rounded-2xl rounded-tl-sm shadow-card max-w-[80%] border border-gray-100">
            <p className="font-semibold text-gray-900 mb-1">Política de Vacaciones 2025</p>
            <p>Tienes derecho a <strong>23 días hábiles</strong> anuales. Los días pueden acumularse hasta un máximo de 5 al siguiente año...</p>
            <div className="flex items-center gap-1 mt-2 pt-2 border-t border-gray-100">
              <span className="text-[9px] text-indigo-500 font-semibold">📄 manual-empleados-2025.pdf</span>
            </div>
          </div>
        </div>
        {/* Follow-up */}
        <div className="flex justify-end">
          <div className="bg-black text-white text-xs font-medium px-3 py-2 rounded-2xl rounded-tr-sm max-w-[70%]">
            ¿Puedo pedir 10 días seguidos?
          </div>
        </div>
        {/* AI answer */}
        <div className="flex items-start gap-2">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex-shrink-0 flex items-center justify-center mt-0.5">
            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" />
            </svg>
          </div>
          <div className="bg-white text-gray-700 text-xs leading-relaxed px-3 py-2.5 rounded-2xl rounded-tl-sm shadow-card max-w-[80%] border border-gray-100">
            <p>Sí, con <strong>15 días de antelación</strong> y aprobación de tu manager directo. ¿Quieres que inicie la solicitud ahora?</p>
            <button className="mt-2 bg-black text-white text-[10px] font-semibold px-3 py-1 rounded-lg">Iniciar solicitud →</button>
          </div>
        </div>
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t border-gray-100 bg-white flex items-center gap-2">
        <input
          readOnly
          placeholder="Escribe una pregunta..."
          className="flex-1 text-xs text-gray-500 bg-gray-100 rounded-lg px-3 py-2 outline-none placeholder-gray-400"
        />
        <button className="w-7 h-7 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
          <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </div>
    </FloatingCard>
  )
}

// ─── UI Mockup 2: Onboarding Kanban ───────────────────
function KanbanMockup() {
  const tasks = [
    { label: 'Firma de contrato', done: true, color: 'bg-green-100 text-green-700' },
    { label: 'Configurar accesos IT', done: true, color: 'bg-green-100 text-green-700' },
    { label: 'Reunión con RRHH', done: false, color: 'bg-blue-100 text-blue-700' },
    { label: 'Tour de oficina virtual', done: false, color: 'bg-blue-100 text-blue-700' },
    { label: 'Asignar buddy', done: false, color: 'bg-amber-100 text-amber-700' },
    { label: 'Onboarding 30-60-90', done: false, color: 'bg-purple-100 text-purple-700' },
  ]
  return (
    <FloatingCard className="bg-white rounded-2xl shadow-float border border-gray-100 w-full max-w-sm overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-sm font-semibold text-gray-900">Onboarding: Camila Torres</h4>
            <p className="text-xs text-gray-400 mt-0.5">Empieza el 15 Jun · Ingeniería de Datos</p>
          </div>
          <span className="text-[10px] bg-blue-50 text-blue-600 font-semibold px-2 py-1 rounded-full">En curso</span>
        </div>
        <div className="mt-3 w-full bg-gray-100 rounded-full h-1.5">
          <div className="bg-black h-1.5 rounded-full" style={{ width: '33%' }} />
        </div>
        <p className="text-[10px] text-gray-400 mt-1">2 de 6 completadas</p>
      </div>
      <div className="p-4 space-y-2">
        {tasks.map((task) => (
          <div key={task.label} className="flex items-center gap-3 p-2.5 rounded-xl border border-gray-100 bg-gray-50 hover:bg-white transition-colors">
            <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${task.done ? 'bg-black' : 'border-2 border-gray-200'}`}>
              {task.done && (
                <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
            <span className={`text-xs font-medium ${task.done ? 'text-gray-400 line-through' : 'text-gray-700'}`}>{task.label}</span>
            <span className={`ml-auto text-[9px] font-semibold px-2 py-0.5 rounded-full ${task.color}`}>
              {task.done ? 'Listo' : 'Pendiente'}
            </span>
          </div>
        ))}
      </div>
    </FloatingCard>
  )
}

// ─── UI Mockup 3: Compensation Table ─────────────────
function CompensationMockup() {
  const rows = [
    { name: 'Elena Vidal', role: 'Sr. Engineer', dept: 'Eng', salary: '€82,000', change: '+8%', color: 'from-blue-400 to-cyan-500' },
    { name: 'Marco Reyes', role: 'Product Manager', dept: 'PM', salary: '€78,500', change: '+5%', color: 'from-green-400 to-emerald-500' },
    { name: 'Lara Díaz', role: 'UX Designer', dept: 'UX', salary: '€65,000', change: '+12%', color: 'from-pink-400 to-rose-500' },
    { name: 'Tom Krause', role: 'Data Analyst', dept: 'DA', salary: '€60,000', change: '+3%', color: 'from-orange-400 to-amber-500' },
  ]

  return (
    <FloatingCard className="bg-white rounded-2xl shadow-float border border-gray-100 w-full max-w-lg overflow-hidden">
      <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between">
        <div>
          <h4 className="text-sm font-semibold text-gray-900">Compensación · Q2 2025</h4>
          <p className="text-xs text-gray-400 mt-0.5">Revisión salarial anual</p>
        </div>
        <button className="text-xs font-semibold bg-black text-white px-3 py-1.5 rounded-lg">Exportar</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              <th className="text-left text-[10px] font-semibold text-gray-400 uppercase tracking-wide px-5 py-2">Empleado</th>
              <th className="text-left text-[10px] font-semibold text-gray-400 uppercase tracking-wide px-3 py-2">Rol</th>
              <th className="text-right text-[10px] font-semibold text-gray-400 uppercase tracking-wide px-3 py-2">Salario</th>
              <th className="text-right text-[10px] font-semibold text-gray-400 uppercase tracking-wide px-5 py-2">Δ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {rows.map((r) => (
              <tr key={r.name} className="hover:bg-gray-50 transition-colors">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${r.color} flex items-center justify-center text-white text-[9px] font-bold flex-shrink-0`}>
                      {r.dept}
                    </div>
                    <span className="text-xs font-medium text-gray-900 whitespace-nowrap">{r.name}</span>
                  </div>
                </td>
                <td className="px-3 py-3 text-xs text-gray-400 whitespace-nowrap">{r.role}</td>
                <td className="px-3 py-3 text-xs font-semibold text-gray-900 text-right whitespace-nowrap">{r.salary}</td>
                <td className="px-5 py-3 text-right">
                  <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">{r.change}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </FloatingCard>
  )
}

// ─── Feature Block ────────────────────────────────────
const features = [
  {
    tag: 'IA Agéntica',
    headline: 'Respuestas instantáneas con IA',
    description:
      'Tu equipo tiene preguntas. TalentCore AI las responde en segundos. Desde políticas de vacaciones hasta beneficios y procesos de baja, el agente consulta tu documentación interna y actúa desde la propia conversación, sin tickets ni esperas.',
    bullets: ['Conectado a tus políticas y documentos internos', 'Acciones directas: aprueba, solicita, notifica', 'Disponible 24/7 en Slack, web y móvil'],
    accent: 'violet',
    Visual: AIChatMockup,
  },
  {
    tag: 'Automatización',
    headline: 'Flujos de trabajo sin fricción',
    description:
      'De la firma del contrato al primer día productivo, TalentCore orquesta cada tarea del onboarding automáticamente. Asigna responsables, envía recordatorios y registra el progreso en tiempo real.',
    bullets: ['Plantillas de onboarding personalizables', 'Automatización de firma digital y accesos IT', 'Notificaciones proactivas para managers'],
    accent: 'blue',
    Visual: KanbanMockup,
  },
  {
    tag: 'Compensación',
    headline: 'Gestión de compensaciones sin hojas de cálculo',
    description:
      'Centraliza salarios, bonus y revisiones en una sola vista. Crea bandas salariales, gestiona ajustes y comparte información de forma granular, manteniendo la equidad y la transparencia en toda la organización.',
    bullets: ['Bandas salariales y benchmarking de mercado', 'Flujo de aprobación multi-nivel', 'Informes de equidad de género integrados'],
    accent: 'emerald',
    Visual: CompensationMockup,
  },
]

const accentColors = {
  violet: 'bg-violet-50 text-violet-700',
  blue: 'bg-blue-50 text-blue-700',
  emerald: 'bg-emerald-50 text-emerald-700',
}

export default function FeatureBlocks() {
  return (
    <section className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 space-y-32">
        {features.map((feat, i) => {
          const isEven = i % 2 === 0
          return (
            <div
              key={feat.tag}
              className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-16 lg:gap-24`}
            >
              {/* Text */}
              <div className="flex-1 min-w-0">
                <FadeUp delay={0}>
                  <span className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full ${accentColors[feat.accent]}`}>
                    {feat.tag}
                  </span>
                  <h2 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900 leading-tight text-balance">
                    {feat.headline}
                  </h2>
                  <p className="mt-5 text-lg text-gray-500 leading-relaxed">
                    {feat.description}
                  </p>
                  <ul className="mt-7 space-y-3">
                    {feat.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-gray-900 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-sm font-medium text-gray-700">{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold text-gray-900 hover:gap-3 transition-all duration-200">
                      Explorar esta funcionalidad
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </a>
                  </div>
                </FadeUp>
              </div>

              {/* Visual */}
              <div className="flex-1 flex justify-center w-full">
                <FadeUp delay={0.15} className="w-full flex justify-center">
                  <feat.Visual />
                </FadeUp>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
